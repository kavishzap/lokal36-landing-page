import type { Copy } from '../content'
import { EXTRA_USER, PLANS } from '../plans'
import { clamp } from './art'
import { state } from './data'
import { play } from './sound'

const MOST = 15
/** Skin, hair, clothes and headwear of the people on the cards. They repeat after the last one. */
const CREW = [
  ['#7A4B2E', '#1B1512', '#FBFBF7', 'chef'],
  ['#B9794E', '#2A1A12', '#1F5A4E', 'long'],
  ['#8F5A38', '#14110F', '#123C8C', 'short'],
  ['#D9A57C', '#4A2A18', '#C4271B', 'bun'],
  ['#64402A', '#120E0C', '#F5D130', 'cap'],
]

/** A staff card: white when the plan includes this person, pink with the price when not. */
function card(i: number, extra: boolean) {
  const [skin, hair, top, look] = CREW[i % CREW.length]
  const high = extra ? 62 : 72
  const heads: Record<string, string> = {
    chef: '<path d="M25 37V27Q17 25 20 18Q24 12 30 15Q37 8 44 15Q50 12 54 18Q57 25 49 27V37Z" fill="#fff" stroke="#C8CED0" stroke-width="1.5"/><path d="M25 32H49" stroke="#C8CED0" stroke-width="1.5"/>',
    long: `<path d="M23 44Q21 24 37 24Q53 24 51 44Q46 34 40 33Q30 35 23 44Z" fill="${hair}"/>`,
    short: `<path d="M24 40Q23 24 37 24Q51 24 50 40Q47 33 37 33Q27 33 24 40Z" fill="${hair}"/>`,
    bun: `<circle cx="37" cy="21" r="6.5" fill="${hair}"/><path d="M24 41Q23 25 37 25Q51 25 50 41Q45 32 37 32Q29 32 24 41Z" fill="${hair}"/>`,
    cap: '<path d="M24 36Q24 23 37 23Q50 23 50 36Z" fill="#123C8C"/><path d="M22 36H52" stroke="#0B2558" stroke-width="4" stroke-linecap="round"/>',
  }
  const apron =
    look === 'chef'
      ? '<path d="M30 74V88M44 74V88" stroke="#C8CED0" stroke-width="2"/>'
      : '<path d="M26 88V76Q37 82 48 76V88Z" fill="#fff" opacity=".3"/>'
  const photo = `<svg x="6" y="12" width="62" height="${high}" viewBox="6 ${extra ? 12 : 14} 62 ${high}">${look === 'long' ? `<path d="M22 40Q20 62 27 64H47Q54 62 52 40Z" fill="${hair}"/>` : ''}<path d="M12 90Q12 66 30 64H44Q62 66 62 90Z" fill="${top}"/><path d="M31 54H43V64Q37 71 31 64Z" fill="${skin}"/><ellipse cx="37" cy="43" rx="12.5" ry="15" fill="${skin}"/>${heads[look]}${apron}</svg>`
  const price = `<text x="37" y="92" text-anchor="middle" font-family="Barlow,sans-serif" font-weight="700" font-size="19" fill="#14211F">+${EXTRA_USER}</text>`
  return `<svg viewBox="0 0 74 98" aria-hidden="true"><rect x="3" y="6" width="74" height="98" rx="7" fill="#06201c" opacity=".4" filter="url(#bs)"/><rect width="74" height="98" rx="7" fill="${extra ? '#F39AB0' : '#FBFBF7'}"/><rect x="6" y="12" width="62" height="${high}" rx="4" fill="${extra ? '#FBD3DD' : '#D5E3DF'}"/>${photo}${extra ? price : ''}<rect x="27" y="-5" width="20" height="13" rx="3" fill="#8A9598"/><rect x="27" y="-5" width="20" height="5" rx="2.5" fill="#DCE2E4"/></svg>`
}

/** "How many people will use it?" under the plans. Returns a function that draws it again after the plan changes. */
export function mountPeople(root: HTMLElement, t: Copy) {
  const $ = <E extends HTMLElement = HTMLElement>(s: string) => root.querySelector<E>(s)!
  const box = $('#crew')
  const less = $<HTMLButtonElement>('#less')
  const more = $<HTMLButtonElement>('#more')
  function draw() {
    const plan = PLANS[state.plan]
    const shown = Math.max(state.people, plan.users)
    $('#crewN').textContent = String(state.people)
    less.disabled = state.people <= 1
    more.disabled = state.people >= MOST
    while (box.children.length > shown) box.lastElementChild!.remove()
    while (box.children.length < shown) box.append(document.createElement('li'))
    ;[...box.children].forEach((e, i) => {
      const place = e as HTMLElement
      const extra = i >= plan.users
      // draw a card only when it changes, so the others keep still
      const kind = i + (extra ? 'x' : '')
      if (place.dataset.kind !== kind) {
        place.dataset.kind = kind
        place.innerHTML = card(i, extra)
      }
      place.className = i < state.people ? 'card on' : 'card'
    })
    $('#crewSay').innerHTML = t.people.say(state.people, plan.name, plan.users, EXTRA_USER)
  }
  const change = (by: number) => () => {
    state.people = clamp(state.people + by, 1, MOST)
    state.asked = true
    draw()
    play(by > 0 ? 'clip' : 'put')
  }
  less.onclick = change(-1)
  more.onclick = change(1)
  draw()
  return draw
}
