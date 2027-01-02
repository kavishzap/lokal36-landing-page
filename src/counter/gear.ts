import type { Copy } from '../content'
import { svg } from './art'
import { state } from './data'
import { play } from './sound'

/** The shape d with its shadow. */
const sh = (d: string, o = '') =>
  `<g ${o}><g transform="translate(5 9)" opacity=".38" filter="url(#bs)">${d.replace(/fill="[^"]*"/g, 'fill="#14211F"')}</g>${d}</g>`

type GearId = keyof Copy['gear']['items'] & string
/** Drawings of what we offer. Their words are in content.ts. */
const ART: Record<GearId, string> = {
  screens: svg(
    240,
    200,
    sh('<rect x="-100" y="-72" width="160" height="116" rx="10" fill="#171D1F"/>', 'transform="rotate(-5)"') +
      `<g transform="rotate(-5)"><rect x="-91" y="-63" width="142" height="98" rx="3" fill="#F3F5F4"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${-85 + (i % 3) * 29}" y="${-56 + Math.floor(i / 3) * 43}" width="25" height="38" rx="3" fill="${['#F5D130', '#CBD7D3', '#CBD7D3', '#CBD7D3', '#F39AB0', '#CBD7D3'][i]}"/>`).join('')}<path d="M8 -50H44M8 -38H44M8 -26H30" stroke="#7E8C93" stroke-width="4"/><rect x="6" y="10" width="40" height="18" rx="3" fill="#123C8C"/></g>` +
      sh('<rect x="48" y="-14" width="54" height="96" rx="9" fill="#171D1F"/>', 'transform="rotate(7 75 34)"') +
      '<g transform="rotate(7 75 34)"><rect x="53" y="-7" width="44" height="82" rx="3" fill="#F3F5F4"/><path d="M59 4H91M59 15H84M59 26H91" stroke="#7E8C93" stroke-width="4"/><rect x="59" y="54" width="32" height="14" rx="3" fill="#123C8C"/></g>',
  ),
  printers: svg(
    240,
    200,
    sh('<rect x="-46" y="-6" width="92" height="92" fill="#FBFBF7"/>') +
      '<path d="M-34 26H8M-34 40H-4M-34 54H12M20 26H34M20 40H34M20 54H34" stroke="#123C8C" stroke-width="5"/><path d="M-34 70H34" stroke="#14211F" stroke-width="7"/>' +
      sh('<rect x="-78" y="-84" width="156" height="98" rx="14" fill="#F4F3EE"/>') +
      '<rect x="-66" y="-74" width="132" height="52" rx="8" fill="#DCE2E4"/><rect x="-56" y="-66" width="112" height="36" rx="18" fill="#FBFBF7"/><path d="M-56 -48H56" stroke="#C8CED0" stroke-width="2"/><rect x="-54" y="0" width="108" height="8" rx="4" fill="#14211F"/><circle cx="60" cy="-8" r="6" fill="#123C8C"/>',
  ),
  scanners: svg(
    240,
    200,
    `<path d="M-62 -52L-112 -84V46L-62 2Z" fill="#C4271B" opacity=".16"/>` +
      sh(
        '<path d="M-64 -58Q-64 -70 -50 -70H18Q52 -70 52 -34Q52 -14 40 -2L76 66Q82 80 68 86L48 94Q36 98 30 86L-4 14H-50Q-64 14 -64 0Z" fill="#2A3438"/>',
      ) +
      '<rect x="-64" y="-56" width="12" height="56" rx="4" fill="#C4271B"/><path d="M-40 -58H14Q38 -58 40 -36" stroke="#5E6E74" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-8" y="-34" width="26" height="26" rx="6" fill="#F5D130"/><path d="M34 20L58 68M24 26L46 74" stroke="#4A5A60" stroke-width="5" stroke-linecap="round"/>',
  ),
  drawers: svg(
    240,
    200,
    sh('<rect x="-88" y="-20" width="176" height="98" rx="5" fill="#3A474C"/>') +
      `<rect x="-80" y="-8" width="160" height="78" rx="3" fill="#1B2629"/>${['#8FB59C', '#D9A9A0', '#8FA6CF', '#D8C58A'].map((c, i) => `<rect x="${-76 + i * 39}" y="-4" width="35" height="38" rx="2" fill="#2A383C"/><rect x="${-72 + i * 39}" y="-2" width="27" height="32" fill="${c}"/><circle cx="${-58.5 + i * 39}" cy="14" r="7" fill="#fff" opacity=".55"/><rect x="${-76 + i * 39}" y="38" width="35" height="28" rx="2" fill="#2A383C"/><circle cx="${-66 + i * 39}" cy="52" r="8" fill="${i % 2 ? '#C98B3C' : '#D5DBDD'}"/><circle cx="${-54 + i * 39}" cy="54" r="8" fill="${i % 2 ? '#DDA455' : '#EEF2F3'}"/>`).join('')}` +
      sh('<rect x="-96" y="-84" width="192" height="72" rx="8" fill="#14211F"/>') +
      '<path d="M-88 -77H88" stroke="#4A5D63" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-28" r="7" fill="#C8CED0"/><path d="M0 -32V-24" stroke="#14211F" stroke-width="3"/>',
  ),
  other: svg(
    240,
    200,
    '<path d="M-96 50C-60 96 -30 20 2 52S54 96 92 54" stroke="#14211F" stroke-width="8" fill="none" opacity=".25" transform="translate(4 7)"/><path d="M-96 50C-60 96 -30 20 2 52S54 96 92 54" stroke="#123C8C" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      sh('<rect x="-84" y="-66" width="104" height="74" rx="10" fill="#F4F3EE"/>') +
      `<path d="M-70 -52H6" stroke="#DCE2E4" stroke-width="8"/>${[0, 1, 2, 3].map((i) => `<rect x="${-72 + i * 21}" y="-26" width="16" height="18" rx="2" fill="#14211F"/><circle cx="${-64 + i * 21}" cy="-36" r="3.500" fill="#2A7061"/>`).join('')}` +
      sh('<circle cx="62" cy="-26" r="35" fill="#FBFBF7"/>') +
      '<circle cx="62" cy="-26" r="24" fill="none" stroke="#DCE2E4" stroke-width="3"/><circle cx="62" cy="-26" r="12" fill="#1F5A4E"/>' +
      sh('<rect x="82" y="40" width="26" height="22" rx="4" fill="#2A383C"/>') +
      '<path d="M108 46H117M108 56H117" stroke="#C8CED0" stroke-width="5"/>',
  ),
}
const IDS = Object.keys(ART) as GearId[]

/** The chosen equipment, for the message. */
export const chosenGear = (t: Copy) =>
  IDS.filter((id) => state.gear.has(id))
    .map((id) => t.gear.items[id].name)
    .join(', ')

/** The hardware bench: tap what you need and it goes in the message. */
export function mountGear(root: HTMLElement, t: Copy) {
  const box = root.querySelector<HTMLElement>('#gears')!
  const ask = root.querySelector<HTMLElement>('#gearGo')!
  box.innerHTML = IDS.map(
    (id) =>
      `<button class="gear" type="button" data-gear="${id}"><span class="pic art">${ART[id]}</span><strong>${t.gear.items[id].name}</strong><span class="say">${t.gear.items[id].text}</span><span class="put"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13L9.500 19.500L21 5" fill="none" stroke="#123C8C" stroke-width="4"/></svg></i><span></span></span></button>`,
  ).join('')
  function show() {
    box.querySelectorAll<HTMLElement>('.gear').forEach((b) => {
      const on = state.gear.has(b.dataset.gear!)
      b.setAttribute('aria-pressed', String(on))
      b.querySelector('.put > span')!.textContent = on ? t.gear.chosen : t.gear.choose
    })
    ask.textContent = t.gear.ask(state.gear.size)
  }
  box.onclick = (e) => {
    const id = (e.target as Element).closest<HTMLElement>('.gear')?.dataset.gear
    if (!id) return
    const taken = !state.gear.delete(id)
    if (taken) state.gear.add(id)
    show()
    play(taken ? 'take' : 'put')
  }
  show()
}
