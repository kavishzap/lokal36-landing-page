import { PLANS } from '../plans'
import type { Copy } from '../content'
import { noodles, palm3, passion, patate, prawnPair, rs, tin } from './art'

export type Trade = 'restaurant' | 'shop'
export type ItemId = keyof Copy['items']
export type BoxId = keyof Copy['stock']['boxes']
export type Method = keyof Copy['methods']
/** d and m: centre x, centre y and size on the computer and phone drawings. kg: sold by weight. nom: computers only. */
type Item = { id: ItemId; price: number; d: number[]; m: number[]; kg?: boolean; nom?: boolean }

/** Sample products and prices. Names are in content.ts, drawings in art.ts. */
export const ITEMS: Record<Trade, Item[]> = {
  restaurant: [
    { id: 'mine', price: 275, d: [1188, 262, 270], m: [70, 254, 106] },
    { id: 'passion', price: 120, d: [1000, 460, 124], m: [70, 402, 88] },
    { id: 'curry', price: 420, d: [1204, 612, 212], m: [70, 546, 106] },
    { id: 'palmiste', price: 290, d: [470, 644, 196], m: [70, 802, 104], nom: true },
    { id: 'patate', price: 150, d: [190, 652, 180], m: [196, 802, 104], nom: true },
    { id: 'cafe', price: 90, d: [990, 648, 130], m: [322, 802, 92], nom: true },
  ],
  shop: [
    { id: 'bulb', price: 95, d: [1172, 250, 224], m: [70, 262, 106] },
    { id: 'plug', price: 350, d: [1180, 585, 246], m: [70, 398, 104] },
    { id: 'nails', price: 180, kg: true, d: [470, 640, 204], m: [70, 558, 104] },
    { id: 'brush', price: 75, d: [190, 640, 204], m: [120, 802, 110], nom: true },
    { id: 'battery', price: 140, d: [985, 590, 160], m: [270, 802, 100], nom: true },
  ],
}

/** The storeroom boxes: which dish uses each one, and what one portion looks like. */
export const BOXES: [BoxId, () => string][] = [
  ['mine', () => noodles(13, 25, 1, 4.2)],
  ['curry', () => prawnPair],
  ['palmiste', () => palm3],
  ['patate', () => patate],
  ['passion', () => passion],
  ['cafe', () => tin],
]

/** Most portions of one dish on the sample order. */
export const MAX = 6
/** Sample figures before this order is added. */
export const BASE = { today: 18420, weekSales: 96400, weekProfit: 36700 }

/** What the visitor has done so far. It lives outside the page, so it survives a change of language. */
export const state = {
  trade: 'restaurant' as Trade,
  qty: { restaurant: { mine: 2, passion: 1 }, shop: { bulb: 2, plug: 1, nails: 1 } } as Record<Trade, Partial<Record<ItemId, number>>>,
  grams: 500,
  typing: false,
  method: 'cash' as Method,
  last: 'mine' as ItemId,
  split: false,
  ready: false,
  late: false,
  /** Portions taken from a storeroom box without a sale. -1 for mine: the missing one was put back. */
  taken: {} as Partial<Record<BoxId, number>>,
  /** How far the food has flown out of the box, 0 to 1: with the scroll, and after another box is opened. */
  counted: 0,
  run: 1,
  box: 'mine' as BoxId,
  /** Index in PLANS. */
  plan: 1,
  /** How many people will use it, and whether the visitor set that. */
  people: 4,
  asked: false,
  /** Hardware the visitor wants to ask about. */
  gear: new Set<string>(),
  /** The line that was just added, so only that one prints. */
  fresh: null as ItemId | null,
  /** Where to return to after the page is rebuilt in the other language. */
  resume: null as { id: string; offset: number; form: string[] } | null,
}

export const isShop = () => state.trade === 'shop'

export type Line = { id: ItemId; name: string; kg?: boolean; n: number | string; sum: number }
export function orderLines(t: Copy): Line[] {
  const rows: Line[] = []
  for (const { id, price, kg } of ITEMS[state.trade]) {
    const n = state.qty[state.trade][id]
    if (!n) continue
    if (kg) rows.push({ id, name: t.items[id], kg, n: `${state.grams} g`, sum: Math.round((price * state.grams) / 1000) })
    else rows.push({ id, name: t.items[id], n, sum: price * n })
  }
  return rows
}
export const orderTotal = (t: Copy) => orderLines(t).reduce((sum, line) => sum + line.sum, 0)
/** Number of things on the order. Goods sold by weight count as one. */
export const orderCount = (t: Copy) => orderLines(t).reduce((sum, line) => sum + (typeof line.n === 'number' ? line.n : 1), 0)
export const planName = () => PLANS[state.plan].name
export const planPrice = () => rs(PLANS[state.plan].price)
