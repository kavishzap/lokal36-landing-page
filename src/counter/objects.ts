import type { Copy } from '../content'
import { ART, clipArt, f1, noodles, rng, shade, svg, toppings } from './art'

export function drawerArt() {
  const note = (c: string, d: string, v: string, k: number) =>
    `<g transform="translate(${k * 100 - 200} -52)"><rect x="-45" y="-72" width="90" height="144" rx="4" fill="#1B2325"/><path d="M-45 -72H45V-64H-37V72H-45Z" fill="#10171A"/>${[2, 1, 0].map((i) => `<g transform="translate(${2 - i * 1.5} ${4 - i * 3}) rotate(${(i - 1) * 1.3})"><rect x="-36" y="-62" width="72" height="126" rx="2" fill="${c}" stroke="${d}" stroke-width="1.5"/><rect x="-29" y="-55" width="58" height="112" fill="none" stroke="${d}" stroke-width="1.5"/><circle cy="2" r="19" fill="none" stroke="${d}" stroke-width="5" opacity=".55"/><text transform="rotate(90)" text-anchor="middle" y="7" x="2" font-family="Barlow Condensed" font-weight="700" font-size="21" fill="#1c2a2a">${v}</text><text x="-25" y="-38" font-family="Barlow Condensed" font-weight="700" font-size="14" fill="#1c2a2a">${v}</text></g>`).join('')}<rect x="-45" y="-4" width="90" height="9" rx="3" fill="#9AA6AA"/><circle cy="0" r="6" fill="#DCE2E4"/></g>`
  const r = rng(6)
  let coins = ''
  for (let k = 0; k < 5; k++) {
    const sz = [17, 15, 14, 12, 11][k],
      cl = [
        ['#D5DADB', '#8D989C'],
        ['#D5DADB', '#8D989C'],
        ['#CFD5D6', '#8D989C'],
        ['#C88B4B', '#8A5726'],
        ['#C88B4B', '#8A5726'],
      ][k]
    let c = ''
    for (let i = 0; i < 9; i++)
      c += `<g transform="translate(${f1(r() * 52 - 26)} ${f1(r() * 34 - 17)})"><circle cx="1.5" cy="2.5" r="${sz}" fill="#000" opacity=".35"/><circle r="${sz}" fill="${cl[0]}" stroke="${cl[1]}" stroke-width="1.5"/><circle r="${sz * 0.7}" fill="none" stroke="${cl[1]}" stroke-width="1"/></g>`
    coins += `<g transform="translate(${k * 100 - 200} 68)"><path d="M-45 -36H45V22Q45 36 30 36H-30Q-45 36 -45 22Z" fill="#1B2325"/>${c}</g>`
  }
  return svg(
    510,
    246,
    note('#A9C6B4', '#4F7C64', '2000', 0) +
      note('#C9B3A0', '#86654B', '1000', 1) +
      note('#B8BFCF', '#5A6788', '500', 2) +
      note('#B7CBBB', '#587A5F', '200', 3) +
      note('#D9B9AC', '#A0604A', '100', 4) +
      coins,
  )
}
/* receipt printer from above: window over the paper roll, feed button, steel tear bar at the mouth */
/* drawn in two layers: the lower front lies behind the ticket, everything above the slot lies over it */
export function printerArt(h: number, front = false) {
  const b = h - 22,
    wy = 16,
    wh = b - 34,
    L: string[] = []
  for (let y = -24; y < wh + 24; y += 12) L.push(`<path d="M44 ${wy + y}H252" stroke="#8E8B7E" stroke-opacity=".2" stroke-width="1.4"/>`)
  const body = `<rect x="8" y="12" width="336" height="${h - 10}" rx="24" fill="#06201c" opacity=".45" filter="url(#bl)"/>
  <path d="M24 0H316Q340 0 340 24V${h - 24}Q340 ${h - 4} 320 ${h - 4}H20Q0 ${h - 4} 0 ${h - 24}V24Q0 0 24 0Z" fill="#B9B5A7"/>
  <path d="M24 0H316Q340 0 340 24V${h - 31}Q340 ${h - 11} 320 ${h - 11}H20Q0 ${h - 11} 0 ${h - 31}V24Q0 0 24 0Z" fill="url(#pb)"/>`
  if (!front) return `<svg viewBox="0 0 340 ${h}" aria-hidden="true">${body}</svg>`
  return `<svg viewBox="0 0 340 ${h}" aria-hidden="true"><defs><linearGradient id="pb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBFAF5"/><stop offset="1" stop-color="#E2DFD4"/></linearGradient><linearGradient id="pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9C6BA"/><stop offset=".3" stop-color="#FBFAF5"/><stop offset=".62" stop-color="#F3F1E8"/><stop offset="1" stop-color="#B9B6A9"/></linearGradient><linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F7F8"/><stop offset=".5" stop-color="#AEB9BD"/><stop offset="1" stop-color="#7C888C"/></linearGradient><linearGradient id="pm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1c1a" stop-opacity=".42"/><stop offset="1" stop-color="#0a1c1a" stop-opacity="0"/></linearGradient><clipPath id="pf"><rect x="-20" y="-20" width="380" height="${h - 10}"/></clipPath><clipPath id="pw"><rect x="24" y="${wy}" width="248" height="${wh}" rx="11"/></clipPath></defs>
  <g clip-path="url(#pf)">${body.slice(body.indexOf('<path'))}
  <path d="M5 ${h - 40}V25Q5 4.500 25 4.500H315" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <g clip-path="url(#pw)"><rect x="24" y="${wy}" width="248" height="${wh}" fill="#26383D"/><rect x="24" y="${wy + wh * 0.38}" width="248" height="${wh * 0.24}" fill="#123C8C"/><rect x="44" y="${wy + 4}" width="208" height="${wh - 8}" rx="3" fill="url(#pr)"/><g id="roll">${L.join('')}</g>
   <path d="M60 ${wy - 4}H112L70 ${wy + wh + 4}H18Z" fill="#fff" opacity=".2"/><path d="M24 ${wy + 3}H272" stroke="#0d1c20" stroke-opacity=".35" stroke-width="8"/></g>
  <rect x="24" y="${wy}" width="248" height="${wh}" rx="11" fill="none" stroke="#9D998B" stroke-width="2.5"/>
  <g transform="translate(305 ${wy + wh * 0.3})"><circle class="glow" r="11" fill="#5FD07A"/><circle r="4.500" fill="#2FA254"/></g>
  <g transform="translate(305 ${wy + wh * 0.74})"><circle cx="1.500" cy="2.500" r="14" fill="#8D897B"/><circle r="14" fill="#123C8C"/><path d="M0 -6V5M-5 0.500L0 5.500L5 0.500" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
  </g><rect x="${h < 150 ? 9 : 20}" y="${h - 33}" width="${h < 150 ? 322 : 300}" height="7" rx="3.500" fill="#182225"/><rect x="${h < 150 ? 14 : 26}" y="${h - 26}" width="${h < 150 ? 312 : 288}" height="9" fill="url(#pm)"/></svg>`
}
/** Fills every still object on the counter. Runs again when the page switches between phone and computer. */
export function drawObjects(root: HTMLElement, mob: boolean, t: Copy) {
  const $ = (s: string) => root.querySelector<HTMLElement>(s)!,
    $$ = (s: string) => [...root.querySelectorAll<HTMLElement>(s)]
  const put = (id: string, h: string) => {
    $(id).innerHTML = h
  }
  put('#printer', printerArt(mob ? 106 : 156, true))
  put('#lip', printerArt(mob ? 106 : 156))
  /* woven mat */
  let rg = ''
  for (let i = 0; i < 15; i++) rg += `<circle r="${20 + i * 20}" fill="none" stroke="${i % 2 ? '#D3A964' : '#B98A45'}" stroke-width="20.5"/>`
  let sp = ''
  for (let i = 0; i < 72; i++) {
    const a = (i * 5 * Math.PI) / 180
    sp += `<path d="M${f1(Math.cos(a) * 40)} ${f1(Math.sin(a) * 40)}L${f1(Math.cos(a + 0.16) * 308)} ${f1(Math.sin(a + 0.16) * 308)}"/>`
  }
  put(
    '#matt',
    svg(
      640,
      640,
      `<circle cx="9" cy="14" r="308" fill="#06201c" opacity=".45" filter="url(#bl)"/><circle r="310" fill="#9A6F33"/>${rg}<g stroke="#7E5724" stroke-width="3" opacity=".55">${sp}</g><circle r="309" fill="none" stroke="#E2BE7E" stroke-width="5"/>`,
    ),
  )
  /* folded tea towel */
  put(
    '#towel',
    svg(
      330,
      210,
      `<g transform="rotate(-7)"><path d="M-150 -78Q0 -88 150 -80Q156 0 148 84Q0 78 -152 86Q-158 0 -150 -78Z" fill="#06201c" opacity=".45" transform="translate(9 14)" filter="url(#bl)"/><path d="M-150 -78Q0 -88 150 -80Q156 0 148 84Q0 78 -152 86Q-158 0 -150 -78Z" fill="#F4F4EE"/><g stroke="#123C8C" fill="none"><path d="M-126 -80Q-132 0 -128 85M-112 -81Q-118 0 -114 84" stroke-width="6"/><path d="M126 -82Q131 0 125 82M112 -82Q117 0 111 81" stroke-width="6"/></g><path d="M-151 -6Q0 -16 152 -8" stroke="#C9C8BC" stroke-width="7" fill="none"/><path d="M-151 -10Q0 -20 152 -12" stroke="#fff" stroke-width="3" fill="none"/><path d="M-60 -82Q-50 -40 -64 -14M40 -4Q52 40 38 79" stroke="#DCDBD0" stroke-width="6" fill="none"/></g>`,
    ),
  )
  /* scanner over a boxed product */
  let bars = '',
    x = -92
  const r = rng(33)
  while (x < 92) {
    const w = 2 + Math.floor(r() * 4) * 2
    bars += `<rect x="${x}" y="-46" width="${w}" height="92"/>`
    x += w + 2 + Math.floor(r() * 3) * 2
  }
  put(
    '#scanArt',
    svg(
      480,
      520,
      `<g transform="translate(0 130)"><rect x="-150" y="-95" width="312" height="212" rx="6" fill="#06201c" opacity=".45" filter="url(#bl)"/><rect x="-160" y="-110" width="312" height="212" rx="4" fill="#C99A63"/><path d="M-160 -6H152" stroke="#AE7E48" stroke-width="5"/><rect x="-22" y="-110" width="44" height="212" fill="#DDB684"/><rect x="-116" y="-66" width="232" height="132" fill="#FBFBF7"/><g fill="#14211F">${bars}</g></g><g id="beam"><path d="M-22 -150L-118 128H118L22 -150Z" fill="#C4271B" opacity=".13"/><path d="M-118 128H118" stroke="#C4271B" stroke-width="5"/></g>
   <g transform="translate(0 -170)"><path d="M-50 -76H50L42 18H-42Z" fill="#06201c" opacity=".5" transform="translate(12 18)" filter="url(#bl)"/><path d="M-26 -60L-30 -200H30L26 -60Z" fill="#2B3335"/><path d="M-22 -60L-25 -200H-13V-60Z" fill="#4C5A5E"/><path d="M-62 -70Q-62 -90 -40 -90H40Q62 -90 62 -70L50 26Q48 36 38 36H-38Q-48 36 -50 26Z" fill="#384246"/><path d="M-54 -68Q-54 -82 -38 -82H36" stroke="#74858A" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-40" y="22" width="80" height="13" rx="4" fill="#8C1B12"/><rect x="-13" y="-62" width="26" height="36" rx="8" fill="#F5D130"/></g>`,
    ),
  )
  /* wok */
  put(
    '#wok',
    svg(
      500,
      448,
      `<g transform="rotate(-42)"><rect x="200" y="-20" width="176" height="44" rx="20" fill="#0a1716" opacity=".4" transform="translate(4 18)" filter="url(#bl)"/><rect x="190" y="-22" width="190" height="42" rx="20" fill="#8A5A30"/><rect x="200" y="-16" width="170" height="9" rx="4" fill="#B9824E"/><rect x="176" y="-16" width="44" height="30" fill="#4A5558"/></g>${shade(206, 14, 20, 0.5)}<circle r="210" fill="#20282A"/><circle r="206" fill="none" stroke="#66757A" stroke-width="5"/><circle r="188" fill="#2F3A3D"/><circle cx="10" cy="14" r="168" fill="#3A474B"/><path d="M-160 -60A172 172 0 0 1 -60 -160" stroke="#7E9095" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    ),
  )
  put(
    '#wokIn',
    svg(
      300,
      300,
      `<circle cx="4" cy="6" r="134" fill="#141b1d" opacity=".5"/><circle r="126" fill="#8A4E17"/>${noodles(96, 138, 42, 7.5)}${toppings(118, 9, 11)}`,
    ),
  )
  /* service bell */
  $('#bell').innerHTML = svg(
    150,
    150,
    `<circle class="ring" r="60" fill="none" stroke="#123C8C" stroke-width="5"/>${shade(56, 8, 13, 0.5)}<circle r="58" fill="#242D2F"/><circle r="48" fill="#D9DFE1"/><path d="M0 48A48 48 0 0 0 48 0A54 54 0 0 1 0 48Z" fill="#8C999D"/><path d="M42 -22A48 48 0 0 1 -20 43A56 56 0 0 0 42 -22Z" fill="#AEB9BC"/><path d="M-36 -12A38 38 0 0 1 -12 -36" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="2" cy="3" r="13" fill="#5B686C"/><circle r="11" fill="#F2F5F6"/>`,
  )
  put('#d1', ART.cafe())
  put('#d2', ART.patate())
  put('#nailPile', ART.nails(80))
  put(
    '#stampTool',
    svg(
      190,
      130,
      `<g class="cast" style="transition:none"><rect x="-82" y="-42" width="164" height="84" rx="9" fill="#14211F" opacity=".42" filter="url(#bs)"/></g><rect x="-82" y="-44" width="164" height="86" rx="8" fill="#9B6132"/><path d="M-76 -38H76" stroke="#CF9560" stroke-width="5" stroke-linecap="round"/><path d="M-70 -14Q0 -24 72 -12M-72 18Q-10 8 70 20" stroke="#80491F" stroke-width="3" fill="none"/><circle cx="5" cy="8" r="35" fill="#2b1609" opacity=".45"/><circle r="34" fill="#22343B"/><circle r="27" cx="-2" cy="-2" fill="#35505A"/><path d="M-19 -10A22 22 0 0 1 -8 -20" stroke="#9DB3BA" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    ),
  )
  put(
    '#ink',
    svg(
      220,
      150,
      `<rect x="-96" y="-60" width="204" height="134" rx="12" fill="#14211F" opacity=".4" filter="url(#bs)"/><rect x="-104" y="-70" width="204" height="134" rx="12" fill="#8F9CA0"/><path d="M-96 -63H92" stroke="#DCE2E4" stroke-width="4" stroke-linecap="round"/><rect x="-92" y="-58" width="180" height="110" rx="5" fill="#0E2A66"/><rect x="-88" y="-52" width="174" height="102" rx="4" fill="#123C8C"/>`,
    ),
  )
  put('#clipS', clipArt)
  put('#clipA', clipArt)
  put('#drawer', drawerArt())
  /* payment objects */
  const nt = (r: number, x: number, y: number) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-68" y="-33" width="140" height="72" fill="#14211f" opacity=".35" filter="url(#bs)"/><rect x="-72" y="-38" width="140" height="72" rx="2" fill="#B8BFCF" stroke="#5A6788" stroke-width="2"/><rect x="-65" y="-31" width="126" height="58" fill="none" stroke="#5A6788" stroke-width="1.6"/><circle r="19" cx="-2" cy="-2" fill="none" stroke="#5A6788" stroke-width="6" opacity=".55"/><text x="-58" y="-11" font-family="Barlow Condensed" font-weight="700" font-size="20" fill="#1c2a2a">500</text><text x="28" y="22" font-family="Barlow Condensed" font-weight="700" font-size="20" fill="#1c2a2a">500</text></g>`
  const M: Record<string, string> = {
    cash:
      nt(-16, 0, -14) +
      nt(7, 4, 16) +
      `<circle cx="62" cy="48" r="16" fill="#D5DADB" stroke="#8D989C" stroke-width="2"/><circle cx="62" cy="48" r="11" fill="none" stroke="#8D989C"/>`,
    card: `<g transform="rotate(6)"><rect x="-44" y="-62" width="98" height="140" rx="10" fill="#14211f" opacity=".4" filter="url(#bs)"/><g transform="translate(0 -62)"><rect x="-36" y="-22" width="72" height="44" rx="5" fill="#123C8C"/><rect x="-36" y="-12" width="72" height="9" fill="#0B2558"/></g><rect x="-50" y="-72" width="100" height="144" rx="11" fill="#2B3335"/><path d="M-42 -66H42" stroke="#66757A" stroke-width="3"/><rect x="-38" y="-58" width="76" height="40" rx="4" fill="#CFE0D8"/><text text-anchor="middle" y="-31" font-family="Barlow Condensed" font-weight="600" font-size="21" fill="#14211F">${t.bill.yourBank}</text>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${-36 + (i % 3) * 26}" y="${-8 + Math.floor(i / 3) * 19}" width="20" height="13" rx="3" fill="#DCE2E4"/>`).join('')}<rect x="-36" y="50" width="20" height="12" rx="3" fill="#C4271B"/><rect x="-10" y="50" width="20" height="12" rx="3" fill="#F5D130"/><rect x="16" y="50" width="20" height="12" rx="3" fill="#3E8A55"/></g>`,
    juice: `<g transform="rotate(-7)"><rect x="-38" y="-62" width="84" height="146" rx="14" fill="#14211f" opacity=".4" filter="url(#bs)"/><rect x="-43" y="-74" width="86" height="148" rx="14" fill="#15191B"/><rect x="-36" y="-64" width="72" height="128" rx="7" fill="#F3F5F4"/><text text-anchor="middle" y="-30" font-family="Barlow Condensed" font-weight="700" font-size="25" fill="#14211F">Juice</text><path d="M-26 -18H26" stroke="#CBD3D0" stroke-width="2"/><text text-anchor="middle" y="8" font-family="Barlow Condensed" font-weight="600" font-size="23" fill="#14211F" class="jt">Rs 670</text><circle cy="38" r="15" fill="#123C8C"/><path d="M-7 38L-2 43.500L8 32" stroke="#fff" stroke-width="4" fill="none"/></g>`,
  }
  $$('.method').forEach((e) => (e.querySelector('.art')!.innerHTML = svg(190, 170, M[e.dataset.m!])))
  $('#week').innerHTML = [0.55, 0.48, 0.62, 0.7, 0.9]
    .map(
      (h, i) =>
        `<div class="${i === 4 ? 'now' : ''}"><i ${i === 4 ? 'id="nowBar"' : ''} style="height:calc(var(--u)*${mob ? 66 : 158}*${h})"></i>${t.books.days[i]}</div>`,
    )
    .join('')
  $('#keypad').innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '00']
    .map((k) => `<button type="button" data-key="${k}">${k || t.weigh.clear}</button>`)
    .join('')
}
/* surfaces */
export function textures() {
  const url = (w: number, h: number, b: string) =>
      `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${b}</svg>`)}")`,
    root = document.documentElement.style
  let r = rng(2),
    g = ''
  for (let p = 0; p < 3; p++) {
    const x0 = p * 190
    g += `<rect x="${x0}" width="190" height="900" fill="${['#1F5A4E', '#225F52', '#1C5549'][p]}"/>`
    for (let i = 0; i < 13; i++) {
      const x = x0 + 8 + r() * 172,
        w = r() * 7 - 3.5
      g += `<path d="M${f1(x)} 0C${f1(x + w)} 225 ${f1(x - w)} 675 ${f1(x)} 900" stroke="${i % 2 ? '#123f36' : '#33776a'}" stroke-opacity=".38" stroke-width="${f1(0.7 + r() * 1.5)}" fill="none"/>`
    }
    g += `<rect x="${x0}" width="3.500" height="900" fill="#0E3129"/><rect x="${x0 + 3.5}" width="1.5" height="900" fill="#37796B"/>`
  }
  root.setProperty('--tx-plank', url(570, 900, g))
  g = ''
  r = rng(77)
  const cols = ['#8E9A98', '#5F7A74', '#B7A58E', '#F8F7F2', '#A9AFAE', '#3F5557', '#C9B9A6']
  for (let i = 0; i < 230; i++) {
    const x = r() * 420,
      y = r() * 420,
      s = 1.6 + r() * r() * 7.5,
      n = 5,
      a0 = r() * 6
    let p = ''
    for (let k = 0; k < n; k++) {
      const a = a0 + (k / n) * 6.28,
        q = s * (0.6 + r() * 0.6)
      p += `${f1(x + Math.cos(a) * q)},${f1(y + Math.sin(a) * q)} `
    }
    const c = cols[i % 7]
    g += [0, 420, -420]
      .map((dx) =>
        [0, 420, -420]
          .map((dy) =>
            x + dx > -14 && x + dx < 434 && y + dy > -14 && y + dy < 434
              ? `<polygon points="${p}" fill="${c}" opacity=".42" transform="translate(${dx} ${dy})"/>`
              : '',
          )
          .join(''),
      )
      .join('')
  }
  root.setProperty('--tx-stone', url(420, 420, g))
  g = ''
  r = rng(9)
  for (let p = 0; p < 3; p++) {
    const y0 = p * 175
    g += `<rect y="${y0}" width="1200" height="175" fill="${['#C99C64', '#C4965D', '#CDA16A'][p]}"/>`
    for (let i = 0; i < 14; i++) {
      const y = y0 + 12 + r() * 152,
        w = r() * 16 - 8
      g += `<path d="M0 ${f1(y)}C300 ${f1(y + w)} 900 ${f1(y - w)} 1200 ${f1(y)}" stroke="#8F622E" stroke-opacity=".3" stroke-width="${f1(0.8 + r() * 2)}" fill="none"/>`
    }
    const kx = 200 + p * 330
    g += `<ellipse cx="${kx}" cy="${y0 + 86}" rx="26" ry="9" fill="#96652F" opacity=".5"/><ellipse cx="${kx}" cy="${y0 + 86}" rx="40" ry="15" fill="none" stroke="#96652F" stroke-opacity=".35" stroke-width="2"/><rect y="${y0 + 167}" width="1200" height="8" fill="#5E3E1B"/><rect y="${y0}" width="1200" height="3" fill="#E3BF8B"/>`
  }
  root.setProperty('--tx-ply', url(1200, 525, g))
  g = ''
  r = rng(31)
  for (let i = 0; i < 260; i++)
    g += `<rect x="${f1(r() * 300)}" y="${f1(r() * 300)}" width="${f1(1 + r() * 9)}" height="1" fill="${i % 2 ? '#35505A' : '#17262C'}" opacity=".55"/>`
  root.setProperty('--tx-desk', url(300, 300, g))
}
