import { CONTACT_BY, openMessage } from '../contact'
import type { Copy } from '../content'
import type { Lang } from '../lang'
import { PLANS, PRICE_PERIOD } from '../plans'
import { ART, at, clamp, f1, lerp, noodles, passion, rng, rs, ss, svg } from './art'
import {
  BASE,
  BOXES,
  isShop as shop,
  ITEMS,
  MAX,
  orderCount,
  orderLines,
  orderTotal,
  planName,
  state,
  type BoxId,
  type ItemId,
  type Method,
  type Trade,
} from './data'
import { mountForm } from './form'
import { mountGear } from './gear'
import { mountPeople } from './people'
import { markup } from './markup'
import { drawObjects, textures } from './objects'
import { COPIES, sheet, type CopyName } from './sheet'
import { play, soundButtons } from './sound'

type Pose = { x: number; y: number; r: number; lift: number; ph: number; k: number; park: boolean }
/** One copy of the ticket: its elements, and the springs that move it. ox/oy offset, lag sideways drag, flex bend; v.. their speeds. */
type Ply = {
  e: HTMLElement
  strips: HTMLElement[]
  sh: HTMLElement[]
  sb: HTMLElement[]
  pg: HTMLElement[]
  s1: HTMLElement
  s2: HTMLElement
  pose: Pose | null
  held: boolean
  bounce: boolean
  ox: number
  oy: number
  vx: number
  vy: number
  lag: number
  lv: number
  flex: number
  fv: number
  x: number
  y: number
  sig: string
}
/** Design units: where the box, the dishes and the red discs are. sold and miss: centre, size, largest circle. */
type Room = { box: number[]; pad: number; cell: number; bit: number; sold: number[]; miss: number[] }
type Stop = { id: string; s: HTMLElement; y: number }
type Dock = { x: number; y: number; r: number; i: number }
type Glide = { y: number; spring: true; x: number; v: number } | { y: number; spring?: false; a: number; t: number; T: number }
type Grab = {
  id: number
  group: CopyName[]
  lead: boolean
  sx: number
  sy: number
  base: number[][]
  x: number
  y: number
  t: number
  vx: number
  vy: number
  moved: number
  isPull: boolean
  touch: boolean
}

const ARROWS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
/** Which ticket on the bottom strip stands up at each stop: k kitchen, s stock, b bill, d day. */
const RAIL_AT: Record<Trade, Record<string, string>> = {
  restaurant: { 's-kitchen': 'k', 's-bill': 'b', 's-stock': 's', 's-books': 'd' },
  shop: { 's-table': 'k', 's-kitchen': 'b', 's-bill': 's', 's-books': 'd' },
}

/**
 * Draws the page inside root and makes it move. Returns a function that removes everything again.
 *
 * Scrolling is the browser's own. Where the ticket lies, and what each station does, is worked out from the
 * scroll position alone, so scrolling back replays the trip exactly. Springs only add the bend and the swing.
 *
 * U is one design unit in pixels, DU one unit on the ticket, VH the height of the screen.
 */
export function mountCounter(root: HTMLElement, lang: Lang, t: Copy, switchLang: () => void) {
  const life = new AbortController(),
    signal = life.signal
  root.innerHTML = markup(t)
  document.title = t.title
  const $ = <E extends HTMLElement = HTMLElement>(s: string, r: ParentNode = root) => r.querySelector<E>(s)!
  const $$ = (s: string, r: ParentNode = root) => [...r.querySelectorAll<HTMLElement>(s)]
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const lines = () => orderLines(t),
    total = () => orderTotal(t)
  const sheetBox = $<HTMLDialogElement>('#chat')
  let skipClick = false

  const N = 12,
    PL = COPIES,
    plies = {} as Record<CopyName, Ply>
  function buildPlies() {
    let zig = '0 0,100% 0'
    for (let i = 17; i >= 0; i--)
      for (let k = 0; k <= 6; k++) zig += `,${f1(((i + 1 - k / 6) / 18) * 100)}% ${f1(82 + 18 * Math.sin((Math.PI * k) / 6) ** 0.7)}%`
    for (const p of PL) {
      const e = document.createElement('div')
      e.className = 'ply'
      e.dataset.p = p
      e.innerHTML =
        '<div class="sd s2"></div><div class="sd s1"></div><div class="body">' +
        Array.from(
          { length: N },
          (_, j) =>
            `<div class="strip"${j === N - 1 ? ` style="clip-path:polygon(${zig})"` : ''} aria-hidden="true"><div class="pg" style="top:calc(var(--du)*${-36 * j})"></div><div class="sh"></div><div class="sh sb"></div></div>`,
        ).join('') +
        '</div>'
      $('#plies').append(e)
      plies[p] = {
        e,
        pose: null,
        held: false,
        bounce: false,
        strips: $$('.strip', e),
        sh: $$('.sh:not(.sb)', e),
        sb: $$('.sb', e),
        pg: $$('.pg', e),
        s1: $('.s1', e),
        s2: $('.s2', e),
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        lag: 0,
        lv: 0,
        flex: 0,
        fv: 0,
        x: 0,
        y: 0,
        sig: '',
      }
    }
    const st = document.createElement('div')
    st.className = 'stub'
    plies.pink.e.append(st)
    let z = ''
    for (let i = 0; i <= 54; i++) z += `,${f1((i / 54) * 100)}% ${i % 2 ? 0 : 26}%`
    plies.white.strips[0].style.setProperty('--rip', `polygon(0 100%${z.replace(/ (\d+)%/g, (_, v) => ` ${v === '0' ? 26 : 38}%`)},100% 100%)`)
    st.style.clipPath = `polygon(0 0,100% 0${z
      .split(',')
      .slice(1)
      .reverse()
      .map((s) => ',' + s.replace(/ (\d+)%/, (_, v) => (v === '0' ? ' 72%' : ' 100%')))
      .join('')})`
    const b = document.createElement('button')
    b.id = 'pull'
    b.type = 'button'
    plies.pink.e.append(b)
  }
  function renderDocket() {
    const sum = total()
    for (const p of PL) {
      const h = sheet(p, t)
      for (const g of plies[p].pg) g.innerHTML = h
      plies[p].sig = ''
    }
    $('#live').textContent =
      (shop() ? t.ticket.spoken.s : t.ticket.spoken.r) +
      ': ' +
      lines()
        .map((l) => l.n + ' ' + l.name)
        .join(', ') +
      `. ${t.ticket.total} ${rs(sum)}`
    state.fresh = null
  }

  /* ------------------------------------------------------------------ geometry */
  let U = 1,
    DU = 1,
    VH = 900,
    mob = false,
    stops: Stop[] = [],
    docks: Record<string, Dock> = {},
    seq = {} as Record<CopyName, Dock[]>
  const probe = document.createElement('div')
  probe.style.cssText = 'position:absolute;top:0;width:0;height:100vh;height:100svh;visibility:hidden'
  root.append(probe)
  function measure() {
    mob = innerWidth <= 960
    VH = probe.offsetHeight || innerHeight
    const sec = $('#s-hero')
    U = sec.offsetHeight / (mob ? 740 : 830)
    DU = parseFloat(getComputedStyle(plies.white.e).width) / 270
    const secs = $$('section').filter((s) => s.offsetHeight)
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
    const bar = $('#rail').offsetHeight
    stops = secs.map((s) => {
      const o = mob ? s.dataset.mstop : s.dataset.stop
      let y =
        s.id === 's-hero'
          ? 0
          : o
            ? s.offsetTop + +o * U - (VH - bar) / 2
            : s.offsetTop +
              (s.id === 's-plans' || s.id === 's-questions'
                ? VH - bar > s.offsetHeight
                  ? -(VH - bar - s.offsetHeight) / 2
                  : (s.id === 's-plans' ? 20 : 8) * U
                : 0)
      // on a phone the stock shows from its headline down, however short the screen
      if (mob && s.id === 's-stock') y = Math.min(y, s.offsetTop + 24 * U)
      return { id: s.id, s, y: clamp(y, 0, max) }
    })
    docks = {}
    for (const d of $$('.dock')) {
      if (d.classList.contains('r') && shop()) continue
      const s = d.closest<HTMLElement>('section')!
      if (!s.offsetHeight) continue
      let x = d.offsetLeft,
        y = d.offsetTop + s.offsetTop
      if (shop() && !mob && d.dataset.sx) {
        x = innerWidthC() / 2 + (+d.dataset.sx - 682) * U
        y = s.offsetTop + +d.dataset.sy! * U
      }
      if (d.dataset.d === 'T0') {
        const p = $('#printer')
        y = p.offsetTop + p.offsetHeight - (mob ? 33 : 42) * U + 216 * DU
      }
      const name = d.dataset.d!,
        hook = mob && ({ KY: '.rail', S: '#clipS', A: '#clipA' } as Record<string, string>)[name]
      if (hook) {
        const c = $(hook)
        y = s.offsetTop + c.offsetTop + c.offsetHeight * (d.dataset.d === 'KY' ? 0.8 : 0.62) + 216 * DU
      }
      if (d.dataset.d === 'K1' && shop() && mob) y = s.offsetTop + 556 * U
      docks[name] = { x, y, r: +d.dataset.r!, i: stops.findIndex((q) => q.s === s) }
    }
    const route: Record<CopyName, string[]> = {
      white: ['T0', 'T1', 'K1', 'BP', 'BW'],
      yellow: ['T0', 'T1', 'KY'],
      pink: ['T0', 'T1', 'K1', 'BP', 'S', 'A'],
    }
    for (const p of PL) seq[p] = route[p].map((n) => docks[n]).filter(Boolean)
    curStop = -1
    kick()
  }
  const innerWidthC = () => $('#world').offsetWidth
  /* where a ply rests, as scroll positions around its station's stop */
  const arrive = (d: Dock) => stops[d.i].y - VH * (d === docks.BP ? 0.37 : d === docks.BW ? 0.15 : 0.2),
    leave = (d: Dock, p: CopyName) => (d.i === 0 ? VH * 0.1 : stops[d.i].y + VH * (p === 'white' && d === docks.BP ? -0.235 : 0.17))

  /* A ply's place is a pure function of scroll, so scrolling back replays the trip exactly. */
  function pose(p: CopyName, s: number): Pose {
    const q = seq[p],
      lead = seq.pink
    let i = 0
    while (i < q.length - 1 && s > leave(q[i], p)) i++
    if (i === 0 || s >= arrive(q[i])) {
      const d = q[i]
      return { x: d.x, y: d.y, r: d.r, lift: 0, ph: 0, k: i, park: i === q.length - 1 }
    }
    const a = q[i - 1],
      b = q[i],
      c = b === docks.BW ? b : lead[i] || b,
      l0 = leave(a, p),
      l1 = arrive(b)
    let t = clamp((s - l0) / Math.max(1, l1 - l0))
    if (reduced.matches) {
      const d = t < 0.5 ? a : b
      return { x: d.x, y: d.y, r: d.r, lift: 0, ph: 0, k: t < 0.5 ? i - 1 : i, park: t >= 0.5 && i === q.length - 1 }
    }
    const e = lerp(t, ss(0, 1, t), 0.75),
      dv = ss(0.3, 0.95, t),
      tx = lerp(c.x, b.x, dv),
      ty = lerp(c.y, b.y, dv)
    const lift = Math.sin(Math.PI * clamp(t * 1.02)) ** 0.7,
      ex = ss(0.08, 0.92, t)
    return {
      x: lerp(a.x, tx, ex),
      y: lerp(a.y, ty, e),
      r: lerp(a.r, b.r, e) + Math.sin(t * Math.PI * 2) * clamp((a.x - tx) / 90, -5, 5),
      lift,
      ph: s / 95,
      k: i - 0.5,
      park: false,
    }
  }

  const DEG = 180 / Math.PI
  let Sy = 0,
    sv = 0
  function place(p: CopyName, idx: number) {
    const o = plies[p],
      q = pose(p, Sy)
    o.pose = q
    /* the white copy rips along its perforation from the left, hinged on the right-hand end, then comes free */
    let hx = 0,
      hy = 0,
      hr = 0,
      rip = 0
    if (p === 'white') {
      const b = phase('s-bill')
      rip = ss(-0.36, -0.235, b)
      hr = -11 * rip * (1 - ss(-0.235, -0.16, b))
      o.e.classList.toggle('torn', rip > 0.01)
      plies.pink.e.classList.toggle('stubbed', rip > 0.01)
      const a = q.r / DEG,
        c = Math.cos(a),
        s = Math.sin(a),
        vx = (-135 * c - 205 * s) * DU,
        vy = (-135 * s + 205 * c) * DU,
        h = hr / DEG,
        C = Math.cos(h),
        H = Math.sin(h)
      hx = vx * C - vy * H - vx
      hy = vx * H + vy * C - vy
      rip = Math.sin(Math.PI * clamp(rip * 0.5)) * (1 - ss(-0.235, -0.15, b))
    }
    const gap = q.park ? 0 : 1,
      x = hx + q.x + o.ox + (gap ? idx * (5 + q.lift * 11) * DU : 0),
      y = hy + q.y + o.oy + (gap ? idx * (5 + q.lift * 5) * DU : 0),
      r = hr + q.r + (gap ? idx * q.lift * 2.2 : 0) + clamp(o.lag * 9, -14, 14)
    const held = o.held ? 1 : 0,
      lift = Math.max(q.lift, held * 0.9, clamp(Math.hypot(o.ox, o.oy) / 60) * 0.8)
    const sig = [x, y, r, lift, rip, o.lag, o.flex, q.ph].map((v) => v.toFixed(2)).join()
    if (sig === o.sig) return
    o.sig = sig
    o.x = x
    o.y = y
    o.e.style.transform = `translate3d(${f1(x)}px,${f1(y)}px,0) rotate(${r.toFixed(2)}deg) scale(${(1 + lift * 0.045 - (mob ? q.lift * 0.2 : 0)).toFixed(4)})`
    /* Paper: twelve strips, hinged edge to edge. slope = lift of each strip, skew = sideways drag. */
    const h = 36 * DU,
      sl: number[] = [],
      A = 0.4 * q.lift
    let yy = 0,
      zz = 0,
      xx = 0
    const ys: number[] = [],
      zs: number[] = [],
      xs: number[] = [],
      sk: number[] = []
    for (let j = 0; j < N; j++) {
      const u = j / (N - 1),
        a = clamp(
          A * Math.sin(q.ph - j * 0.52 - idx * 0.5) * (0.45 + 0.55 * Math.abs(u - 0.4) * 1.6) + o.flex * (u - 0.35) * 1.5 + rip * 0.5 * (u - 0.45),
          -1,
          1,
        )
      sl[j] = a
      const k = clamp(-o.lag * 0.55 * u * u + Math.sin(q.ph * 0.7 + j * 0.3) * q.lift * 0.035, -0.5, 0.5)
      sk[j] = k
      ys[j] = yy
      zs[j] = zz
      xs[j] = xx
      yy += h * Math.cos(a)
      zz += h * Math.sin(a)
      xx += h * Math.cos(a) * Math.tan(k)
    }
    const oy = (h * N - yy) / 2,
      oz = zz / 2
    for (let j = 0; j < N; j++) {
      o.strips[j].style.transform =
        `translate3d(${f1(xs[j])}px,${(ys[j] + oy).toFixed(2)}px,${(zs[j] - oz).toFixed(2)}px) rotateX(${(sl[j] * DEG).toFixed(2)}deg) skewX(${(sk[j] * DEG).toFixed(2)}deg)`
    }
    /* shading runs across each strip, so the curve of the paper reads as one surface */
    const dark = (v: number) => clamp(-v * 0.62 + Math.max(0, v) * 0.16)
    for (let j = 0; j < N; j++) {
      const a = dark(j ? (sl[j - 1] + sl[j]) / 2 : sl[0]),
        b = dark(j < N - 1 ? (sl[j + 1] + sl[j]) / 2 : sl[j])
      o.sh[j].style.opacity = a.toFixed(3)
      o.sb[j].style.opacity = b.toFixed(3)
    }
    o.s1.style.opacity = (0.34 * (1 - lift * 0.8)).toFixed(3)
    o.s2.style.opacity = (lift * 0.42).toFixed(3)
    o.s2.style.transform = `translate(${f1(lift * 26 * DU)}px,${f1(lift * 40 * DU)}px) scale(${(1 - lift * 0.03).toFixed(3)})`
  }

  /* ------------------------------------------------------------------ springs and frame loop */
  let raf = 0,
    last = 0,
    glide: Glide | null = null
  function kick() {
    if (!raf && !signal.aborted) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }
  function frame(now: number) {
    raf = 0
    const dt = Math.min(0.034, (now - last) / 1000) || 0.016
    last = now
    let busy = false
    if (glide) {
      busy = true
      stepGlide(dt)
    }
    const s = window.scrollY,
      v = (s - Sy) / dt
    Sy = s
    sv = lerp(sv, v, 0.25)
    if (Math.abs(sv) < 4) sv = 0
    else busy = true
    const rm = reduced.matches
    PL.forEach((p, i) => {
      const o = plies[p]
      const sub = 2
      for (let n = 0; n < sub; n++) {
        const h = dt / sub
        if (!o.held) {
          const k = 190,
            c = o.bounce ? 17 : 28
          o.vx += (-k * o.ox - c * o.vx) * h
          o.vy += (-k * o.oy - c * o.vy) * h
          o.ox += o.vx * h
          o.oy += o.vy * h
        }
        const lt = rm ? 0 : clamp(o.vx / 1500, -1.1, 1.1),
          ft = rm ? 0 : clamp(o.vy / 3200 + (o.pose && !o.pose.park ? sv / 9000 : 0), -0.45, 0.45)
        o.lv += (-130 * (o.lag - lt) - 11 * o.lv) * h
        o.lag += o.lv * h
        o.fv += (-150 * (o.flex - ft) - 11 * o.fv) * h
        o.flex += o.fv * h
      }
      if (
        !o.held &&
        Math.abs(o.ox) +
          Math.abs(o.oy) +
          Math.abs(o.vx) / 20 +
          Math.abs(o.vy) / 20 +
          Math.abs(o.lag) * 60 +
          Math.abs(o.flex) * 60 +
          Math.abs(o.lv) * 6 +
          Math.abs(o.fv) * 6 <
          0.4
      ) {
        o.ox = o.oy = o.vx = o.vy = o.lag = o.flex = o.lv = o.fv = 0
        o.bounce = false
      } else busy = true
      if (o.held) {
        o.vx *= 0.86
        o.vy *= 0.86
      }
      place(p, i)
    })
    stations()
    if (busy) kick()
  }

  /* Glides belong to a flick or a button. Any wheel, touch or key from the visitor stops them at once. */
  function glideTo(y: number, v = 0, T = 0) {
    y = clamp(y, 0, document.documentElement.scrollHeight - innerHeight)
    if (reduced.matches) {
      scrollTo(0, y)
      kick()
      return
    }
    const d = Math.abs(y - scrollY)
    glide =
      !T && (v || d < VH * 1.7) ? { y, x: scrollY, v: clamp(v, -3500, 3500), spring: true } : { y, a: scrollY, t: 0, T: T || clamp(d / 3600, 1, 2) }
    kick()
  }
  function stepGlide(dt: number) {
    const g = glide
    if (!g) return
    if (g.spring) {
      const k = 26,
        c = 2 * Math.sqrt(k)
      for (let i = 0; i < 2; i++) {
        g.v += ((-k * (g.x - g.y) - c * g.v) * dt) / 2
        g.x += (g.v * dt) / 2
      }
      scrollTo(0, g.x)
      if (Math.abs(g.x - g.y) < 0.6 && Math.abs(g.v) < 8) {
        scrollTo(0, g.y)
        glide = null
      }
    } else {
      g.t += dt / g.T
      const t = clamp(g.t),
        e = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
      scrollTo(0, lerp(g.a, g.y, e))
      if (t >= 1) glide = null
    }
  }
  const halt = (e: Event) => {
    if (e.target instanceof Element && e.target.closest('#play')) return
    glide = null
    stopTour()
  }
  addEventListener('wheel', halt, { passive: true, signal })
  addEventListener('touchstart', halt, { passive: true, signal })
  addEventListener('pointerdown', halt, { signal })
  addEventListener(
    'keydown',
    (e) => {
      if (/Arrow|Page|Home|End/.test(e.key)) halt(e)
    },
    { signal },
  )
  addEventListener('scroll', kick, { passive: true, signal })

  const nearest = () => {
    let b = 0
    stops.forEach((q, i) => {
      if (Math.abs(q.y - scrollY) < Math.abs(stops[b].y - scrollY)) b = i
    })
    return b
  }
  function go(id: string) {
    stopTour()
    const q = stops.find((s) => s.id === id)
    if (q) glideTo(q.y)
  }
  function nextStop(dir = 1, from = scrollY) {
    const e = VH * 0.12
    return dir > 0 ? stops.find((q) => q.y > from + e) || stops.at(-1)! : [...stops].reverse().find((q) => q.y < from - e) || stops[0]
  }

  function wireDocket() {
    let g: Grab | null = null
    const down = (e: PointerEvent, p: CopyName) => {
      if (e.button) return
      const o = plies[p]
      const isPull = !!(e.target as Element).closest('#pull')
      const group: CopyName[] = !o.pose?.park || p === 'pink' ? PL.filter((n) => !plies[n].pose?.park || n === 'pink') : [p]
      g = {
        id: e.pointerId,
        group,
        lead: group.includes('pink'),
        sx: e.pageX,
        sy: e.pageY,
        base: group.map((n) => [plies[n].ox, plies[n].oy]),
        x: e.pageX,
        y: e.pageY,
        t: e.timeStamp,
        vx: 0,
        vy: 0,
        moved: 0,
        isPull,
        touch: e.pointerType === 'touch',
      }
      try {
        o.e.setPointerCapture(e.pointerId)
      } catch {
        /* the pointer has already left */
      }
      group.forEach((n) => {
        const q = plies[n]
        q.held = true
        q.fv += 1.1
        q.e.classList.add('held')
      })
      kick()
    }
    const move = (e: PointerEvent) => {
      if (!g || e.pointerId !== g.id) return
      const dx = e.pageX - g.sx,
        dy = e.pageY - g.sy,
        dt = Math.max(1, e.timeStamp - g.t) / 1000
      g.moved = Math.max(g.moved, Math.hypot(dx, dy))
      g.vx = lerp(g.vx, (e.pageX - g.x) / dt, 0.5)
      g.vy = lerp(g.vy, (e.pageY - g.y) / dt, 0.5)
      g.x = e.pageX
      g.y = e.pageY
      g.t = e.timeStamp
      const h = g
      group(h, (o, i) => {
        o.ox = h.base[i][0] + dx
        o.oy = h.base[i][1] + dy
        o.vx = h.vx
        o.vy = h.vy
      })
      kick()
    }
    const group = (g: Grab, f: (o: Ply, i: number) => void) => g.group.forEach((n, i) => f(plies[n], i))
    const up = (e: PointerEvent) => {
      if (!g || e.pointerId !== g.id) return
      const q = g
      g = null
      if (e.timeStamp - q.t > 90) q.vx = q.vy = 0
      group(q, (o) => {
        o.held = false
        o.vx = clamp(q.vx, -2600, 2600)
        o.vy = clamp(q.vy, -2600, 2600)
        o.bounce = Math.hypot(q.vx, q.vy) > 400
        o.e.classList.remove('held')
      })
      if (e.type === 'pointercancel') {
        kick()
        return
      }
      const dy = q.y - q.sy
      if (q.lead && q.moved > 6 && (Math.abs(dy) > 70 || Math.abs(q.vy) > 420) && !(q.vy * dy < 0 && Math.abs(q.vy) > 420)) {
        /* project the throw and take the nearest station, never less than one */
        const dir = Math.sign(q.vy * 0.3 + dy) || 1,
          n = nextStop(dir),
          aim = scrollY + dy + q.vy * 0.42
        let t = n
        for (const s of stops) if ((s.y - n.y) * dir > 0 && Math.abs(s.y - aim) < Math.abs(t.y - aim)) t = s
        glideTo(t.y, clamp(q.vy * 0.7, -2600, 2600))
      } else if (q.moved <= 6) {
        if (q.isPull) {
          advance()
        } else
          group(q, (o) => {
            o.fv -= 2.4
          })
      }
      skipClick = true
      setTimeout(() => {
        skipClick = false
      }, 60)
      kick()
    }
    for (const p of PL) {
      const o = plies[p].e
      o.addEventListener('pointerdown', (e) => down(e, p))
      o.addEventListener('pointermove', move)
      o.addEventListener('pointerup', up)
      o.addEventListener('pointercancel', up)
      o.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !e.buttons && !reduced.matches) {
          plies[p].fv += 1.3
          kick()
        }
      })
    }
    const advance = () => glideTo(nextStop(1).y)
    $('#pull').addEventListener('click', () => {
      if (!skipClick) advance()
    })
    $('#pull').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        // otherwise the page's own key listener would stop the glide at once
        e.stopPropagation()
        stopTour()
        glideTo(nextStop(e.key === 'ArrowDown' ? 1 : -1).y)
      }
    })
  }

  /* ================================================================== what each station does as you pass */
  /** Sets a style only when it changed. */
  const written = new WeakMap<Element, Record<string, string>>()
  const css = (e: HTMLElement, k: string, v: string | number) => {
    const s = String(v)
    let w = written.get(e)
    if (!w) written.set(e, (w = {}))
    if (w[k] !== s) {
      w[k] = s
      e.style.setProperty(k, s)
    }
  }
  const text = (e: Element | null, v: string) => {
    if (e && e.textContent !== v) e.textContent = v
  }
  /** How far a station is from its stop, in screens: 0 is the stop, negative is before it. */
  function phase(id: string) {
    const q = stops.find((s) => s.id === id)
    if (!q) return -2
    const t = (Sy - q.y) / VH
    return reduced.matches ? (t > -0.6 ? 0.1 : -1) : t
  }
  let curStop = -1
  function stations() {
    const tt = phase('s-table'),
      k = phase('s-kitchen'),
      b = phase('s-bill'),
      st = phase('s-stock'),
      a = phase('s-books'),
      P = plies
    /* marks on the paper are always recomputed, so a long jump leaves none behind */
    const sent = ss(-0.14, -0.06, tt),
      pd = ss(-0.37, -0.33, b)
    for (const p of PL) css(P[p].e, '--sent', sent.toFixed(2))
    css(P.white.e, '--pay', pd.toFixed(2))
    css(P.pink.e, '--pay', pd.toFixed(2))
    css(P.white.e, '--paid', b > -0.1 ? 0.92 : 0)
    css(P.pink.e, '--tick', shop() ? 0 : ss(-0.16, -0.06, st).toFixed(2))
    css(P.pink.e, '--filed', a > -0.12 ? 0.95 : 0)
    /* table */
    if (tt > -1.3 && tt < 1.3) {
      $$('#phoneScr .row').forEach((r, i) => css(r, 'opacity', ss(-0.62 + i * 0.1, -0.54 + i * 0.1, tt).toFixed(2)))
      const sb = $('#phoneScr .send')
      if (sb) {
        css(sb, 'transform', `scale(${(1 - 0.05 * (ss(-0.2, -0.15, tt) - ss(-0.15, -0.08, tt))).toFixed(3)})`)
        text(sb, mob ? (sent > 0.5 ? t.table.sentShort : t.table.sendShort) : sent > 0.5 ? t.table.sent : t.table.send)
      }
      const rp = ss(-0.16, -0.01, tt)
      css($('#ripple'), 'opacity', (Math.sin(rp * Math.PI) * 0.8).toFixed(2))
      css($('#ripple'), 'transform', `scale(${(1 + rp * 0.16).toFixed(3)})`)
      const bm = $('#beam')
      if (bm) css(bm, 'transform', `translateY(${f1(lerp(-120, 70, ss(-0.6, -0.05, tt)))}px)`)
    }
    /* kitchen: the rail makes room, the wok turns, the clock runs */
    if (k > -1.4 && k < 1.4) {
      const mv = ss(-0.9, -0.25, k)
      css($('#oth1'), 'transform', mob ? `translateX(${f1((1 - mv) * -150 * U)}px)` : `translateX(${f1((1 - mv) * 330 * U)}px)`)
      css($('#oth2'), 'transform', `translateX(${f1((1 - mv) * 300 * U)}px)`)
      css($('#wokIn'), 'transform', `translate(${f1(Math.sin(k * 26) * 7 * U)}px,${f1(Math.cos(k * 26) * 5 * U)}px) rotate(${f1(k * 150)}deg)`)
      const m = state.late ? 26 : clamp(Math.round((k + 0.3) * 22), 0, 16)
      text($('#ktime'), m + ' min')
      const on = ss(-0.34, -0.2, k)
      css($('#ktab .mine'), 'transform', `translateY(${f1((1 - on) * 60)}px)`)
      css($('#ktab .mine'), 'opacity', on.toFixed(2))
      css(P.yellow.e, '--ready', state.ready ? 1 : 0)
    }
    /* bill: stamp comes down, drawer slides out on cash */
    if (b > -1.4 && b < 1.4) {
      /* the stamp lives on its ink pad, comes over, hits, goes home */
      const near = ss(-0.27, -0.145, b),
        hit = ss(-0.14, -0.1, b),
        away = ss(-0.08, 0, b),
        home = 1 - near + away,
        up =
          Math.sin(Math.PI * clamp(near * (1 - hit) * 0.5 + (hit >= 1 ? 0 : 0))) +
          Math.sin(Math.PI * away) * 0.9 +
          (near > 0 && near < 1 ? Math.sin(Math.PI * near) * 0.4 : 0)
      const s = $('#stampTool')
      css(
        s,
        'transform',
        `translate(${f1(home * (mob ? -143 : 270) * U)}px,${f1(home * (mob ? 316 : -208) * U)}px) rotate(${f1(-9 + home * 17)}deg) scale(${(1 + up * 0.24).toFixed(3)})`,
      )
      const sh = s.querySelector<HTMLElement>('.cast')
      if (sh) css(sh, 'transform', `translate(${f1(6 + up * 24)}px,${f1(8 + up * 36)}px)`)
      const dr = state.method === 'cash' ? ss(-0.6, -0.34, b) : 0
      drawerTo = dr
      const sync = Math.abs(drawerNow - dr) < 0.34 && !drawerAnim
      if (sync) {
        drawerNow = dr
        setDrawer()
      } else animDrawer()
      text($('#tillPay'), b < -0.34 ? t.bill.toPay : t.bill.recorded(t.methods[state.method]))
    }
    /* stock */
    if (st > -1.5 && st < 1.4) {
      const g = clamp((st + 0.62) / 0.42)
      if (g !== state.counted) {
        state.counted = g
        crates()
      }
    }
    /* books */
    if (a > -1.5) {
      css($('#lamp'), 'opacity', ss(-1, -0.2, a).toFixed(2))
      const w = ss(-0.18, -0.03, a),
        n = $('#newRow')
      if (n) {
        css(n, 'clip-path', `inset(0 ${f1(100 - w * 100)}% 0 0)`)
        css($('#nowBar'), 'transform', `scaleY(${lerp(0.86, 1, w).toFixed(3)})`)
      }
    }
    cue(b, st)
    const snap = (e: HTMLElement, t: number) => {
      const c = ss(-0.235, -0.17, t)
      css(e, 'transform', `translateY(${f1((1 - c) * -34 * U)}px) scale(${(1 + (1 - c) * 0.12).toFixed(3)})`)
      css(e, 'z-index', t > -0.235 ? 20 : 5)
    }
    snap($('#clipS'), st)
    snap($('#clipA'), a)
    const i = nearest()
    if (i !== curStop) {
      curStop = i
      drawNow()
    }
  }
  let drawerNow = 0,
    drawerTo = 0,
    drawerAnim = 0
  const setDrawer = () => css($('#drawer'), 'transform', `translateY(${f1(drawerNow * (mob ? 152 : 232) * U)}px)`)
  function animDrawer() {
    if (drawerAnim) return
    let v = 0,
      l = performance.now()
    const f = (n: number) => {
      const dt = Math.min(0.03, (n - l) / 1000)
      l = n
      v += (-210 * (drawerNow - drawerTo) - 24 * v) * dt
      drawerNow += v * dt
      setDrawer()
      if (Math.abs(v) + Math.abs(drawerNow - drawerTo) > 0.004) drawerAnim = requestAnimationFrame(f)
      else {
        drawerAnim = 0
        drawerNow = drawerTo
        setDrawer()
      }
    }
    drawerAnim = requestAnimationFrame(f)
  }

  function drawNow() {
    const id = stops[curStop].id,
      label = (t.pull[state.trade] as Record<string, string>)[id.slice(2)]
    if (label) text($('#pull'), label)
    $$('.tk1').forEach((e) => e.classList.toggle('on', e.dataset.k === RAIL_AT[state.trade][id]))
    say()
  }
  function say() {
    const id = stops[Math.max(0, curStop)]?.id || 's-hero',
      words = { ...t.say, ...t.say[state.trade] } as Record<string, unknown>,
      m = id === 's-stock' ? t.stock.caption(1 + (state.taken.mine || 0)) : String(words[id.slice(2)] ?? '')
    text($('#cap'), id === 's-hero' && !tour ? (shop() ? t.rail.invite.s : t.rail.invite.r) : m)
    text($('#say'), m)
    $('#say').classList.toggle('off', !(tour || (id === 's-hero' && !touched)))
  }

  /* ------------------------------------------------------------------ the rail: one tap, and everything that changes, changes */
  let touched = false,
    tix: Record<string, string> = {},
    miss = 0
  const waits = new Map<Element, number>()
  /** k kitchen, s stock, b bill, d day: label, value, colour, where a tap goes, warning. */
  function values(): Record<string, [string, string, string, string, boolean?]> {
    const sum = total(),
      q = state.qty[state.trade]
    if (shop())
      return {
        k: [t.rail.onSale, t.rail.items(orderCount(t)), '#FBFBF7', 's-table'],
        s: [t.rail.vat, rs((sum * 15) / 115), '#E5BE8A', 's-bill'],
        b: [t.rail.sale, rs(sum), '#FBFBF7', 's-bill'],
        d: [t.rail.today, rs(BASE.today + sum), '#F39AB0', 's-books'],
      }
    const id = (miss ? 'mine' : state.last) as BoxId
    const [left, count] = t.rail.left(t.rail.short[id], 12 - (q[id] || 0))
    return {
      k: [
        t.rail.kitchen,
        state.ready ? t.ticket.ready : state.late ? t.rail.late : t.ticket.toMake(orderCount(t)),
        '#F5D130',
        's-kitchen',
        state.late && !state.ready,
      ],
      s: miss ? [t.stock.boxes.mine, t.stock.missing(miss), '#E5BE8A', 's-stock', true] : [left, count, '#E5BE8A', 's-stock'],
      b: [t.rail.bill, rs(sum), '#FBFBF7', 's-bill'],
      d: [t.rail.today, rs(BASE.today + sum), '#F39AB0', 's-books'],
    }
  }
  function drawTix() {
    const v = values()
    $('#tix').innerHTML = ['k', 's', 'b', 'd']
      .map(
        (k) =>
          `<button class="tk1${k === 'b' ? ' nom' : ''}" data-k="${k}" data-go="${v[k][3]}" style="--c:${v[k][2]}"><span></span><b></b><div class="hit"></div></button>`,
      )
      .join('')
    tix = {}
    rail()
  }
  function rail(wait = 0) {
    const v = values()
    for (const e of $$('.tk1')) {
      const k = e.dataset.k!,
        [n, val, , , bad] = v[k],
        old = tix[k]
      if (old === n + val) continue
      tix[k] = n + val
      const set = () => {
        text(e.children[0], n)
        const b = e.children[1]
        text(b, val)
        e.classList.toggle('bad', !!bad)
        if (old === undefined || reduced.matches) return
        b.animate(
          [
            { transform: 'translateY(70%)', opacity: 0.2 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 320, easing: 'cubic-bezier(.34,1.56,.64,1)' },
        )
        e.animate([{ translate: '0 0' }, { translate: '0 -9px' }, { translate: '0 0' }], { duration: 360, easing: 'ease-out' })
        e.children[2].animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 520 })
      }
      clearTimeout(waits.get(e))
      if (wait && !reduced.matches) waits.set(e, setTimeout(set, wait))
      else set()
    }
  }
  function fly(from: Element) {
    if (reduced.matches) return
    const a = from.getBoundingClientRect(),
      x0 = a.left + a.width / 2,
      y0 = a.top + a.height / 2
    $$('.tk1')
      .filter((e) => e.offsetWidth)
      .forEach((e, i) => {
        const r = e.getBoundingClientRect(),
          x = r.left + r.width / 2,
          y = r.top + 18,
          f = document.createElement('div')
        f.className = 'fly'
        f.style.setProperty('--c', getComputedStyle(e).getPropertyValue('--c'))
        root.append(f)
        const K: Keyframe[] = []
        for (let k = 0; k <= 12; k++) {
          const t = k / 12,
            u = 1 - t,
            cx = (x0 + x) / 2 + (i - 1.5) * 26,
            cy = Math.min(y0, y) - 70
          K.push({
            transform: `translate(${f1(u * u * x0 + 2 * u * t * cx + t * t * x)}px,${f1(u * u * y0 + 2 * u * t * cy + t * t * y)}px) rotate(${f1((i % 2 ? 1 : -1) * (1 - t) * 24 * Math.sin(t * 3))}deg) scale(${(0.5 + Math.sin(t * Math.PI) * 0.6).toFixed(2)})`,
            opacity: k === 0 ? 0 : k === 12 ? 0.3 : 1,
          })
        }
        f.animate(K, { duration: 460, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'both' }).onfinish = () => f.remove()
        setTimeout(() => f.remove(), 900)
      })
  }

  const was: Record<string, boolean> = {}
  /** Plays each sound once, as its moment is passed on the way down. */
  function cue(b: number, st: number) {
    const c = (k: string, on: boolean, f: () => void) => {
      if (was[k] === false && on) f()
      was[k] = on
    }
    c('tear', b > -0.33, () => play('tear'))
    c('drawer', b > -0.45, () => {
      if (state.method === 'cash') play('drawer')
    })
    c('stamp', b > -0.1, () => play('stamp'))
    const m = !shop() && st > -0.24 && st < 0.6 ? 1 + (state.taken.mine || 0) : 0
    if (m !== miss) {
      miss = m
      rail()
      say()
    }
  }

  /* ------------------------------------------------------------------ play: the page walks itself, any touch takes over */
  let tour: { h?: boolean; t?: number } | null = null
  function stopTour() {
    if (!tour) return
    clearTimeout(tour.t)
    tour = null
    showPlay()
  }
  function showPlay() {
    document.body.classList.toggle('playing', !!tour)
    $('#play').setAttribute('aria-pressed', String(!!tour))
    $('#play').setAttribute('aria-label', tour ? t.rail.stopLabel : t.rail.playLabel)
    text($('#play em'), tour ? t.rail.stop : t.rail.play)
    say()
  }
  function startTour() {
    const end = stops.findIndex((q) => q.id === 's-books')
    let i = nearest()
    tour = {}
    if (i >= end) {
      i = 0
      scrollTo(0, 0)
      kick()
    }
    showPlay()
    const step = () => {
      if (!tour) return
      const id = stops[i].id
      if (id === 's-hero' && !tour.h) {
        tour.h = true
        const p = $(`.dish[data-id="${shop() ? 'bulb' : 'mine'}"] .plate`)
        p.animate([{ transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 240 })
        if ((state.qty[state.trade][shop() ? 'bulb' : 'mine'] || 0) < 3) setQty(shop() ? 'bulb' : 'mine', 1)
        tour.t = setTimeout(step, 1700)
        return
      }
      if (id === 's-kitchen' && !shop() && !state.ready) ready()
      if (i >= end) {
        tour.t = setTimeout(stopTour, 1800)
        return
      }
      i++
      glideTo(stops[i].y, 0, reduced.matches ? 0 : 2.5)
      tour.t = setTimeout(step, (reduced.matches ? 0 : 2500) + 2100)
    }
    step()
  }
  function ready() {
    state.ready = true
    state.late = false
    const b = $('#bell')
    b.classList.remove('go')
    void b.offsetWidth
    b.classList.add('go')
    plies.yellow.fv += 2
    play('bell')
    kitchen()
    rail()
    kick()
  }

  /* ------------------------------------------------------------------ WhatsApp */
  type Ask = 'demo' | 'price' | 'which'
  let ask: Ask = 'demo'
  function askText() {
    const words = { demo: t.chat.demoText, price: t.chat.priceText, which: t.chat.whichText }[ask]
    return (shop() ? words.s : words.r).replace('{plan}', planName())
  }
  function chat(k: Ask) {
    ask = k
    $('#chat .chips').innerHTML = (['demo', 'price', 'which'] as const)
      .map((q) => `<button type="button" data-ask="${q}" aria-pressed="${q === k}">${t.chat[q]}</button>`)
      .join('')
    text($('#chat .bub'), askText())
    text($('#chat .note'), CONTACT_BY ? t.chat.note : t.demo.closed)
    $('#chatGo').hidden = !CONTACT_BY
  }

  /* ================================================================== stations: drawing and input */
  function drawItems() {
    $('#menuItems').innerHTML = ITEMS[state.trade]
      .map((i) => {
        const name = t.items[i.id],
          n = state.qty[state.trade][i.id] || 0,
          [x, y, w] = i.d,
          [a, b, c] = i.m
        return `<div class="o dish${i.nom ? ' nom' : ''}" data-id="${i.id}" style="--x:${x - w / 2};--y:${y - w / 2};--w:${w};--mx:${a - c / 2};--my:${b - c / 2};--mw:${c}"><button class="plate" aria-label="${t.add} ${name}, ${rs(i.price)}${i.kg ? ' ' + t.perKg : ''}"><span class="food">${ART[i.id]()}</span><span class="badge" data-n="${n}">${n || ''}</span></button>
  <div class="ptag"><div><b>${name}</b><span>${rs(i.price)}${i.kg ? ' ' + t.perKg : ''}</span></div><button class="minus" aria-label="${t.removeOne} ${name}"${n ? '' : ' hidden'}></button></div></div>`
      })
      .join('')
  }
  function setQty(id: ItemId, d: number) {
    const q = state.qty[state.trade],
      it = ITEMS[state.trade].find((i) => i.id === id)!
    const n = clamp((q[id] || 0) + d, 0, it.kg ? 1 : MAX)
    if (it.kg && d > 0 && q[id]) {
      state.grams = Math.min(state.grams + 250, 5000)
    } else {
      if (n === (q[id] || 0)) return
      q[id] = n
    }
    state.fresh = d > 0 ? id : null
    state.ready = state.late = false
    state.last = id
    touched = true
    const e = $(`.dish[data-id="${id}"]`),
      b = $('.badge', e),
      m = $('.minus', e)
    b.dataset.n = String(n)
    if (n) b.textContent = String(n)
    const hadFocus = document.activeElement === m
    m.hidden = !n
    if (!n && hadFocus) $('.plate', e).focus({ preventScroll: true })
    const keep = tix
    tix = {}
    update()
    tix = keep
    rail(d > 0 ? 430 : 0)
    say()
    if (d > 0) {
      play('print')
      fly($('.plate', e))
    }
    if (d > 0 && !reduced.matches) {
      /* print: the roll turns, the light blinks, paper feeds in short jerks */
      $('#roll').animate([{ transform: 'translateY(0)' }, { transform: 'translateY(24px)' }], { duration: 440, easing: 'steps(12)' })
      $('#printer .glow').animate([{ opacity: 0.75 }, { opacity: 0 }], { duration: 220, iterations: 2 })
      if (Sy < VH * 0.1)
        PL.forEach((p) => {
          const o = plies[p]
          o.oy = -15 * DU
          o.vy = 0
          o.fv += 0.9
        })
      kick()
    }
  }
  function update() {
    renderDocket()
    const sum = total(),
      L = lines()
    $('#phoneScr').innerHTML =
      `<b>${t.table.room}</b><div class="zone">${[5, 6, 7, 8, 9, 10].map((n) => `<i${n === 7 ? ' class="me"' : ''}>${n}</i>`).join('')}</div>${L.slice(
        0,
        mob ? 4 : 6,
      )
        .map((l) => `<div class="row"><span>${l.n} ${l.name}</span>${mob ? '' : `<span>${l.sum}</span>`}</div>`)
        .join(
          '',
        )}<div class="row"><b>${t.ticket.total}${mob ? ' ' + rs(sum) : ''}</b>${mob ? '' : `<b>${rs(sum)}</b>`}</div><div class="send">${mob ? t.table.sendShort : t.table.send}</div>`
    $('#klines').innerHTML = L.length
      ? L.slice(0, mob ? 3 : 5)
          .map((l) => `<div>${l.n} ${l.name}</div>`)
          .join('')
      : t.kitchen.empty
    text($('#tillTot'), state.split && !shop() ? rs(Math.ceil(sum / 2)) : rs(sum))
    text($('#tillWho'), shop() ? t.ticket.place.s : state.split ? `${t.ticket.place.r}, ${t.bill.firstGuest}` : t.ticket.place.r)
    $('#salesRows').innerHTML =
      (shop()
        ? [
            ['12:22', 'INV-2040', 435],
            ['12:35', 'INV-2041', 95],
          ]
        : [
            ['12:17', 'ORD-1040', 330],
            ['12:30', 'ORD-1041', 865],
          ]
      )
        .map((r) => `<div class="r0"><span>${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span></div>`)
        .join('') + `<div class="r0 new" id="newRow"><span>12:41</span><span>${shop() ? 'INV-2042' : 'ORD-1042'}</span><span>${sum}</span></div>`
    text($('.jt'), rs(state.split ? Math.ceil(sum / 2) : sum))
    text($('#gOut'), state.grams + ' g')
    text($('#gPrice'), rs((180 * state.grams) / 1000))
    text($('#dayTot'), rs(BASE.today + sum))
    text($('#plS'), (BASE.weekSales + sum).toLocaleString('en-US'))
    text($('#plP'), (BASE.weekProfit + sum).toLocaleString('en-US'))
    text($('#plP2'), rs(BASE.weekProfit + sum))
    crates()
    kitchen()
    if (tix.k) rail()
    kick()
  }
  function kitchen() {
    const late = state.late && !state.ready
    $('#ktab').classList.toggle('late', late)
    text($('#kstat'), state.ready ? t.ticket.ready : late ? t.kitchen.late : t.kitchen.preparing)
    $('#kready').setAttribute('aria-pressed', String(state.ready))
    css(plies.yellow.e, '--ready', state.ready ? 1 : 0)
  }
  let boxRaf = 0
  /* ---- stock: one box at a time. Every portion that left becomes a sold dish, or ends on a red disc. */
  const ROOM = (): Room =>
    mob
      ? { box: [14, 138], pad: 6, cell: 25, bit: 25, sold: [192, 181, 118, 90, 86], miss: [317, 181, 112, 90, 78] }
      : { box: [60, 232], pad: 14, cell: 74, bit: 72, sold: [555, 382, 296, 300, 148], miss: [842, 382, 216, 290, 136] }
  /* biggest equal circles that fit n things in a space, last row centred */
  function pack(n: number, [cx, cy, w, h, max]: number[]) {
    let best = [0, 1]
    for (let c = 1; c <= Math.max(1, n); c++) {
      const q = Math.min(w / c, h / Math.ceil(n / c), max)
      if (q >= best[0] - 0.01) best = [q, c]
    }
    const [q, c] = best,
      R = Math.ceil(n / c)
    return Array.from({ length: n }, (_, i) => {
      const r = Math.floor(i / c),
        m = r === R - 1 ? n - r * c : c
      return [cx + ((i % c) - (m - 1) / 2) * q, cy + (r - (R - 1) / 2) * q, q]
    })
  }
  /** Portions of one box: sold, missing, and both together. */
  const tally = (id: BoxId) => {
    const sold = state.qty.restaurant[id] || 0,
      miss = Math.max(0, (id === 'mine' ? 1 : 0) + (state.taken[id] || 0))
    return { sold, miss, n: sold + miss }
  }
  const PILE = [
    [-20, -10, 0],
    [19, -13, 40],
    [1, 14, -25],
  ]
  function drawCrates() {
    $('#boxes').innerHTML = BOXES.map(
      ([id, art], i) =>
        `<button type="button" class="o mini" data-id="${id}" style="--x:${60 + i * 151};--y:654;--w:140;--mx:14;--my:${338 + i * 44};--mw:146;--mhh:40"><span class="pan">${svg(140, 92, `<rect x="-62" y="-38" width="134" height="86" rx="9" fill="#3a2208" opacity=".45" filter="url(#bs)"/><rect x="-68" y="-44" width="136" height="88" rx="9" fill="#4C5D60"/><path d="M-62 -41H62" stroke="#8EA1A4" stroke-width="3" stroke-linecap="round"/><rect x="-61" y="-37" width="122" height="74" rx="5" fill="#27373A"/><path d="M-61 -37H61V-29H-52V37H-61Z" fill="#18252A"/>${PILE.map(([x, y, r]) => at(x, y, r, 0.95, art())).join('')}`)}</span><span class="lbl"><b>${t.stock.boxes[id]}</b><span class="st"></span></span></button>`,
    ).join('')
    openBox()
  }
  function openBox() {
    const [id, art] = BOXES.find((c) => c[0] === state.box)!,
      name = t.stock.boxes[id]
    text($('#boxName'), name)
    $('#takeOne').setAttribute('aria-label', t.stock.takeOneFrom(name))
    $$('.mini').forEach((e) => e.setAttribute('aria-pressed', String(e.dataset.id === id)))
    $('#bits').innerHTML = Array.from(
      { length: 12 },
      (_, k) => `<div class="bit"><div>${svg(58, 58, `<g transform="rotate(${((k * 37) % 24) - 12})">${art()}</g>`)}</div></div>`,
    ).join('')
    $('#dishes').innerHTML = ''
    $('#rings').innerHTML = Array.from(
      { length: 12 },
      () => `<button type="button" class="hole" aria-label="${t.stock.putBack}" hidden><i></i></button>`,
    ).join('')
  }
  const spot = (e: HTMLElement, x: number, y: number, q: number) =>
    css(e, 'transform', `translate(calc(var(--u)*${f1(x)}),calc(var(--u)*${f1(y)})) scale(${(q / 100).toFixed(3)})`)
  /* draws the whole scene for the current scroll. G runs 0 to 1 as the section arrives, or after another box is opened. */
  function crates() {
    if (shop() || !$('.bit')) return
    const Z = ROOM(),
      G = Math.min(state.counted, state.run),
      { sold, miss: gap, n } = tally(state.box),
      A = pack(sold, Z.sold),
      B = pack(gap, Z.miss),
      meals = $('#dishes'),
      meal = (k: number) => meals.children[k] as HTMLElement
    while (meals.children.length < sold) {
      const d = document.createElement('div')
      d.className = 'meal'
      d.innerHTML = `<span>${ART[state.box]()}</span>`
      meals.append(d)
    }
    while (meals.children.length > sold) meals.lastChild!.remove()
    let out = 0,
      ate = 0,
      lost = 0
    const rings = $$('.hole')
    $$('.bit').forEach((e, k) => {
      const j = 11 - k,
        x0 = Z.box[0] + Z.pad + ((j % 4) + 0.5) * Z.cell,
        y0 = Z.box[1] + Z.pad + (Math.floor(j / 4) + 0.5) * Z.cell,
        ok = k < sold
      if (k >= n) {
        spot(e, x0, y0, Z.bit)
        css(e, 'z-index', 1)
        css(e, 'opacity', 1)
        return
      }
      const [x, y, q] = ok ? A[k] : B[k - sold],
        p = ss(0, 1, clamp((G - (n > 1 ? (k / (n - 1)) * 0.55 : 0)) / 0.42)),
        up = Math.sin(Math.PI * p),
        end = q * (ok ? 0.5 : 0.66),
        land = p > 0.93
      spot(e, lerp(x0, x, p), lerp(y0, y, p) - up * (mob ? 16 : 46), lerp(Z.bit, end, p) * (1 + up * 0.5))
      css(e, 'z-index', p > 0 && p < 1 ? 30 : 2)
      css(e, 'opacity', ok && land ? 0 : 1)
      if (p > 0.06) out++
      if (ok) {
        spot(meal(k), x, y, q * 1.04)
        meal(k).classList.toggle('on', land)
        if (land) ate++
      } else {
        const r = rings[k - sold]
        spot(r, x, y, q * (land ? 0.9 : 0.4))
        css(r, 'opacity', land ? 1 : 0)
        r.classList.toggle('on', land)
        if (land) lost++
      }
    })
    rings.forEach((r, i) => {
      r.hidden = i >= gap
    })
    text($('#tOut b'), String(out))
    text($('#tOut span'), t.stock.left(out))
    text($('#tSold b'), String(ate))
    text($('#tSold span'), t.stock.sold(ate))
    const m = $('#tMiss'),
      fine = !gap && G >= 1
    text(m.children[0], fine ? '✓' : String(lost))
    text(m.children[1], fine ? t.stock.none : t.stock.lost(lost))
    if (lost && !m.classList.contains('bad') && !reduced.matches)
      m.animate([{ transform: 'scale(1.18) rotate(-3deg)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.34,1.56,.64,1)' })
    m.classList.toggle('bad', lost > 0)
    m.classList.toggle('ok', fine)
    for (const e of $$('.mini')) {
      const c = tally(e.dataset.id as BoxId),
        s = $('.st', e),
        bad = c.miss > 0 && state.counted >= 1
      text(s, bad ? t.stock.missing(c.miss) : `${c.sold} ${t.stock.sold(c.sold)}`)
      s.classList.toggle('bad', bad)
    }
  }
  function wireStock() {
    let soft = 0
    const ease = () => {
      $('#store').classList.add('ease')
      clearTimeout(soft)
      soft = setTimeout(() => $('#store').classList.remove('ease'), 460)
    }
    const move = (d: number) => {
      const c = tally(state.box),
        k = d > 0 ? c.n : c.n - 1
      ease()
      state.taken[state.box] = (state.taken[state.box] || 0) + d
      if (c.n + d > 12) state.taken[state.box] = 0
      crates()
      const e = $$('.bit')[k]
      if (e && !reduced.matches)
        e.firstElementChild!.animate([{ transform: 'none' }, { transform: 'scale(1.5) rotate(20deg)' }, { transform: 'none' }], {
          duration: 400,
          easing: 'ease-in-out',
        })
      kick()
    }
    $('#takeOne').onclick = () => {
      move(1)
      play('take')
    }
    $('#rings').onclick = (e) => {
      if ((e.target as Element).closest('.hole')) {
        move(-1)
        ;($$('.hole').find((r) => !r.hidden) || $('#takeOne')).focus({ preventScroll: true })
      }
    }
    $('#boxes').onclick = (e) => {
      const b = (e.target as Element).closest<HTMLElement>('.mini')
      if (!b) return
      state.box = b.dataset.id as BoxId
      openBox()
      cancelAnimationFrame(boxRaf)
      if (reduced.matches) {
        state.run = 1
        crates()
        return
      }
      const t0 = performance.now(),
        f = (now: number) => {
          state.run = clamp((now - t0 - 80) / 1100)
          crates()
          if (state.run < 1) boxRaf = requestAnimationFrame(f)
        }
      state.run = 0
      crates()
      boxRaf = requestAnimationFrame(f)
    }
  }

  /* ------------------------------------------------------------------ plans */
  let L = state.plan + 1,
    Lto = L,
    Lraf = 0
  const qr = (() => {
    const r = rng(12)
    let o = ''
    for (let y = 0; y < 11; y++)
      for (let x = 0; x < 11; x++) {
        const c = (x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6)
        if (!c && r() < 0.5) o += `<rect x="${x * 6}" y="${y * 6}" width="6" height="6"/>`
      }
    const f = (x: number, y: number) =>
      `<path d="M${x} ${y}h18v18h-18z M${x + 3} ${y + 3}v12h12v-12z M${x + 6} ${y + 6}h6v6h-6z" fill-rule="evenodd"/>`
    return o + f(0, 0) + f(48, 0) + f(0, 48)
  })()
  const paper = (x: number, r: number, n: string) =>
    `<g transform="translate(${x} 4) rotate(${r})"><rect x="-34" y="-46" width="84" height="112" fill="#14211F" opacity=".4" filter="url(#bs)"/><rect x="-40" y="-56" width="84" height="112" fill="#FBFBF7"/><text x="-32" y="-37" font-family="Barlow Condensed" font-weight="700" font-size="17" fill="#14211F">${n}</text>${[0, 1, 2, 3].map((i) => `<path d="M-32 ${-22 + i * 13}H-4M20 ${-22 + i * 13}H35" stroke="#7E8C93" stroke-width="3"/>`).join('')}<path d="M-32 38H35" stroke="#123C8C" stroke-width="7"/></g>`
  const LEAFART = [
    () =>
      svg(
        200,
        130,
        `<g transform="rotate(-6)"><rect x="-62" y="-40" width="140" height="96" rx="9" fill="#06201c" opacity=".45" filter="url(#bs)"/><rect x="-72" y="-52" width="140" height="96" rx="9" fill="#171D1F"/><rect x="-64" y="-44" width="124" height="80" rx="3" fill="#F3F5F4"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${-58 + (i % 3) * 25}" y="${-38 + Math.floor(i / 3) * 36}" width="21" height="31" rx="3" fill="#CBD7D3"/>`).join('')}<rect x="20" y="-38" width="34" height="48" fill="#fff" stroke="#CBD7D3"/><rect x="20" y="15" width="34" height="14" rx="3" fill="#123C8C"/></g>`,
      ),
    () =>
      shop()
        ? svg(200, 130, paper(-44, -8, t.plans.invoice) + paper(44, 6, t.plans.expenses))
        : svg(
            200,
            130,
            at(-52, 4, 0, 0.8, $('#bell svg') ? $('#bell svg').innerHTML : '') +
              at(46, 0, 0, 1.35, noodles(14, 25, 1, 4.2)) +
              at(84, 38, 0, 0.9, passion),
          ),
    () =>
      svg(
        200,
        130,
        shop()
          ? paper(40, 7, t.plans.payslip)
          : `<g transform="translate(-44 2) rotate(-9)"><rect x="-36" y="-44" width="82" height="106" rx="6" fill="#4a1524" opacity=".4" filter="url(#bs)"/><rect x="-42" y="-54" width="82" height="106" rx="6" fill="#FBFBF7"/><g transform="translate(-33 -44)" fill="#14211F">${qr}</g><path d="M-32 34H30" stroke="#14211F" stroke-width="5"/></g>` +
              paper(52, 7, t.plans.payslip),
      ),
  ]
  function drawLeaves() {
    $('#leaves').innerHTML =
      PLANS.map(
        (p, i) =>
          `<div class="leaf" data-i="${i}"><div class="mark"></div><div class="clip"><div class="plank"><div class="art">${LEAFART[i]()}</div></div></div><div class="tx"><button class="nm" type="button" aria-pressed="false">${p.name}<span>${rs(p.price)}${PRICE_PERIOD[lang] ? ' ' + PRICE_PERIOD[lang] : ''}</span></button><span class="us">${t.plans.users(p.users)}</span><ul>${i ? `<li class="bf">${t.plans.before(PLANS[i - 1].name)}</li>` : ''}${p.lines[lang][state.trade].map((l) => `<li>${l}</li>`).join('')}${i === 2 ? `<li style="margin-top:.4em">${t.plans.soon}</li>` : ''}</ul></div></div>`,
      ).join('') + `<div id="grip" role="slider" tabindex="0" aria-label="${t.plans.handle}" aria-valuemin="1" aria-valuemax="3"></div>`
    const g = $('#grip')
    let d: { p: number; L: number } | null = null
    g.onpointerdown = (e) => {
      d = { p: mob ? e.clientY : e.clientX, L }
      cancelAnimationFrame(Lraf)
      Lraf = 0
      g.setPointerCapture(e.pointerId)
      e.preventDefault()
      g.focus({ preventScroll: true })
    }
    g.onpointermove = (e) => {
      if (!d) return
      const b = edges(),
        q = (mob ? e.clientY : e.clientX) - d.p,
        px = edgeAt(d.L, b) + q
      L = clamp(toL(px, b), 0.97, 3.03)
      setL()
    }
    g.onpointerup = g.onpointercancel = () => {
      if (!d) return
      const moved = L - d.L
      d = null
      Lto = clamp(Math.abs(moved) > 0.18 ? (moved > 0 ? Math.ceil(L - 0.18) : Math.floor(L + 0.18)) : Math.round(L), 1, 3)
      choose(Lto - 1)
    }
    g.onkeydown = (e) => {
      const k = ARROWS[e.key]
      if (k) {
        e.preventDefault()
        choose(clamp(state.plan + k, 0, 2))
      }
    }
    setL()
  }
  const edges = () => $$('.leaf').reduce<number[]>((a, l) => (a.push(a.at(-1)! + (mob ? l.offsetHeight : l.offsetWidth)), a), [0])
  const edgeAt = (v: number, b: number[]) => {
    const i = clamp(Math.floor(v), 0, 2)
    return lerp(b[i], b[i + 1], v - i)
  }
  const toL = (px: number, b: number[]) => {
    for (let i = 0; i < 3; i++) if (px <= b[i + 1] || i === 2) return i + (px - b[i]) / (b[i + 1] - b[i])
    return 3
  }
  function setL() {
    const b = edges(),
      px = edgeAt(Math.min(L, 3.03), b)
    $('#grip').style.transform = mob ? `translateY(${f1(px)}px)` : `translateX(${f1(px)}px)`
    $$('.leaf').forEach((l, i) => {
      const v = clamp(L - i)
      $('.plank', l).style.transform = mob ? `translateY(${f1((v - 1) * 100.5)}%)` : `translateX(${f1((v - 1) * 100.5)}%)`
      l.classList.toggle('on', v > 0.3)
      $('.nm', l).setAttribute('aria-pressed', String(Math.round(L) === i + 1))
    })
    const i = clamp(Math.round(L) - 1, 0, 2),
      p = PLANS[i]
    text($('#priceNow'), `${p.name}, ${rs(p.price)}`)
    text($('#planGo'), t.plans.demo(p.name))
    text($('#fPlan'), p.name)
    $('#grip').setAttribute('aria-valuenow', String(i + 1))
    $('#grip').setAttribute('aria-valuetext', `${p.name}, ${rs(p.price)}`)
  }
  function choose(i: number) {
    state.plan = i
    if (Lto !== i + 1) play('slide')
    drawPeople()
    Lto = i + 1
    if (reduced.matches) {
      L = Lto
      setL()
      return
    }
    let v = 0,
      l = performance.now()
    cancelAnimationFrame(Lraf)
    const f = (n: number) => {
      const dt = Math.min(0.03, (n - l) / 1000)
      l = n
      v += (-150 * (L - Lto) - 22 * v) * dt
      L += v * dt
      if (Math.abs(L - Lto) + Math.abs(v) < 0.003) L = Lto
      else Lraf = requestAnimationFrame(f)
      setL()
    }
    Lraf = requestAnimationFrame(f)
  }

  /* ------------------------------------------------------------------ trade and events */
  function setTrade(trade: Trade) {
    state.trade = trade
    document.body.dataset.trade = trade
    $$('[data-trade-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tradeBtn === trade)))
    pad.setTrade(trade)
    plies.yellow.e.style.display = shop() ? 'none' : ''
    if (shop() && state.method === 'juice') pay('cash')
    state.last = shop() ? 'bulb' : 'mine'
    miss = 0
    drawItems()
    drawLeaves()
    update()
    drawTix()
    $('#d1').innerHTML = ART[shop() ? 'battery' : 'cafe']()
    $('#d2').innerHTML = ART[shop() ? 'plug' : 'patate']()
    measure()
  }
  function pay(m: Method) {
    state.method = m
    $$('.method').forEach((b) => {
      b.setAttribute('aria-checked', String(b.dataset.m === m))
      b.tabIndex = b.dataset.m === m ? 0 : -1
    })
    update()
  }
  function wire() {
    root.addEventListener(
      'click',
      (e) => {
        const on = e.target as HTMLElement,
          hit = (s: string) => on.closest<HTMLElement>(s)
        const g = hit('[data-go]')
        if (g) {
          go(g.dataset.go!)
          return
        }
        if (hit('[data-lang]')) {
          remember()
          switchLang()
          return
        }
        if (hit('[data-chat]')) {
          stopTour()
          chat('demo')
          sheetBox.showModal()
          return
        }
        const k = hit('[data-ask]')
        if (k) {
          chat(k.dataset.ask as Ask)
          $(`[data-ask="${k.dataset.ask}"]`).focus()
          return
        }
        const b = hit('[data-trade-btn]')
        if (b) {
          setTrade(b.dataset.tradeBtn as Trade)
          return
        }
        const l = hit('.leaf')
        if (l && !hit('#grip')) choose(+l.dataset.i!)
      },
      { signal },
    )
    $('#menuItems').addEventListener('click', (e) => {
      const on = e.target as HTMLElement,
        d = on.closest<HTMLElement>('.dish')
      if (!d) return
      const id = d.dataset.id as ItemId
      if (on.closest('.minus')) setQty(id, -1)
      else if (on.closest('.plate')) setQty(id, 1)
    })
    $('#play').onclick = () => {
      if (tour) {
        glide = null
        stopTour()
      } else startTour()
    }
    $('#chatX').onclick = () => sheetBox.close()
    sheetBox.onclick = (e) => {
      if (e.target === sheetBox) sheetBox.close()
    }
    $('#chatGo').onclick = () => openMessage(askText())
    addEventListener(
      'scroll',
      () => {
        if (!touched && scrollY > 120) {
          touched = true
          say()
        }
      },
      { passive: true, signal },
    )
    $('#bell').onclick = ready
    $('#kready').onclick = ready
    $('#klate').onclick = () => {
      state.late = true
      state.ready = false
      kitchen()
      rail()
      kick()
    }
    $$('.method').forEach((b) => {
      b.onclick = () => pay(b.dataset.m as Method)
      b.onkeydown = (e) => {
        const d = ARROWS[e.key]
        if (!d) return
        e.preventDefault()
        const a = $$('.method').filter((x) => x.offsetWidth),
          n = a[(a.indexOf(b) + d + a.length) % a.length]
        pay(n.dataset.m as Method)
        n.focus({ preventScroll: true })
      }
    })
    const split = (v: boolean) => {
      state.split = v
      showSplit()
      plies.white.fv += 2
      update()
    }
    $('#one').onclick = () => split(false)
    $('#two').onclick = () => split(true)
    wireStock()
    $('#keypad').onclick = (e) => {
      const k = (e.target as Element).closest('button')
      if (!k) return
      play('key')
      const key = k.dataset.key!,
        g = key ? (state.typing ? String(state.grams) : '') + key : ''
      state.typing = key !== ''
      state.grams = clamp(+g || 0, 0, 5000)
      state.qty.shop.nails = 1
      update()
    }
    let w = innerWidth
    addEventListener(
      'resize',
      () => {
        const was = mob
        measure()
        pad.rings()
        if (innerWidth !== w) {
          w = innerWidth
          if (was !== mob) {
            drawObjects(root, mob, t)
            update()
          }
          setL()
        }
      },
      { signal },
    )
    reduced.addEventListener(
      'change',
      () => {
        PL.forEach((p) => {
          plies[p].sig = ''
        })
        kick()
      },
      { signal },
    )
    void document.fonts.ready.then(() => {
      if (!signal.aborted) {
        measure()
        setL()
        pad.rings()
        if (Math.abs(scrollY - arrived) < 2) openAtLink()
      }
    })
    $$('.slip').forEach((s) => $('summary', s).addEventListener('click', () => play('paper')))
    /* opening an answer or a second row of staff cards moves everything below it */
    const size = new ResizeObserver(() => measure())
    size.observe($('#s-questions'))
    size.observe($('#s-plans'))
    signal.addEventListener('abort', () => size.disconnect())
  }

  function showSplit() {
    $('#one').setAttribute('aria-pressed', String(!state.split))
    $('#two').setAttribute('aria-pressed', String(state.split))
  }
  /* changing language rebuilds the page: keep the place on the page and what was typed */
  function remember() {
    const q = stops[nearest()]
    state.resume = { id: q.id, offset: scrollY - q.y, form: pad.read() }
  }
  function resume() {
    const from = state.resume
    if (!from) return
    state.resume = null
    pad.write(from.form)
    const q = stops.find((s) => s.id === from.id)
    if (q) scrollTo(0, q.y + from.offset)
    Sy = scrollY
    $('[data-lang]').focus({ preventScroll: true })
  }

  /** A link from another page, such as /#s-plans, opens at that section. */
  let arrived = NaN
  function openAtLink() {
    const q = stops.find((s) => '#' + s.id === location.hash)
    if (!q) return
    scrollTo(0, q.y)
    Sy = arrived = scrollY
  }

  textures()
  mob = innerWidth <= 960
  buildPlies()
  drawObjects(root, mob, t)
  drawCrates()
  const drawPeople = mountPeople(root, t)
  mountGear(root, t)
  const pad = mountForm({ root, t, reduced, isPhone: () => mob, scrollToTop: glideTo })
  const method = state.method
  setTrade(state.trade)
  pay(method)
  showSplit()
  soundButtons(root, t.hero.soundOn, t.hero.soundOff)
  wireDocket()
  wire()
  measure()
  setL()
  if (state.resume) resume()
  else openAtLink()

  return () => {
    stopTour()
    life.abort()
    cancelAnimationFrame(raf)
    cancelAnimationFrame(drawerAnim)
    cancelAnimationFrame(Lraf)
    cancelAnimationFrame(boxRaf)
    waits.forEach((w) => clearTimeout(w))
    root.innerHTML = ''
  }
}
