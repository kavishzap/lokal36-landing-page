import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lang'
import { rs } from '../order'

/** Words taken from the back office translations. */
const WORDS = [
  { name: 'English', words: ['Orders', 'Inventory', 'Customers'] },
  { name: 'Français', words: ['Commandes', 'Stock', 'Clients'] },
  { name: 'Kreol', words: ['Komann', 'Stok', 'Kliyan'] },
]

/** Rs 24,000 basic, with the default rates of the payroll module. */
const SLIP = { basic: 24000, csg: 360, nsf: 240 }

export function Local() {
  const { t } = useLang()
  return (
    <section className="local">
      <h2>{t.local.title}</h2>
      <Languages />
      <div className="pair">
        <Payslip />
        <Card />
      </div>
    </section>
  )
}

function Languages() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.4 })
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!seen || !auto || reduced) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2200)
    return () => clearInterval(timer)
  }, [seen, auto, reduced])

  return (
    <div className="languages" ref={ref}>
      <div>
        <h3>{t.local.langTitle}</h3>
        <p>{t.local.langText}</p>
        <div className="tabs">
          {WORDS.map((row, i) => (
            <button
              key={row.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setAuto(false)
                setIndex(i)
              }}
            >
              {row.name}
            </button>
          ))}
        </div>
      </div>
      <div className="flips">
        {WORDS[index].words.map((word, i) => (
          <div className="flip" key={i}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={word}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {word}
              </motion.span>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

function Payslip() {
  const { t } = useLang()
  const rows: [string, number][] = [
    [t.local.slip.basic, SLIP.basic],
    ['CSG', -SLIP.csg],
    ['NSF', -SLIP.nsf],
    ['PAYE', 0],
  ]
  return (
    <article>
      <motion.div
        className="payslip"
        initial="off"
        whileInView="on"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.14 }}
      >
        <p className="payslip-head">
          <b>{t.local.slip.title}</b>
          <span>{t.local.slip.example}</span>
        </p>
        {[...rows, [t.local.slip.net, SLIP.basic - SLIP.csg - SLIP.nsf] as [string, number]].map(([label, value], i) => (
          <motion.p
            key={i}
            className={i === rows.length ? 'net' : ''}
            variants={{ off: { opacity: 0, x: -24 }, on: { opacity: 1, x: 0 } }}
          >
            <span>{label}</span>
            <span>{value < 0 ? `− ${rs(-value)}` : rs(value)}</span>
          </motion.p>
        ))}
      </motion.div>
      <h3>{t.local.payTitle}</h3>
      <p>{t.local.payText}</p>
    </article>
  )
}

/** Decorative pattern only. It is not a readable QR code. */
const QR = Array.from({ length: 121 }, (_, i) => {
  const x = i % 11
  const y = Math.floor(i / 11)
  const corner = (a: number, b: number) => x >= a && x < a + 3 && y >= b && y < b + 3
  if (corner(0, 0) || corner(8, 0) || corner(0, 8)) return !((x === 1 || x === 9) && (y === 1 || y === 9))
  if ((x === 3 && (y < 4 || y > 6)) || (y === 3 && (x < 4 || x > 6)) || (x === 7 && y < 4) || (y === 7 && x < 4)) return false
  return (x * 7 + y * 5 + x * y * 3) % 5 < 2
})

function Card() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.6 })
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!seen) return
    const timer = window.setTimeout(() => setDone(true), 1700)
    return () => {
      clearTimeout(timer)
      setDone(false)
    }
  }, [seen])

  return (
    <article>
      <div className={`clock${done ? ' done' : ''}`} ref={ref}>
        <motion.div className="staff" animate={{ rotate: seen ? -4 : 6, y: seen ? 0 : 30 }} transition={{ type: 'spring', stiffness: 90, damping: 13 }}>
          <div>
            <b>Anaïs L.</b>
            <span>{t.local.card.role}</span>
          </div>
          <div className="qr" aria-hidden="true">
            {QR.map((on, i) => (
              <i key={i} className={on ? 'on' : ''} />
            ))}
            {seen && !done && (
              <motion.span className="laser" initial={{ top: '0%' }} animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 1.6 }} />
            )}
          </div>
        </motion.div>
        <p>{done ? t.local.card.done : t.local.card.scan}</p>
      </div>
      <h3>{t.local.cardTitle}</h3>
      <p>{t.local.cardText}</p>
    </article>
  )
}
