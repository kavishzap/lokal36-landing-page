import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { useLang } from '../lang'
import { rs, useTicket } from '../order'
import { Books, FloorPlan, Kitchen, Payment, Receipt, Scan, Storeroom, Weigh } from './Scenes'

/** One room per station: each has its own colour. */
const ROOMS = ['#0b5a63', '#a82f18', '#0b1c4a', '#0b6241', '#0a3aa8']

/** Pinned section: scrolling carries the visitor's order through five stations. */
export function Journey() {
  const { t } = useLang()
  const { total, number, trade } = useTicket()
  const root = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 30 })
  const left = useTransform(smooth, [0.1, 0.9], ['0%', '100%'])
  // Leans inwards at both ends, so the label stays on small screens.
  const lean = useTransform(smooth, [0.1, 0.9], ['34%', '-34%'])

  const shop = trade !== 'restaurant'
  const steps = shop ? t.journey.shopSteps : t.journey.steps
  const scenes = shop
    ? [<Scan />, <Weigh />, <Payment methods={['card', 'cash']} />, <Receipt />, <Books />]
    : [<FloorPlan />, <Kitchen />, <Payment methods={['card', 'cash', 'juice']} split />, <Storeroom />, <Books />]
  const count = steps.length

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setStep(Math.min(count - 1, Math.max(0, Math.floor(value * count))))
  })

  const goTo = (index: number) => {
    const el = root.current
    if (!el) return
    const range = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (range * (index + 0.5)) / count })
  }

  return (
    <section className="journey" id="journey" ref={root}>
      <motion.div className="pin" initial={false} animate={{ backgroundColor: ROOMS[step] }} transition={{ duration: 0.5 }}>
        <h2>{shop ? t.journey.titleShop : t.journey.title}</h2>
        <div className="rail">
          <div className="track">
            <motion.div className="fill" style={{ width: left }} />
            <motion.div className="carrier" style={{ left }}>
              <motion.span style={{ x: lean }}>
                {number} · {rs(total)}
              </motion.span>
            </motion.div>
          </div>
          <ol>
            {steps.map((row, i) => (
              <li key={i} className={i <= step ? 'on' : ''}>
                <button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => goTo(i)}>
                  {row.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="scene">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${trade}${step}`}
              className="scene-text"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <h3>{steps[step].title}</h3>
              <p>{steps[step].text}</p>
            </motion.div>
          </AnimatePresence>
          <div className="stage">
            <AnimatePresence initial={false}>
              <motion.div
                key={`${shop}${step}`}
                className="stage-in"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-40%', opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {scenes[step]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
