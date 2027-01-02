import type { Copy } from '../content'
import { rng, rs } from './art'
import { isShop, orderCount, orderLines, orderTotal, state } from './data'

/** The three copies of the ticket: white for the guest, yellow for the kitchen, pink for the accounts. */
export const COPIES = ['white', 'yellow', 'pink'] as const
export type CopyName = (typeof COPIES)[number]

const TICK = '<svg class="tk" viewBox="0 0 14 14"><path d="M1.5 7.5L5.5 12L12.5 2" fill="none" stroke="#123C8C" stroke-width="2.6"/></svg>'

const BARCODE = (() => {
  const random = rng(21)
  let bars = ''
  let x = 0
  while (x < 92) {
    const width = 1 + Math.floor(random() * 3)
    bars += `<rect x="${x}" width="${width}" height="33"/>`
    x += width + 1 + Math.floor(random() * 3)
  }
  return `<svg viewBox="0 0 92 33" preserveAspectRatio="none" fill="currentColor">${bars}</svg>`
})()

const number = (value: number) => value.toLocaleString('en-US')
const top = (units: number) => `style="top:calc(var(--du)*${units})"`

/** One printed copy. Rows are roomy for a short order and close up for a long one. */
export function sheet(copy: CopyName, t: Copy) {
  const shop = isShop()
  const lines = orderLines(t)
  const total = orderTotal(t)
  const count = lines.length
  const forKitchen = copy === 'yellow'
  const rowHeight = count < 4 ? 38 : count < 5 ? 34 : count < 6 ? 30 : 27
  const place = shop ? t.ticket.place.s : t.ticket.place.r

  let html = `<div class="holes"></div><div class="logo"></div><div class="no">${shop ? 'INV-2042' : 'ORD-1042'}<br>12:41</div><div class="tb">${place}</div><div class="rule"></div>`
  lines.forEach((line, i) => {
    const fresh = state.fresh === line.id ? 'fresh' : ''
    html += `<div class="ln${line.kg ? ' grams' : ''}" style="top:calc(var(--du)*${130 + i * rowHeight});height:calc(var(--du)*${rowHeight})">${copy === 'pink' ? TICK : ''}<i class="${fresh}">${line.n}</i><em class="${fresh}">${line.name}</em>${forKitchen ? '' : `<span class="${fresh}">${number(line.sum)}</span>`}</div>`
  })

  const end = 130 + count * rowHeight + (count > 5 ? 8 : 15)
  if (forKitchen) {
    html += `<div class="tt" ${top(end)}><b>${t.ticket.toMake(orderCount(t))}</b></div>`
  } else {
    const method = t.methods[state.method]
    const row = (at: number, label: string, value: number) => `<div class="pay" ${top(at)}><span>${label}</span><span>${number(value)}</span></div>`
    html += `<div class="tt" ${top(end)}><span>${t.ticket.total}</span><b>${rs(total)}</b></div>`
    if (state.split && !shop) {
      html +=
        row(end + 50, `${t.ticket.guest} 1, ${method}`, Math.ceil(total / 2)) + row(end + 69, `${t.ticket.guest} 2, ${method}`, Math.floor(total / 2))
    } else {
      html += row(end + 50, method, total)
      if (shop) html += row(end + 69, t.ticket.vat, Math.round((total * 15) / 115))
    }
  }

  const names = { white: shop ? t.ticket.copies.customer : t.ticket.copies.guest, yellow: t.ticket.copies.kitchen, pink: t.ticket.copies.accounts }
  if (count < 5) html += `<div class="sent">${shop ? t.ticket.sent.s : t.ticket.sent.r} 12:41</div>`
  html += `<div class="ft">${names[copy]}</div>`
  if (copy === 'white') html += `${count < 5 ? `<div class="code">${BARCODE}</div>` : ''}<div class="stamp">${t.ticket.paid}</div>`
  if (forKitchen) html += `<div class="ready">${t.ticket.ready}</div>`
  if (copy === 'pink') html += `<div class="filed">${t.ticket.filed}</div>`
  return html
}
