import { animate, AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useLang } from '../lang'
import { ITEMS, lineQty, lineTotal, rs, useTicket } from '../order'
import { BankCard, CardTerminal, MoneyPhone } from './Money'
import { Drawer } from './Drawer'

function useCount(target: number, from = 0) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(from)
  useEffect(() => {
    if (reduced) return setValue(target)
    const run = animate(from, target, { duration: 1.1, delay: 0.5, ease: 'easeOut', onUpdate: setValue })
    return () => run.stop()
  }, [target, from, reduced])
  return value
}

/* Restaurant: floor plan */

type Seat = { x: number; y: number; n: number; seats: 2 | 4 | 6; busy?: boolean; ours?: boolean }
const SEATS: Seat[] = [
  { x: 78, y: 232, n: 1, seats: 4 },
  { x: 78, y: 366, n: 2, seats: 4, busy: true },
  { x: 214, y: 232, n: 3, seats: 2 },
  { x: 214, y: 366, n: 4, seats: 2, busy: true },
  { x: 354, y: 300, n: 5, seats: 6 },
  { x: 562, y: 130, n: 6, seats: 2 },
  { x: 562, y: 268, n: 7, seats: 4, ours: true },
  { x: 562, y: 396, n: 8, seats: 2 },
]

function TableTop({ x, y, n, seats, busy, ours }: Seat) {
  const round = seats === 2
  const w = seats === 6 ? 92 : 56
  const chairs: [number, number][] =
    seats === 2
      ? [[-42, 0], [42, 0]]
      : seats === 4
        ? [[-15, -42], [15, -42], [-15, 42], [15, 42]]
        : [[-32, -42], [0, -42], [32, -42], [-32, 42], [0, 42], [32, 42]]
  return (
    <motion.g
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 + n * 0.05, type: 'spring', stiffness: 220, damping: 16 }}
    >
      {ours && (
        <circle cx={x} cy={y} r="62" fill="none" stroke="#ffb820" strokeWidth="5" className="pulse" />
      )}
      {chairs.map(([cx, cy], i) => (
        <rect key={i} x={x + cx - 11} y={y + cy - 11} width="22" height="22" rx="7" fill={ours ? '#0a3aa8' : '#6d4a2c'} stroke="#0003" />
      ))}
      <g filter="url(#lift)">
        {round ? (
          <circle cx={x} cy={y} r="29" fill="#fffaf0" />
        ) : (
          <rect x={x - w / 2} y={y - 28} width={w} height="56" rx="8" fill={ours ? '#ffb820' : '#fffaf0'} />
        )}
      </g>
      {(busy || ours) && !round && (
        <g fill="#fff" stroke="#c9b48f">
          <circle cx={x - 14} cy={y - 15} r="8" />
          <circle cx={x + 14} cy={y + 15} r="8" />
        </g>
      )}
      <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill="#3b2412">
        {n}
      </text>
    </motion.g>
  )
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="13" fill="#8a4f2a" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M0 0C8-10 22-11 33-3 21 0 9 4 0 0Z" fill={i % 2 ? '#2f8f5b' : '#1f7346'} transform={`rotate(${i * 45})`} />
      ))}
    </g>
  )
}

const ROUTE = 'M562 210V176Q562 158 544 158H190Q172 158 172 140V128'

export function FloorPlan() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const f = t.journey.floor
  return (
    <svg className="floorplan" viewBox="0 0 700 460" preserveAspectRatio={window.innerWidth < 820 ? 'xMaxYMid slice' : 'xMidYMid slice'} role="img" aria-label={`${f.terrace}, ${t.hero.table}`}>
      <defs>
        <pattern id="wood" width="120" height="44" patternUnits="userSpaceOnUse">
          <rect width="120" height="44" fill="#d9a973" />
          <path d="M0 0H120M0 22H120M46 0V22M98 22V44" stroke="#b98650" strokeWidth="1.5" />
        </pattern>
        <pattern id="stone" width="46" height="46" patternUnits="userSpaceOnUse">
          <rect width="46" height="46" fill="#e8dfcd" />
          <path d="M0 0H46M0 0V46" stroke="#cfc3aa" strokeWidth="2" />
        </pattern>
        <pattern id="tile" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#dfe7ee" />
          <path d="M0 0H22M0 0V22" stroke="#bccad6" />
        </pattern>
        <filter id="lift" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2a1608" floodOpacity=".35" />
        </filter>
      </defs>
      <rect width="700" height="460" fill="url(#wood)" />
      <rect x="454" width="246" height="460" fill="url(#stone)" />
      <path d="M660 0Q648 58 660 115T660 230 660 345 660 460H700V0Z" fill="#2aa5b5" />
      <path d="M672 0Q660 58 672 115T672 230 672 345 672 460" fill="none" stroke="#bdf0f2" strokeWidth="4" />
      <rect width="250" height="112" fill="url(#tile)" />
      <g fill="#7b8b9a">
        <rect x="14" y="12" width="104" height="38" rx="4" />
        <rect x="128" y="12" width="52" height="38" rx="4" fill="#a9b8c4" />
      </g>
      {[34, 66, 98].map((x) => (
        <circle key={x} cx={x} cy="31" r="11" fill="#26313c" stroke="#ff8b3d" strokeWidth="3" />
      ))}
      <path d="M0 112H128M216 112H250V0" fill="none" stroke="#4a2f1a" strokeWidth="9" />
      <rect x="128" y="104" width="88" height="16" rx="3" fill="#c4cfd9" stroke="#8494a3" />
      <rect x="276" y="14" width="160" height="42" rx="8" fill="#6b3f1e" filter="url(#lift)" />
      {[300, 336, 372, 408].map((x) => (
        <circle key={x} cx={x} cy="76" r="10" fill="#2b3a6b" />
      ))}
      <path d="M454 0V96M454 210V460" stroke="#4a2f1a" strokeWidth="9" />
      <g fontSize="17" fontWeight="700" fill="#2b1a0c">
        <text x="50" y="92">{f.kitchen}</text>
        <text x="356" y="41" textAnchor="middle" fill="#fff">{f.bar}</text>
        <text x="50" y="446">{f.inside}</text>
        <text x="472" y="446">{f.terrace}</text>
      </g>
      <Palm x={490} y={40} s={1.1} />
      <Palm x={622} y={46} />
      <Palm x={424} y={424} s={0.9} />
      <Palm x={626} y={336} s={0.9} />
      <path d={ROUTE} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".65" />
      <motion.path
        d={ROUTE}
        fill="none"
        stroke="#0a3aa8"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.8, duration: 1.4, ease: 'easeInOut' }}
      />
      {SEATS.map((seat) => (
        <TableTop key={seat.n} {...seat} />
      ))}
      {!reduced && (
        <g>
          <g filter="url(#lift)">
            <rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fdfdf9" />
            <path d="M-7-9H7M-7-2H7M-7 5H2" stroke="#0a3aa8" strokeWidth="2.5" />
          </g>
          <animateMotion dur="2.6s" repeatCount="indefinite" path={ROUTE} keyPoints="0;1;1" keyTimes="0;0.75;1" calcMode="linear" />
        </g>
      )}
    </svg>
  )
}

/* Restaurant: kitchen tablet */

export function Kitchen() {
  const { t, lang } = useLang()
  const { lines, number } = useTicket()
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [])
  const started = seconds >= 2
  const clock = (total: number) => `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
  const menu = ITEMS.restaurant
  return (
    <div className="cook">
      <div className="hob" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <i key={i} />
        ))}
      </div>
      <motion.div className="tablet" initial={{ rotate: -2, y: 26 }} animate={{ rotate: 0, y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
        <div className="tablet-bar">
          <b>{t.journey.screen}</b>
          <span>3</span>
        </div>
        <div className="orders">
          <motion.article
            className="fresh"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 18 }}
          >
            <header>
              <b>{t.hero.table}</b>
              <time>{clock(seconds)}</time>
            </header>
            <small>{number}</small>
            <ul>
              {lines.slice(0, 4).map((line) => (
                <li key={line.item.id}>
                  <b>{line.qty}</b> {line.item[lang]}
                </li>
              ))}
            </ul>
            <em className={started ? 'going' : ''}>{started ? t.journey.preparing : t.journey.open}</em>
          </motion.article>
          <article className="late">
            <header>
              <b>Table 2</b>
              <time>{clock(1304 + seconds)}</time>
            </header>
            <small>ORD-1039</small>
            <ul>
              <li>
                <b>1</b> {menu[1][lang]}
              </li>
            </ul>
            <em>{t.journey.late}</em>
          </article>
          <article className="third">
            <header>
              <b>Table 4</b>
              <time>08:12</time>
            </header>
            <small>ORD-1041</small>
            <ul>
              <li>
                <b>2</b> {menu[5][lang]}
              </li>
              <li>
                <b>1</b> {menu[3][lang]}
              </li>
            </ul>
            <em className="done">{t.journey.served}</em>
          </article>
        </div>
      </motion.div>
    </div>
  )
}

/* Payment */

type Method = 'card' | 'cash' | 'juice'

export function Payment({ methods, split }: { methods: Method[]; split?: boolean }) {
  const { t } = useLang()
  const { total } = useTicket()
  const [method, setMethod] = useState<Method>(methods[0])
  const amount = split ? Math.ceil(total / 2) : total
  const [paid, setPaid] = useState(false)

  useEffect(() => {
    setPaid(false)
    const timer = window.setTimeout(() => setPaid(true), 1500)
    return () => clearTimeout(timer)
  }, [method])

  return (
    <div className="payment">
      {split && (
        <div className="guests">
          <span className={paid ? 'done' : 'now'}>
            {t.journey.guest} 1 <b>{rs(amount)}</b>
          </span>
          <span>
            {t.journey.guest} 2 <b>{rs(total - amount)}</b>
          </span>
        </div>
      )}
      <div className="pay-view">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={method} className={`way ${method}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.2 }}>
            {method === 'card' && (
              <>
                <CardTerminal amount={rs(amount)} label={paid ? t.journey.approved : t.journey.tap} paid={paid} />
                <motion.div
                  className="card-hand"
                  initial={{ x: 90, y: -50, rotate: 16 }}
                  animate={paid ? { x: 0, y: 26, rotate: 3 } : { x: 0, y: 0, rotate: -7 }}
                  transition={{ type: 'spring', stiffness: 70, damping: 13, delay: paid ? 0.15 : 0.25 }}
                >
                  <BankCard />
                </motion.div>
              </>
            )}
            {method === 'cash' && (
              <>
                <motion.div className="fan" initial={{ y: -40, opacity: 0 }} animate={{ y: paid ? 60 : 0, opacity: paid ? 0 : 1, scale: paid ? 0.7 : 1 }} transition={{ duration: 0.5 }}>
                  {['n1', 'n3', 'n4'].map((note, i) => (
                    <motion.i key={note} className={`note ${note}`} initial={{ rotate: 0 }} animate={{ rotate: (i - 1) * 13 }} transition={{ delay: 0.3 }}>
                      <b>Rs</b>
                    </motion.i>
                  ))}
                </motion.div>
                <Drawer open />
              </>
            )}
            {method === 'juice' && <MoneyPhone amount={rs(amount)} name="Juice" label={t.journey.approved} paid={paid} />}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="methods" role="group">
        {methods.map((name) => (
          <button key={name} type="button" aria-pressed={method === name} onClick={() => setMethod(name)}>
            {t.journey.methods[name]}
          </button>
        ))}
      </div>
    </div>
  )
}

/* Restaurant: storeroom jars */

const FOOD: Record<string, string> = {
  noodles: '#f0c35a', chicken: '#eab08e', prawns: '#f58b6c', rice: '#f6f0de', palm: '#e9e2b8', potato: '#e07b39', passion: '#e2a417', coffee: '#5b3420',
}

export function Storeroom() {
  const { t } = useLang()
  const { lines } = useTicket()
  const used = new Map<string, number>()
  for (const line of lines) {
    for (const [name, grams] of Object.entries(line.item.uses ?? {})) used.set(name, (used.get(name) ?? 0) + grams * line.qty)
  }
  const rows = [...used].slice(0, 3)
  return (
    <div className="shelf">
      <p className="key">
        <i /> {t.journey.expected}
      </p>
      <div className="jars">
        {rows.map(([name, grams], i) => {
          // The first jar is short, so the check has something to find.
          const missing = i === 0 ? Math.round(grams * 0.25) : 0
          const expected = 66 - i * 9
          const level = missing ? expected - 18 : expected
          return (
            <div className="jar-box" key={name}>
              <div className="jar">
                <motion.div className="food" initial={{ height: '92%' }} animate={{ height: `${level}%` }} transition={{ delay: 0.5 + i * 0.12, duration: 1.1, ease: [0.3, 0.7, 0.2, 1] }} style={{ backgroundColor: FOOD[name] }} />
                {missing > 0 && (
                  <motion.div className="hole" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} style={{ bottom: `${level}%`, height: `${expected - level}%` }} />
                )}
                <div className="level" style={{ bottom: `${expected}%` }} />
              </div>
              <b>{t.ingredients[name as keyof typeof t.ingredients]}</b>
              <span className={missing ? 'bad' : 'good'}>{missing ? `${t.journey.gap} ${missing}\u00a0g` : t.journey.ok}</span>
            </div>
          )
        })}
      </div>
      <div className="plank" aria-hidden="true" />
      <p className="note-text">{t.journey.example}</p>
    </div>
  )
}

/* Both: back office on a laptop */

const WEEK = [38, 44, 31, 52, 78, 90, 24]

export function Books() {
  const { t } = useLang()
  const { total, number } = useTicket()
  const sales = useCount(18450 + total, 18450)
  return (
    <div className="desk">
      <motion.div className="laptop" initial={{ y: 40 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 110, damping: 15 }}>
        <div className="screen">
          <aside aria-hidden="true">
            <b />
            {[1, 2, 3, 4, 5].map((i) => (
              <i key={i} className={i === 4 ? 'on' : ''} />
            ))}
          </aside>
          <div className="board">
            <div className="tiles">
              <p className="main">
                <small>{t.journey.today}</small>
                <b>{rs(sales)}</b>
              </p>
              <p>
                <small>{t.journey.tickets}</small>
                <b>42</b>
              </p>
              <p className="wide">
                <small>{t.journey.average}</small>
                <b>{rs((18450 + total) / 42)}</b>
              </p>
            </div>
            <div className="chart">
              {WEEK.map((value, i) => (
                <div key={i}>
                  <motion.i className={i === 5 ? 'ours' : ''} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} style={{ height: `${value}%` }} />
                  <small>{t.journey.days[i]}</small>
                </div>
              ))}
            </div>
            <motion.p className="fresh-row" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9, type: 'spring', stiffness: 160, damping: 16 }}>
              <span>
                <b>{number}</b> {t.journey.justNow}
              </span>
              <b>+ {rs(total)}</b>
            </motion.p>
          </div>
        </div>
        <div className="base" aria-hidden="true" />
      </motion.div>
      <p className="note-text">{t.journey.example}</p>
    </div>
  )
}

/* Shops: scan */

const BARS = [3, 1, 2, 1, 1, 4, 2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2]

export function Scan() {
  const { t, lang } = useLang()
  const { lines } = useTicket()
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (lines.length < 2) return
    const timer = window.setInterval(() => setIndex((i) => i + 1), 2600)
    return () => clearInterval(timer)
  }, [lines.length])
  const { item } = lines[index % lines.length]
  return (
    <div className="scan">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={item.id} className="box" initial={{ x: 220, opacity: 0, rotate: 8 }} animate={{ x: 0, opacity: 1, rotate: -3 }} exit={{ x: -220, opacity: 0, rotate: -12 }} transition={{ type: 'spring', stiffness: 130, damping: 17 }}>
          <item.icon aria-hidden="true" />
          <b>{item[lang]}</b>
          <div className="barcode" aria-hidden="true">
            {BARS.map((width, i) => (
              <i key={i} style={{ flexGrow: width }} className={i % 2 ? '' : 'on'} />
            ))}
            <span className="beam" />
          </div>
          <small>6 091234 567{String(item.price).padStart(3, '0')}</small>
        </motion.div>
      </AnimatePresence>
      <svg className="gun" viewBox="0 0 170 190" aria-hidden="true">
        <path d="M70 78 112 84 128 172Q129 184 116 184H92Q82 184 80 174Z" fill="#17212f" />
        <path d="M10 34Q12 16 30 16L132 22Q156 26 156 52T132 88L34 84Q12 82 10 64Z" fill="#273449" />
        <path d="M10 34Q12 16 30 16H38V84H34Q12 82 10 64Z" fill="#e4491f" />
        <rect x="76" y="92" width="14" height="24" rx="5" fill="#e4491f" />
        <circle cx="120" cy="40" r="6" className="lamp" />
      </svg>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p key={item.id + index} className="beep" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.5 }}>
          <span>{t.journey.added}</span>
          <b>
            {rs(item.price)}
            {item.kg && ` ${t.journey.perKg}`}
          </b>
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

/* Shops: weigh */

export function Weigh() {
  const { t, lang } = useLang()
  const { lines, trade } = useTicket()
  const weighed = lines.find((line) => line.item.kg) ?? { item: ITEMS[trade].find((item) => item.kg)!, qty: 2 }
  const grams = weighed.qty * 500
  const shown = useCount(grams)
  return (
    <div className="weigh">
      <motion.div className="bag" initial={{ y: -190 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.2 }}>
        <weighed.item.icon aria-hidden="true" />
        <span>{weighed.item[lang]}</span>
      </motion.div>
      <div className="scale">
        <motion.div className="plate" initial={{ y: 0 }} animate={{ y: [0, 0, 7, 3] }} transition={{ duration: 1, times: [0, 0.5, 0.65, 1] }} />
        <div className="scale-body">
          <div className="lcd">
            <span>
              {Math.round(shown).toLocaleString('en-US')} <small>g</small>
            </span>
            <span>
              {rs(weighed.item.price)} <small>{t.journey.perKg}</small>
            </span>
            <b>{rs((shown / 1000) * weighed.item.price)}</b>
          </div>
        </div>
      </div>
    </div>
  )
}

/* Shops: VAT receipt and drawer */

export function Receipt() {
  const { t, lang } = useLang()
  const { lines, total, number } = useTicket()
  return (
    <div className="till-end">
      <div className="roll">
        <motion.div className="long" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1.6, delay: 0.3, ease: (p) => Math.ceil(p * 16) / 16 }}>
          <b className="shop-name">LOKAL360</b>
          <small>{number}</small>
          {lines.slice(0, 4).map((line) => (
            <p key={line.item.id}>
              <span>
                {lineQty(line)} {line.item[lang]}
              </span>
              <span>{lineTotal(line)}</span>
            </p>
          ))}
          <p className="sum">
            <span>{t.hero.total}</span>
            <span>{rs(total)}</span>
          </p>
          <p>
            <span>{t.journey.vat} 15%</span>
            <span>{((total * 15) / 115).toFixed(2)}</span>
          </p>
        </motion.div>
      </div>
      <OpeningDrawer />
    </div>
  )
}

function OpeningDrawer() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 1700)
    return () => clearTimeout(timer)
  }, [])
  return <Drawer open={open} />
}
