import {
  BatteryFull, Beef, CakeSlice, Carrot, Coffee, Cookie, CupSoda, Drumstick, Egg, Fish, Hammer, IceCreamCone,
  Lightbulb, Milk, Paintbrush, Plug, Salad, Shrimp, Soup, Umbrella, Wheat, Apple, Package, type LucideIcon,
} from 'lucide-react'
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type Trade = 'restaurant' | 'shop' | 'cold' | 'market'
export const TRADES: Trade[] = ['restaurant', 'shop', 'cold', 'market']

export type Item = {
  id: string
  en: string
  fr: string
  price: number
  icon: LucideIcon
  /** Sold by weight: price is per kg and each tap adds 500 g. */
  kg?: boolean
  /** Recipe in grams, for the storeroom scene. */
  uses?: Record<string, number>
}

/** Sample products for the live till. */
export const ITEMS: Record<Trade, Item[]> = {
  restaurant: [
    { id: 'mine', en: 'Chicken fried noodles', fr: 'Mine frite poulet', price: 275, icon: Soup, uses: { noodles: 180, chicken: 120 } },
    { id: 'curry', en: 'Prawn curry', fr: 'Curry crevettes', price: 420, icon: Shrimp, uses: { prawns: 160, rice: 150 } },
    { id: 'palmiste', en: 'Palm heart salad', fr: 'Salade palmiste', price: 290, icon: Salad, uses: { palm: 120 } },
    { id: 'patate', en: 'Sweet potato cake', fr: 'Gâteau patate', price: 150, icon: CakeSlice, uses: { potato: 140 } },
    { id: 'passion', en: 'Passion fruit juice', fr: 'Jus passion', price: 120, icon: CupSoda, uses: { passion: 90 } },
    { id: 'cafe', en: 'Coffee', fr: 'Café', price: 90, icon: Coffee, uses: { coffee: 18 } },
  ],
  shop: [
    { id: 'bulb', en: 'LED bulb', fr: 'Ampoule LED', price: 95, icon: Lightbulb },
    { id: 'nails', en: 'Nails', fr: 'Clous', price: 180, icon: Hammer, kg: true },
    { id: 'brush', en: 'Paint brush', fr: 'Pinceau', price: 75, icon: Paintbrush },
    { id: 'battery', en: 'Batteries, 4 pack', fr: 'Piles, lot de 4', price: 140, icon: BatteryFull },
    { id: 'plug', en: 'Extension lead', fr: 'Rallonge', price: 350, icon: Plug },
    { id: 'umbrella', en: 'Umbrella', fr: 'Parapluie', price: 260, icon: Umbrella },
  ],
  cold: [
    { id: 'legs', en: 'Chicken legs', fr: 'Cuisses de poulet', price: 170, icon: Drumstick, kg: true },
    { id: 'mutton', en: 'Mutton', fr: 'Mouton', price: 480, icon: Beef, kg: true },
    { id: 'prawns', en: 'Frozen prawns', fr: 'Crevettes surgelées', price: 520, icon: Shrimp, kg: true },
    { id: 'fish', en: 'Fish fillet', fr: 'Filet de poisson', price: 340, icon: Fish, kg: true },
    { id: 'burger', en: 'Burgers, 8 pack', fr: 'Steaks, lot de 8', price: 225, icon: Package },
    { id: 'ice', en: 'Ice cream tub', fr: 'Bac de glace', price: 210, icon: IceCreamCone },
  ],
  market: [
    { id: 'rice', en: 'Rice, 5 kg bag', fr: 'Riz, sac de 5 kg', price: 285, icon: Wheat },
    { id: 'carrot', en: 'Carrots', fr: 'Carottes', price: 80, icon: Carrot, kg: true },
    { id: 'milk', en: 'Milk, 1 litre', fr: 'Lait, 1 litre', price: 65, icon: Milk },
    { id: 'eggs', en: 'Eggs, 30 tray', fr: 'Œufs, plateau de 30', price: 240, icon: Egg },
    { id: 'biscuit', en: 'Biscuits', fr: 'Biscuits', price: 45, icon: Cookie },
    { id: 'apple', en: 'Apples', fr: 'Pommes', price: 120, icon: Apple, kg: true },
  ],
}

export type Line = { item: Item; qty: number }
export const lineTotal = ({ item, qty }: Line) => item.price * qty * (item.kg ? 0.5 : 1)
export const lineQty = ({ item, qty }: Line) => (item.kg ? `${qty * 0.5} kg` : `${qty} ×`)
const sum = (lines: Line[]) => lines.reduce((total, line) => total + lineTotal(line), 0)

type OrderState = {
  trade: Trade
  setTrade: (trade: Trade) => void
  /** Plan the visitor chose in the price list. */
  plan: string
  setPlan: (plan: string) => void
  lines: Line[]
  paid: boolean
  total: number
  add: (id: string) => void
  pay: () => void
  reset: () => void
}

const Context = createContext<OrderState | null>(null)
const MAX = 9

export function OrderProvider({ children }: { children: ReactNode }) {
  const [trade, setTrade] = useState<Trade>('restaurant')
  const [lines, setLines] = useState<Line[]>([])
  const [paid, setPaid] = useState(false)
  const [plan, setPlan] = useState('')

  const value = useMemo<OrderState>(
    () => ({
      trade,
      plan,
      setPlan,
      lines,
      paid,
      total: sum(lines),
      setTrade: (next) => {
        setTrade(next)
        setLines([])
        setPaid(false)
      },
      add: (id) => {
        const item = ITEMS[trade].find((row) => row.id === id)
        if (!item) return
        setLines((current) =>
          current.some((line) => line.item.id === id)
            ? current.map((line) => (line.item.id === id ? { ...line, qty: Math.min(line.qty + 1, MAX) } : line))
            : [...current, { item, qty: 1 }],
        )
      },
      pay: () => setPaid(true),
      reset: () => {
        setLines([])
        setPaid(false)
      },
    }),
    [trade, plan, lines, paid],
  )
  return <Context value={value}>{children}</Context>
}

export function useOrder() {
  const order = useContext(Context)
  if (!order) throw new Error('useOrder needs OrderProvider')
  return order
}

/** The visitor's order, or a sample one if the till is empty. */
export function useTicket() {
  const { lines, trade } = useOrder()
  const shown = lines.length ? lines : [{ item: ITEMS[trade][0], qty: 2 }, { item: ITEMS[trade][4], qty: 1 }]
  return { trade, lines: shown, total: sum(shown), number: trade === 'restaurant' ? 'ORD-1042' : 'INV-2042' }
}

export const rs = (value: number) => `Rs ${Math.round(value).toLocaleString('en-US')}`
