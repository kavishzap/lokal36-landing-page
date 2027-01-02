import { CONTACT_BY, openMessage } from '../contact'
import type { Copy } from '../content'
import { ART, basketArt, curve, fishArt, rng } from './art'
import { planName, planPrice, state } from './data'
import { chosenGear } from './gear'
import { play } from './sound'

type Parts = { root: HTMLElement; t: Copy; reduced: MediaQueryList; isPhone: () => boolean; scrollToTop: (y: number) => void }

/** A hand-drawn loop around a choice w by h pixels big. The same seed always gives the same loop. */
function loop(w: number, h: number, seed: number) {
  const random = rng(seed)
  const points: number[][] = []
  const square = (v: number) => Math.sign(v) * Math.abs(v) ** 0.54
  for (let i = 0; i <= 40; i++) {
    const angle = -2.3 + (i / 40) * (Math.PI * 2 + 0.55)
    const k = 1 + (i / 40 - 0.5) * 0.045 + (random() - 0.5) * 0.008
    points.push([w / 2 + square(Math.cos(angle)) * (w / 2 - 1) * k, h / 2 + square(Math.sin(angle)) * (h / 2 - 1) * k])
  }
  return curve(points)
}

/** The order pad in the last section: fill in, circle the choices, tear off the white sheet. */
export function mountForm({ root, t, reduced, isPhone, scrollToTop }: Parts) {
  const d = t.demo
  const $ = <E extends Element = HTMLElement>(s: string, r: ParentNode = root) => r.querySelector<E>(s)!
  const form = $<HTMLFormElement>('#form')
  const pad = $('#pad')
  const copy = $('#copyOut')
  const hint = $('#hint')
  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement
  const value = (name: string) => input(name).value.trim()
  const fields = ['name', 'phone']

  const option = (name: string, id: string, label: string, art = '') =>
    `<label class="opt"><input type="radio" name="${name}" value="${id}">${art && `<span class="pic">${art}</span>`}<span>${label}</span><svg class="ring" aria-hidden="true"></svg></label>`
  const arts: Record<string, string> = { restaurant: ART.mine(), shop: ART.battery(), cold: fishArt, market: basketArt }
  $('#oType').innerHTML = Object.entries(d.types)
    .map(([id, label]) => option('trade', id, label, arts[id]))
    .join('')
  $('#oNeed').innerHTML = d.needs.map((label, i) => option('need', String(i), label)).join('')

  hint.textContent = CONTACT_BY === 'whatsapp' ? d.hintWhatsapp : CONTACT_BY === 'email' ? d.hintEmail : d.closed
  if (!CONTACT_BY) {
    // say it before anyone fills the form in for nothing
    hint.classList.add('shut')
    $('.lines', form).before(hint)
  }

  function circle(chosen: HTMLInputElement, draw = false) {
    const box = chosen.closest<HTMLElement>('.opt')!
    root.querySelectorAll(`.opt input[name="${chosen.name}"]`).forEach((other) => {
      if (other !== chosen) $('.ring', other.parentElement!).innerHTML = ''
    })
    const w = box.offsetWidth
    const h = box.offsetHeight
    if (!w) return
    const ring = $<SVGSVGElement>('.ring', box)
    ring.setAttribute('viewBox', `0 0 ${w} ${h}`)
    ring.innerHTML = `<path d="${loop(w, h, chosen.value.length * 7 + Math.round(w))}"/>`
    if (!draw || reduced.matches) return
    const path = $<SVGPathElement>('path', ring)
    const length = path.getTotalLength()
    path.style.strokeDasharray = String(length)
    path.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }], { duration: 380, easing: 'ease-in-out' })
  }
  /** Draws the loops again after the choices changed size or were set from elsewhere. */
  const rings = () => root.querySelectorAll<HTMLInputElement>('.opt input:checked').forEach((chosen) => circle(chosen))

  const fault = (name: string) => {
    const text = value(name)
    if (name === 'name') return text ? '' : d.missingName
    if (!text) return d.missingPhone
    return (text.match(/\d/g) ?? []).length < 7 ? d.shortPhone : ''
  }
  /** Ticks a field when it is right. Shows what is wrong only when told to, so nobody is corrected while still typing. */
  function check(name: string, show = false) {
    const problem = fault(name)
    const box = input(name).closest<HTMLElement>('.fld')!
    box.classList.toggle('good', !problem)
    if (!problem || show) {
      $('.err', box).textContent = problem
      input(name).setAttribute('aria-invalid', String(!!problem))
    }
    return !problem
  }

  /** What goes in the message. A choice left open is left out. */
  const rows = () =>
    [
      [d.phone, value('phone')],
      [d.type, d.types[value('trade') as keyof typeof d.types] ?? ''],
      [d.need, value('need') ? d.needs[Number(value('need'))] : ''],
      [d.plan, `${planName()}, ${planPrice()}`],
      [d.users, state.asked ? String(state.people) : ''],
      [d.hardware, chosenGear(t)],
    ].filter((row) => row[1])
  const message = () => [d.message, '', `${d.name}: ${value('name')}`, ...rows().map((row) => row.join(': '))].join('\n')

  /** A copy of the white sheet rips off from the left. The form itself is only hidden, so nothing typed is lost. */
  function tearSheet() {
    if (reduced.matches) return
    const sheet = form.cloneNode(true) as HTMLElement
    sheet.removeAttribute('id')
    sheet.inert = true
    sheet.setAttribute('aria-hidden', 'true')
    sheet.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'))
    sheet.querySelectorAll('input').forEach((e) => (e.name = ''))
    Object.assign(sheet.style, { position: 'absolute', inset: '0', zIndex: '2', visibility: 'visible', pointerEvents: 'none' })
    pad.append(sheet)
    const away = isPhone() ? 40 : 60
    sheet.animate(
      [
        { transform: 'none', offset: 0 },
        { transform: 'rotate(-7deg) translateY(6px)', offset: 0.34, easing: 'cubic-bezier(.5,0,.8,.4)' },
        { transform: `translate(${-away}%,-46%) rotate(-26deg) scale(1.06)`, opacity: 1, offset: 0.85 },
        { transform: `translate(${-away - 20}%,-62%) rotate(-31deg) scale(1.08)`, opacity: 0 },
      ],
      { duration: 760, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'both' },
    ).onfinish = () => sheet.remove()
  }

  for (const name of fields) {
    input(name).addEventListener('input', () => check(name, input(name).getAttribute('aria-invalid') === 'true'))
    input(name).addEventListener('blur', () => {
      if (value(name)) check(name, true)
    })
  }
  input('name').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    input('phone').focus()
  })
  form.addEventListener('change', (e) => {
    const chosen = e.target as HTMLInputElement
    if (chosen.type !== 'radio') return
    circle(chosen, true)
    play('write')
  })

  form.onsubmit = (e) => {
    e.preventDefault()
    const wrong = fields.filter((name) => !check(name, true))
    if (wrong.length) {
      input(wrong[0]).focus()
      return
    }
    if (!CONTACT_BY) {
      hint.classList.remove('nudge')
      void hint.offsetWidth
      hint.classList.add('nudge')
      hint.scrollIntoView({ block: 'center', behavior: reduced.matches ? 'auto' : 'smooth' })
      return
    }
    openMessage(message())
    $('#cName').textContent = value('name')
    $('#cLines').replaceChildren(
      ...rows().map(([label, text]) => {
        const row = document.createElement('div')
        const term = document.createElement('dt')
        const detail = document.createElement('dd')
        term.textContent = label
        detail.textContent = text
        row.append(term, detail)
        return row
      }),
    )
    copy.hidden = false
    tearSheet()
    pad.classList.add('sent')
    copy.focus({ preventScroll: true })
    const top = pad.getBoundingClientRect().top
    if (top < 0) scrollToTop(scrollY + top - 16)
    play('tear')
    setTimeout(() => play('stamp'), reduced.matches ? 0 : 620)
  }
  $('#openAgain').onclick = () => openMessage(message())
  $('#again').onclick = () => {
    pad.classList.remove('sent')
    copy.hidden = true
    rings()
    if (!reduced.matches) {
      form.animate(
        [
          { transform: 'translateY(-26px) rotate(-1deg)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        {
          duration: 320,
          easing: 'cubic-bezier(.23,1,.32,1)',
        },
      )
    }
    input('name').focus({ preventScroll: true })
  }

  const kept = [...fields, 'trade', 'need']
  return {
    rings,
    setTrade(trade: string) {
      input('trade').value = trade
      rings()
    },
    /** What was filled in, to carry over a change of language. */
    read: () => kept.map((name) => input(name).value),
    write(values: string[]) {
      kept.forEach((name, i) => (input(name).value = values[i]))
      for (const name of fields) if (value(name)) check(name)
      rings()
    },
  }
}
