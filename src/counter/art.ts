/* ================================================================== helpers */
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const ss = (a: number, b: number, t: number) => {
  t = clamp((t - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export const rs = (n: number) => 'Rs\u00a0' + Math.round(n).toLocaleString('en-US')
export function rng(a: number) {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const f1 = (n: number) => n.toFixed(1)

/* ================================================================== drawing
   One light, from the top left. Every object drops its shadow to the lower right. */
export const svg = (w: number, h: number, body: string) => `<svg viewBox="${-w / 2} ${-h / 2} ${w} ${h}" aria-hidden="true">${body}</svg>`
export const shade = (r: number, dx = 9, dy = 14, o = 0.42) =>
  `<circle cx="${dx}" cy="${dy}" r="${r}" fill="#06201c" opacity="${o}" filter="url(#bl)"/>`
export const at = (x: number, y: number, r: number, s: number | string, b: string) =>
  `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})">${b}</g>`
export function curve(p: number[][]) {
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2,
      my = (p[i][1] + p[i + 1][1]) / 2
    d += `Q${f1(p[i][0])} ${f1(p[i][1])} ${f1(mx)} ${f1(my)}`
  }
  return d
}
export function blob(r: number, rand: () => number, n = 9, j = 0.18) {
  const p: number[][] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283,
      q = r * (1 - j + rand() * j * 2)
    p.push([Math.cos(a) * q, Math.sin(a) * q])
  }
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = p[i],
      b = p[(i + 1) % n],
      m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    d += (i ? '' : `M${f1((p[n - 1][0] + a[0]) / 2)} ${f1((p[n - 1][1] + a[1]) / 2)}`) + `Q${f1(a[0])} ${f1(a[1])} ${f1(m[0])} ${f1(m[1])}`
  }
  return d + 'Z'
}

/* enamel plate: white with a carbon-blue rim */
export const plate = (
  inner: string,
  well = 104,
) => `${shade(138)}<circle r="140" fill="#F7F6F0"/><circle r="137.5" fill="none" stroke="#123C8C" stroke-width="5"/>
<path d="M-118 -40A125 125 0 0 1 -20 -123" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M122 30A126 126 0 0 1 20 124" fill="none" stroke="#DAD8CC" stroke-width="12" stroke-linecap="round"/>
<circle r="${well + 2}" fill="#CFCDC0"/><circle r="${well}" cx="2" cy="3" fill="#EFEDE4"/>${inner}`

export function noodles(n: number, R: number, seed: number, w = 6) {
  const r = rng(seed),
    col = ['#E3A23A', '#D68F2B', '#F0BB58', '#C97F22', '#EAAE48']
  let o = ''
  for (let i = 0; i < n; i++) {
    const a0 = r() * 6.28,
      cr = r() * R * 0.5,
      cx = Math.cos(a0) * cr,
      cy = Math.sin(a0) * cr,
      q = R * (0.22 + r() * 0.38),
      s = r() * 6.28,
      sw = (1.6 + r() * 2.8) * (r() < 0.5 ? -1 : 1),
      wb = r() * 3,
      p: number[][] = []
    for (let k = 0; k <= 12; k++) {
      const t = k / 12,
        a = s + sw * t,
        rr = q * (1 + 0.16 * Math.sin(t * 9 + wb))
      let x = cx + Math.cos(a) * rr,
        y = cy + Math.sin(a) * rr
      const d = Math.hypot(x, y),
        m = R * (0.9 + 0.08 * Math.sin(a * 5 + i))
      if (d > m) {
        x *= m / d
        y *= m / d
      }
      p.push([x, y])
    }
    const d = curve(p)
    o += `<path d="${d}" fill="none" stroke="#6E3D12" stroke-opacity=".5" stroke-width="${w + 2.6}" stroke-linecap="round" transform="translate(1 1.6)"/><path d="${d}" fill="none" stroke="${col[i % 5]}" stroke-width="${w}" stroke-linecap="round"/>`
    if (i % 3 === 0)
      o += `<path d="${d}" fill="none" stroke="#FAD98C" stroke-opacity=".75" stroke-width="${f1(w * 0.22)}" stroke-linecap="round" transform="translate(-1 -1.4)"/>`
  }
  return o
}
export const chicken = `<path d="M-24 3C-22 -9 -6 -10 6 -9C18 -8 26 -4 24 4C22 11 6 9 -4 10C-16 11 -25 10 -24 3Z" fill="#5d3313" opacity=".45" transform="translate(2 3.5)"/><path d="M-24 3C-22 -9 -6 -10 6 -9C18 -8 26 -4 24 4C22 11 6 9 -4 10C-16 11 -25 10 -24 3Z" fill="#C78A4E"/><path d="M-20 0C-14 -7 4 -7 20 -3" stroke="#EBC38C" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-12 -7L-8 8M0 -8L4 8M12 -7L15 6" stroke="#7A431C" stroke-width="2.6" stroke-linecap="round"/>`
export const onion = `<ellipse rx="5" ry="4.4" fill="#D9E8AE" stroke="#4F8B33" stroke-width="2.6"/>`
export const leaf = `<path d="M0 12C-9 8 -13 2 -8 -3C-12 -9 -3 -13 0 -8C4 -14 12 -8 8 -2C13 3 8 9 0 12Z" fill="#3F7D35"/><path d="M0 11V-4M0 4L-5 -1M0 4L5 -1" stroke="#9CC77B" stroke-width="1.3" fill="none"/>`
export function toppings(R: number, seed: number, n = 7) {
  const r = rng(seed)
  let o = ''
  for (let i = 0; i < 9; i++) {
    const a = r() * 6.28,
      d = Math.sqrt(r()) * R * 0.85
    o += at(
      Math.cos(a) * d,
      Math.sin(a) * d,
      r() * 180,
      1,
      `<path d="M-15 0Q0 ${f1(r() * 10 - 5)} 15 0" stroke="#9c3f10" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45" transform="translate(1 2)"/><path d="M-15 0Q0 ${f1(r() * 10 - 5)} 15 0" stroke="#EA7A2C" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    )
  }
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + 0.4,
      d = R * (0.18 + 0.62 * Math.sqrt((i + 0.5) / n))
    o += at(Math.cos(a) * d, Math.sin(a) * d, r() * 180, 1, chicken)
  }
  for (let i = 0; i < 20; i++) {
    const a = r() * 6.28,
      d = Math.sqrt(r()) * R * 0.9
    o += at(Math.cos(a) * d, Math.sin(a) * d, r() * 180, 0.8 + r() * 0.4, onion)
  }
  return o
}
/* prawn: overlapping segments around an arc, tail fan at the end */
export const prawn = (() => {
  let o = '',
    sh = ''
  for (let k = 0; k < 8; k++) {
    const a = ((-205 + k * 33) * Math.PI) / 180,
      R = 18,
      x = Math.cos(a) * R,
      y = Math.sin(a) * R,
      w = 12.5 - k * 0.95
    sh += `<ellipse cx="${f1(x + 2)}" cy="${f1(y + 4)}" rx="${f1(w)}" ry="${f1(w * 0.8)}"/>`
    o += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${-205 + k * 33 + 90})"><ellipse rx="${f1(w * 0.82)}" ry="${f1(w)}" fill="${k % 2 ? '#F29A6B' : '#F7B189'}"/><path d="M${f1(-w * 0.5)} ${f1(-w * 0.8)}Q${f1(-w * 0.1)} 0 ${f1(-w * 0.5)} ${f1(w * 0.8)}" stroke="#D5582C" stroke-width="2" fill="none"/></g>`
  }
  const a = ((-205 + 8 * 33) * Math.PI) / 180
  o += `<g transform="translate(${f1(Math.cos(a) * 18)} ${f1(Math.sin(a) * 18)}) rotate(${-205 + 8 * 33 + 90})"><path d="M-3 0L15 -10L11 -1L16 8L-1 4Z" fill="#D5582C"/></g>`
  return `<g fill="#4b1c08" opacity=".4">${sh}</g>${o}`
})()
export const palmRound = `<circle cx="2" cy="4" r="17" fill="#3b4a1f" opacity=".35"/><circle r="17" fill="#F4EDCF"/><circle r="16" fill="none" stroke="#D5CB9C" stroke-width="2"/><circle r="10.5" fill="none" stroke="#DDD3A6" stroke-width="1.6"/><circle r="5.5" fill="#FBF7E4" stroke="#DDD3A6" stroke-width="1.4"/>`
export const tomato = `<circle cx="2" cy="4" r="18" fill="#3b1a10" opacity=".35"/><circle r="18" fill="#C9351F"/><circle r="15" fill="#E4573A"/>${[0, 1, 2, 3].map((k) => `<g transform="rotate(${k * 90 + 20})"><path d="M3 3L12 2A12 12 0 0 1 2 12Z" fill="#F39A62"/><circle cx="7" cy="6" r="1.4" fill="#FBE3A8"/></g>`).join('')}`
export const patateCake = (cut = false) => {
  let c = ''
  for (let i = -5; i <= 5; i++) {
    const a = ((-90 + i * 15) * Math.PI) / 180
    c += `<path d="M${f1(Math.cos(a) * 36)} ${f1(Math.sin(a) * 36 + 12)}L${f1(Math.cos(a) * 43)} ${f1(Math.sin(a) * 43 + 12)}" stroke="#8C5219" stroke-width="2.6" stroke-linecap="round"/>`
  }
  const r = rng(5)
  let s = ''
  for (let i = 0; i < 34; i++) {
    const a = -Math.PI * r(),
      d = 6 + r() * 28
    s += `<circle cx="${f1(Math.cos(a) * d)}" cy="${f1(Math.sin(a) * d + 10)}" r="${f1(0.8 + r() * 1.1)}" fill="#FFF6DD"/>`
  }
  const b = 'M-45 13A45 45 0 0 1 45 13Q0 24 -45 13Z'
  return (
    `<path d="${b}" fill="#4a2a0a" opacity=".42" transform="translate(4 7)"/><path d="${b}" fill="#CE8530"/><path d="M-38 8A40 40 0 0 1 2 -29" stroke="#EDB668" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M6 -10Q22 -8 28 6" stroke="#B06C20" stroke-width="5" fill="none" stroke-linecap="round"/>${c}${s}` +
    (cut
      ? `<path d="M6 -34L48 -14L48 24L0 22Q10 8 2 -4Q12 -18 6 -34Z" fill="#EFEDE4"/><path d="M6 -33Q12 -18 2 -4Q10 8 0 20" stroke="#8C5219" stroke-width="3" fill="none"/><path d="M1 -28Q7 -16 -3 -3Q5 7 -5 17L-16 15Q-8 2 -13 -6Q-6 -18 -9 -28Z" fill="#EE8D2B"/><g fill="#FFF8E8"><circle cx="-6" cy="-16" r="2"/><circle cx="-8" cy="-4" r="1.8"/><circle cx="-5" cy="7" r="2"/><circle cx="-2" cy="-22" r="1.5"/></g>`
      : '')
  )
}
export const passion = `<ellipse cx="3" cy="5" rx="24" ry="23" fill="#201510" opacity=".4"/><circle r="24" fill="#6A2A3C"/><circle r="20.5" fill="#F4E3C6"/><circle r="17" fill="#F0A21C"/>${[
  ...Array(11),
]
  .map((_, i) => {
    const a = i * 2.4,
      d = 3 + i * 1.05
    return `<ellipse cx="${f1(Math.cos(a) * d)}" cy="${f1(Math.sin(a) * d)}" rx="2.1" ry="3" transform="rotate(${i * 40} ${f1(Math.cos(a) * d)} ${f1(Math.sin(a) * d)})" fill="#23160F"/>`
  })
  .join('')}<path d="M-21 -9A23 23 0 0 1 -8 -21" stroke="#A85467" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
export const patate = `<path d="M-27 7C-25 -7 -9 -14 7 -12C20 -11 30 -5 28 2C25 12 8 13 -5 13C-17 14 -28 14 -27 7Z" fill="#201510" opacity=".4" transform="translate(3 5)"/><path d="M-27 7C-25 -7 -9 -14 7 -12C20 -11 30 -5 28 2C25 12 8 13 -5 13C-17 14 -28 14 -27 7Z" fill="#B4623F"/><path d="M-20 1C-12 -8 4 -9 16 -6" stroke="#DB9169" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-8 6l6 1M8 4l7 0M-17 8l4 1" stroke="#7B3B22" stroke-width="2" stroke-linecap="round"/>`
export const tin = `<circle cx="3" cy="5" r="25" fill="#201510" opacity=".4"/><circle r="25" fill="#8D5A2B"/><circle r="22" fill="#3C2214"/>${[
  ...Array(16),
]
  .map((_, i) => {
    const a = i * 2.4,
      d = 4.4 * Math.sqrt(i)
    return at(
      Math.cos(a) * d,
      Math.sin(a) * d,
      i * 53,
      0.9,
      `<ellipse rx="4.6" ry="3.2" fill="#6B3F22"/><path d="M-4 0Q0 -1.5 4 0" stroke="#2A160C" stroke-width="1"/>`,
    )
  })
  .join('')}`
export const prawnPair = at(-9, -7, 0, 0.66, prawn) + at(9, 9, 170, 0.66, prawn)
export const palm3 = at(-12, -9, 0, 0.8, palmRound) + at(12, -5, 30, 0.8, palmRound) + at(-1, 13, 60, 0.8, palmRound)

/** The drawing of each sample product, by item id. */
export const ART = {
  mine: () =>
    svg(300, 300, plate(`<g transform="translate(2 2)"><circle r="92" fill="#8A4E17" opacity=".55"/>${noodles(78, 96, 7)}${toppings(82, 21)}</g>`)),
  curry: () => {
    const r = rng(3)
    let g = ''
    for (let i = 0; i < 260; i++) {
      const a = r() * 6.28,
        d = Math.sqrt(r())
      const x = -42 + Math.cos(a) * d * 52,
        y = Math.sin(a) * d * 84
      if (Math.hypot(x, y) > 100) continue
      g += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="4.6" ry="1.9" transform="rotate(${f1(r() * 180)} ${f1(x)} ${f1(y)})" fill="${r() < 0.5 ? '#FFFEF8' : '#E4DEC8'}"/>`
    }
    let oil = ''
    for (let i = 0; i < 16; i++)
      oil += `<circle cx="${f1(18 + r() * 70)}" cy="${f1(-62 + r() * 124)}" r="${f1(1.5 + r() * 3)}" fill="#F0A442" opacity=".85"/>`
    return svg(
      300,
      300,
      plate(`<path d="M8 -94C64 -92 100 -48 100 0C100 50 62 94 6 92C-10 60 18 20 4 -20C-2 -50 -4 -74 8 -94Z" fill="#8E4210"/><path d="M14 -88C64 -86 94 -44 94 0C94 46 60 86 14 85C0 56 24 18 11 -20C5 -48 4 -70 14 -88Z" fill="#CB6C1A"/>${oil}<ellipse cx="-38" cy="6" rx="56" ry="88" fill="#8a7a4e" opacity=".4"/><ellipse cx="-42" cy="0" rx="55" ry="87" fill="#F1ECDB"/>${g}
    ${at(46, -52, 10, 1.12, prawn)}${at(68, -2, 80, 1.12, prawn)}${at(30, 10, 200, 1.05, prawn)}${at(54, 50, 140, 1.12, prawn)}${at(20, -22, 50, 0.95, leaf)}${at(46, 24, -30, 0.9, leaf)}${at(-44, -8, 14, 1, leaf)}`),
    )
  },
  palmiste: () => {
    const r = rng(11)
    let rib = ''
    for (let i = 0; i < 26; i++) {
      const x = r() * 120 - 60,
        y = r() * 110 - 55
      rib += at(
        x,
        y,
        r() * 180,
        1,
        `<path d="M-22 0Q-8 ${f1(r() * 22 - 11)} 6 0T26 2" stroke="#6c7440" stroke-opacity=".4" stroke-width="8" fill="none" transform="translate(1 2)"/><path d="M-22 0Q-8 ${f1(r() * 22 - 11)} 6 0T26 2" stroke="${i % 2 ? '#F8F2DA' : '#EBE2BD'}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      )
    }
    let gr = ''
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785
      gr += at(
        Math.cos(a) * 62,
        Math.sin(a) * 62,
        i * 45 + 90,
        1,
        `<path d="${blob(34, rng(i + 2), 11, 0.16)}" fill="${i % 2 ? '#5E9A3E' : '#78B04C'}"/><path d="M0 26Q3 0 0 -26M0 8L-12 -2M0 8L12 -2M0 -6L-9 -14M0 -6L9 -14" stroke="#B9DB8C" stroke-width="2" fill="none"/>`,
      )
    }
    return svg(
      300,
      300,
      plate(
        `${gr}${rib}${at(-34, -26, 0, 1.2, palmRound)}${at(6, -44, 30, 1.2, palmRound)}${at(38, -14, 60, 1.2, palmRound)}${at(-12, 6, 20, 1.2, palmRound)}${at(26, 32, 0, 1.2, palmRound)}${at(-44, 30, 0, 1.1, tomato)}${at(58, 20, 0, 0.9, tomato)}${at(-8, 56, 40, 1, tomato)}`,
      ),
    )
  },
  patate: () =>
    svg(
      300,
      300,
      plate(
        `${at(-34, -34, -38, 1.15, patateCake())}${at(40, -30, 48, 1.15, patateCake())}${at(-36, 44, -160, 1.15, patateCake())}${at(38, 46, 8, 1.15, patateCake(true))}`,
      ),
    ),
  passion: () => {
    const r = rng(8)
    let s = ''
    for (let i = 0; i < 17; i++) {
      const a = r() * 6.28,
        d = Math.sqrt(r()) * 82
      s += `<ellipse cx="${f1(Math.cos(a) * d)}" cy="${f1(Math.sin(a) * d)}" rx="4.4" ry="6.6" transform="rotate(${f1(r() * 180)} ${f1(Math.cos(a) * d)} ${f1(Math.sin(a) * d)})" fill="#24170E"/><circle cx="${f1(Math.cos(a) * d - 1.5)}" cy="${f1(Math.sin(a) * d - 2)}" r="1.3" fill="#C98E3C"/>`
    }
    return svg(
      300,
      300,
      `${shade(118, 20, 30, 0.5)}<circle r="122" fill="#D9E6E2"/><circle r="120" fill="none" stroke="#fff" stroke-width="5"/><circle r="104" fill="#C47A0C"/><circle cx="3" cy="4" r="101" fill="#F3A81F"/><path d="${blob(70, r, 10, 0.2)}" fill="#F8BD45"/>${s}
    ${at(-34, -30, 18, 1, '<rect x="-27" y="-27" width="54" height="54" rx="10" fill="#FFF3CF" opacity=".72"/><path d="M-20 14V-20H14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>')}${at(36, 36, -24, 1, '<rect x="-25" y="-25" width="50" height="50" rx="10" fill="#FFF3CF" opacity=".62"/><path d="M-18 12V-18H12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>')}
    <path d="M26 -4L150 -112" stroke="#06201c" stroke-width="18" opacity=".3" transform="translate(12 20)" filter="url(#bs)"/><path d="M26 -4L150 -112" stroke="#FBFBF7" stroke-width="18" stroke-linecap="round"/><path d="M26 -4L150 -112" stroke="#123C8C" stroke-width="18" stroke-dasharray="10 16"/><path d="M-92 -50A105 105 0 0 1 -50 -92" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    )
  },
  cafe: () =>
    svg(
      300,
      300,
      `${shade(138)}<circle r="140" fill="#F7F6F0"/><circle r="137" fill="none" stroke="#123C8C" stroke-width="6"/><circle r="104" fill="#E3E1D6"/><circle cx="2" cy="3" r="100" fill="#F1EFE6"/>
    <circle cx="8" cy="12" r="84" fill="#3c3a30" opacity=".35" filter="url(#bs)"/><path d="M62 42L104 74" stroke="#CFCDC0" stroke-width="30" stroke-linecap="round"/><path d="M62 40L102 70" stroke="#FBFAF5" stroke-width="23" stroke-linecap="round"/><circle r="84" fill="#FBFAF5"/><circle r="82" fill="none" stroke="#123C8C" stroke-width="4"/><circle r="71" fill="#2E190F"/><circle cx="2" cy="3" r="68" fill="#4A2A18"/><path d="M-58 8A60 60 0 0 1 20 -56C0 -40 -30 -30 -40 0C-46 20 -54 24 -58 8Z" fill="#9A6433"/><path d="M40 44A60 60 0 0 1 -10 58C10 52 26 40 40 44Z" fill="#7B4A26"/><g fill="#C08A50"><circle cx="-20" cy="-26" r="4"/><circle cx="-6" cy="-38" r="2.6"/><circle cx="-34" cy="-4" r="3"/></g>
    <g transform="rotate(-28)"><path d="M-112 64H44" stroke="#3c3a30" opacity=".3" stroke-width="9" transform="translate(5 8)" stroke-linecap="round"/><path d="M-60 104H60" stroke="#B9C2C5" stroke-width="8" stroke-linecap="round"/><ellipse cx="-74" cy="104" rx="26" ry="15" fill="#D8DEE0" stroke="#9AA5A9" stroke-width="2"/></g>`,
    ),
  bulb: () => {
    let t = ''
    for (let i = 0; i < 4; i++) t += `<path d="M-27 ${62 + i * 13}L27 ${57 + i * 13}" stroke="#7F8B8F" stroke-width="5" stroke-linecap="round"/>`
    const b = 'M0 -118C-52 -118 -78 -80 -72 -38C-68 -8 -40 8 -34 48H34C40 8 68 -8 72 -38C78 -80 52 -118 0 -118Z'
    return svg(
      300,
      300,
      `<g transform="rotate(32)"><g transform="translate(12 10)" opacity=".4" filter="url(#bl)"><path d="${b}" fill="#06201c"/><rect x="-27" y="48" width="54" height="66" fill="#06201c"/></g><rect x="-27" y="50" width="54" height="58" rx="5" fill="#C9D1D4"/>${t}<path d="M-14 108H14L8 120H-8Z" fill="#2B3335"/><path d="${b}" fill="#F8F6EC"/><path d="M40 -96C66 -74 66 -40 50 -18C38 0 32 20 28 46H34C40 8 68 -8 72 -38C76 -68 62 -90 40 -96Z" fill="#DAD7C8"/><path d="M-52 -62C-50 -82 -38 -96 -20 -102" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-36 34H36V54H-36Z" fill="#E9E7DC"/></g>`,
    )
  },
  plug: () => {
    const loop = (r: number, x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.86}"/>`
    const c = loop(92, -28, -14) + loop(80, -20, -8) + loop(70, -32, -20) + loop(86, -16, -18)
    const sock = (x: number) =>
      `<g transform="translate(${x} 0)"><rect x="-30" y="-30" width="60" height="60" rx="5" fill="#E9EAE4"/><rect x="-5" y="-21" width="10" height="17" rx="2" fill="#263034"/><rect x="-21" y="5" width="15" height="9" rx="2" fill="#263034"/><rect x="6" y="5" width="15" height="9" rx="2" fill="#263034"/></g>`
    return svg(
      300,
      300,
      `<g fill="none" stroke-width="13"><g stroke="#06201c" opacity=".38" transform="translate(8 13)" filter="url(#bs)">${c}</g><g stroke="#C9CCC6">${c}</g><g stroke="#FBFBF7" stroke-width="7" transform="translate(-1 -2)">${c}</g></g><g transform="translate(38 62) rotate(-16)"><rect x="-104" y="-38" width="222" height="88" rx="12" fill="#06201c" opacity=".4" filter="url(#bs)"/><rect x="-112" y="-44" width="222" height="86" rx="10" fill="#FBFBF7"/><path d="M-106 38H104" stroke="#C9CCC6" stroke-width="6"/>${sock(-70)}${sock(0)}${sock(70)}</g>`,
    )
  },
  nails: (k = 46) => {
    const r = rng(14)
    let o = ''
    for (let i = 0; i < k; i++) {
      const a = r() * 6.28,
        d = Math.sqrt(r()) * 68
      o += at(
        Math.cos(a) * d,
        Math.sin(a) * d * 0.8,
        r() * 360,
        1,
        `<path d="M-36 0H30" stroke="#1b2426" opacity=".4" stroke-width="5" transform="translate(3 5)"/><path d="M-36 0H26L36 0" stroke="#87949A" stroke-width="5.4"/><path d="M-36 -1.2H26" stroke="#DDE4E6" stroke-width="1.8"/><path d="M26 -2.7L38 0L26 2.7Z" fill="#87949A"/><rect x="-40" y="-8" width="5" height="16" rx="2" fill="#B9C4C8"/>`,
      )
    }
    return svg(
      300,
      300,
      `<path d="M-118 -96L104 -116L124 92L-98 118Z" fill="#06201c" opacity=".42" filter="url(#bl)" transform="translate(9 13)"/><path d="M-118 -96L-60 -94L-10 -104L40 -104L104 -116L110 -40L118 20L124 92L60 92L0 106L-98 118L-104 30Z" fill="#B98B58"/><path d="M-118 -96L-104 30L-98 118L-84 20Z" fill="#D2A673"/><path d="M104 -116L90 -10L124 92L118 20Z" fill="#9C7142"/>${o}`,
    )
  },
  brush: () => {
    let b = ''
    const r = rng(4)
    for (let i = 0; i < 26; i++) {
      const x = -37 + i * 3
      b += `<path d="M${x} 20Q${f1(x + r() * 4 - 2)} 70 ${f1(x * 0.95 + r() * 6 - 3)} ${f1(112 + r() * 10)}" stroke="${i % 3 ? '#3A2A1E' : '#6B4E36'}" stroke-width="3.6" fill="none"/>`
    }
    return svg(
      300,
      300,
      `<g transform="rotate(38)"><path d="M-16 -128Q0 -142 16 -128L22 -40L42 -22V112H-42V-22L-22 -40Z" fill="#06201c" opacity=".4" filter="url(#bl)" transform="translate(13 6)"/>${b}<path d="M-16 -128Q0 -142 16 -128C18 -90 12 -60 30 -30H-30C-12 -60 -18 -90 -16 -128Z" fill="#C23F2B"/><path d="M-10 -124C-10 -90 -6 -60 -18 -34" stroke="#E98368" stroke-width="5" fill="none" stroke-linecap="round"/><circle cy="-120" r="5" fill="#1F5A4E"/><rect x="-41" y="-32" width="82" height="58" rx="3" fill="#C9D1D4"/><path d="M-41 -20H41M-41 14H41" stroke="#8A979B" stroke-width="4"/><rect x="-38" y="-32" width="10" height="58" fill="#EEF2F3"/></g>`,
    )
  },
  battery: () => {
    const c = (x: number) =>
      `<g transform="translate(${x} 0)"><rect x="-9" y="-96" width="18" height="12" rx="3" fill="#B9C4C8"/><rect x="-23" y="-86" width="46" height="172" rx="6" fill="#263034"/><path d="M-23 -80A6 6 0 0 1 -17 -86H17A6 6 0 0 1 23 -80V-30H-23Z" fill="#C88A3A"/><rect x="-17" y="-82" width="7" height="164" rx="3" fill="#fff" opacity=".32"/><path d="M0 -66V-48M-9 -57H9" stroke="#fff" stroke-width="4"/></g>`
    return svg(
      300,
      300,
      `<g transform="rotate(-14)"><rect x="-112" y="-106" width="224" height="212" rx="10" fill="#06201c" opacity=".4" filter="url(#bl)" transform="translate(9 14)"/><rect x="-112" y="-106" width="224" height="212" rx="8" fill="#E3E9E7"/><rect x="-112" y="-106" width="224" height="212" rx="8" fill="none" stroke="#fff" stroke-width="4"/>${c(-76)}${c(-25)}${c(26)}${c(77)}</g>`,
    )
  },
}
export const clipArt = svg(
  140,
  64,
  `<path d="M-64 30L-52 -8H52L64 30Z" fill="#0a1716" opacity=".4" transform="translate(5 8)" filter="url(#bs)"/><path d="M-50 -8C-54 -36 -18 -38 -16 -10M50 -8C54 -36 18 -38 16 -10" fill="none" stroke="#C9D1D4" stroke-width="5"/><path d="M-64 30L-52 -10H52L64 30Z" fill="#242D2F"/><path d="M-50 -7H50" stroke="#66757A" stroke-width="3"/><path d="M-62 26H62" stroke="#11181A" stroke-width="5"/>`,
)

const ICE = '<path d="M-118 -58L-60 -92L4 -80L62 -96L122 -50L112 20L124 66L58 96L-8 84L-70 98L-122 52L-108 -4Z" '
export const fishArt = svg(
  300,
  300,
  `${ICE}fill="#06201c" opacity=".35" transform="translate(9 14)" filter="url(#bl)"/>${ICE}fill="#DCEBEE"/><path d="M-118 -58L-60 -92L-40 -40L-108 -4ZM62 -96L122 -50L66 -38ZM-70 98L-122 52L-50 46ZM58 96L124 66L112 20L52 50Z" fill="#fff"/><path d="M-60 -92L-40 -40M62 -96L66 -38M-8 84L-14 52M58 96L52 50" stroke="#A9C3C9" stroke-width="4" fill="none"/>
 <g transform="rotate(-16)"><path d="M-104 4C-70 -44 20 -50 70 -8L112 -42Q104 2 114 46L70 12C20 50 -70 50 -104 4Z" fill="#14211F" opacity=".35" transform="translate(5 9)"/><path d="M-104 2C-70 -46 20 -52 70 -10L112 -44Q104 0 114 44L70 10C20 48 -70 48 -104 2Z" fill="#6F8C97"/><path d="M-104 2C-70 30 20 34 70 10C20 48 -70 48 -104 2Z" fill="#E6EEF0"/><path d="M-92 -8C-50 -42 20 -42 58 -12" stroke="#A9C0C8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-56 -26Q-40 2 -56 28" stroke="#3F5A64" stroke-width="5" fill="none"/><path d="M-8 -6L18 -12L10 10Z" fill="#4D6A75"/><circle cx="-78" cy="-4" r="8" fill="#fff"/><circle cx="-78" cy="-4" r="4.500" fill="#14211F"/><path d="M84 -14L104 -26M86 2L104 2M84 14L106 28" stroke="#4D6A75" stroke-width="4" stroke-linecap="round"/></g>`,
)
export const basketArt = svg(
  300,
  300,
  `<rect x="-108" y="-74" width="232" height="172" rx="22" fill="#06201c" opacity=".4" filter="url(#bl)"/><rect x="-116" y="-84" width="232" height="168" rx="20" fill="#123C8C"/><rect x="-100" y="-68" width="200" height="136" rx="10" fill="#0B2558"/>
 <rect x="-90" y="-58" width="58" height="92" rx="5" fill="#F5D130"/><rect x="-90" y="-36" width="58" height="30" fill="#FBFBF7"/><path d="M-90 -58H-32" stroke="#fff" stroke-width="5"/>${at(8, -26, 0, 1.35, passion)}${at(62, -30, 0, 1.3, tin)}${at(24, 34, -8, 1.45, patate)}${at(-62, 44, 12, 0.9, passion)}
 <path d="M-116 -4H116" stroke="#123C8C" stroke-width="13"/><path d="M-112 -8H112" stroke="#5E86D6" stroke-width="4"/><path d="M-100 -76H92" stroke="#5E86D6" stroke-width="5" stroke-linecap="round"/>`,
)
