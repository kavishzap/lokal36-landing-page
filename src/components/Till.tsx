import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useLang } from '../lang'
import { ITEMS, lineQty, lineTotal, rs, useOrder } from '../order'
import { Drawer } from './Drawer'

/** Paper comes out in small jerks, like a thermal printer. */
const jerk = (steps: number) => (p: number) => Math.ceil(p * steps) / steps

export function Till() {
  const { t, lang } = useLang()
  const { trade, lines, total, paid, add, pay, reset } = useOrder()
  const items = ITEMS[trade]
  const shop = trade !== 'restaurant'
  const place = shop ? t.hero.counter : t.hero.table
  const reduced = useReducedMotion()
  const timers = useRef<number[]>([])

  const stopDemo = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  // The till takes an order by itself until the visitor touches it.
  useEffect(() => {
    const demo = [items[0].id, items[4].id, items[0].id]
    if (reduced) {
      demo.forEach(add)
      return reset
    }
    timers.current = demo.map((id, i) => window.setTimeout(() => add(id), 1200 + i * 1000))
    return () => {
      stopDemo()
      reset()
    }
    // Runs once per business type: the parent remounts the till when it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  const tap = (id: string) => {
    stopDemo()
    if (paid) reset()
    add(id)
  }

  const count = lines.reduce((sum, line) => sum + line.qty, 0)

  return (
    <div className="device">
      <div className="till">
       <div className="till-ui">
        <div className="till-head">
          <strong>{shop ? t.hero.tillShop : t.hero.till}</strong>
          <span>{place}</span>
        </div>
        <div className="keys">
          {items.map((item) => {
            const qty = lines.find((line) => line.item.id === item.id)?.qty
            return (
              <motion.button key={item.id} type="button" whileTap={{ scale: 0.94 }} onClick={() => tap(item.id)}>
                <item.icon aria-hidden="true" />
                <span>{item[lang]}</span>
                <small>
                  {rs(item.price)}
                  {item.kg && ` ${t.journey.perKg}`}
                </small>
                <AnimatePresence>
                  {qty ? (
                    <motion.b key={qty} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      {qty}
                    </motion.b>
                  ) : null}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </div>
        <div className="till-foot">
          <div>
            <small>{t.hero.total}</small>
            <strong aria-live="polite">{rs(total)}</strong>
          </div>
          <button
            type="button"
            className="pay"
            disabled={!count}
            onClick={() => {
              stopDemo()
              if (paid) reset()
              else pay()
            }}
          >
            {paid ? t.hero.again : t.hero.pay}
          </button>
        </div>
       </div>
      </div>

      <div className="printer">
        <div className="feed">
          <div className="paper">
            <p className="paper-head">
              LOKAL360
              <span>{place} · {shop ? 'INV-2042' : 'ORD-1042'}</span>
            </p>
            {!lines.length && <p className="paper-empty">{t.hero.empty}</p>}
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <motion.div
                  key={line.item.id}
                  className="grow"
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.45, ease: jerk(7) }}
                >
                  <p className="paper-line">
                    <span>
                      {lineQty(line)} {line.item[lang]}
                    </span>
                    <span>{lineTotal(line)}</span>
                  </p>
                </motion.div>
              ))}
              {paid && (
                <motion.div
                  key="paid"
                  className="grow"
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.9, ease: jerk(12) }}
                >
                  <p className="paper-line sum">
                    <span>{t.hero.total}</span>
                    <span>{rs(total)}</span>
                  </p>
                  <p className="paper-thanks">{t.hero.thanks}</p>
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {paid && (
                <motion.span
                  className="stamp"
                  initial={{ opacity: 0, scale: 2.2, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: -12 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.95, type: 'spring', stiffness: 420, damping: 22 }}
                >
                  {t.hero.paid}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="printer-body" aria-hidden="true">
          <i className={count && !paid ? 'busy' : ''} />
        </div>
      </div>
      <Drawer open={paid} />
      <p className="sample">{t.hero.sample}</p>
    </div>
  )
}
