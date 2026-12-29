import { motion, useInView } from 'motion/react'
import { Component, lazy, Suspense, useRef, useState, type ReactNode } from 'react'
import { useLang } from '../lang'

/** Three.js is large, so it loads only when the visitor gets near this section. */
const Counter3D = lazy(() => import('./Counter3D'))

function hasWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

/** Falls back to the flat drawing if 3D fails on this device. */
class Safe extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** Camera targets in the 1200 x 660 scene: centre and zoom. */
const VIEWS: Record<string, [number, number, number]> = {
  all: [600, 330, 1],
  till: [600, 330, 1.75],
  drawer: [600, 560, 1.75],
  printer: [868, 385, 2.1],
  kitchen: [205, 165, 2],
  phone: [330, 400, 2.4],
  scanner: [1050, 410, 2.2],
  laptop: [150, 420, 2.1],
}

/** Flat version of the counter, for devices without 3D and while 3D loads. */
function FlatCounter({ active, pick }: { active: string; pick: (id: string) => void }) {
  const { t } = useLang()
  const [cx, cy, zoom] = VIEWS[active]
  // Keeps the camera inside the scene.
  const x = Math.min(0, Math.max(1200 - 1200 * zoom, 600 - cx * zoom))
  const y = Math.min(0, Math.max(660 - 660 * zoom, 330 - cy * zoom))
  const on = (id: string) => active === id || active === 'all'
  const device = (id: string) => ({ className: `dev${on(id) ? '' : ' dim'}`, onClick: () => pick(id) })

  return (
    <svg viewBox="0 0 1200 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x2="0" y2="1">
          <stop stopColor="#ffe2a3" />
          <stop offset="1" stopColor="#ffc95a" />
        </linearGradient>
        <linearGradient id="steel" x2="0" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#d3dcec" />
        </linearGradient>
        <linearGradient id="dark" x2="0" y2="1">
          <stop stopColor="#33435f" />
          <stop offset="1" stopColor="#161f30" />
        </linearGradient>
        <clipPath id="slot">
          <rect x="800" y="150" width="140" height="222" />
        </clipPath>
      </defs>
      <motion.g initial={false} animate={{ x, y, scale: zoom }} transition={{ type: 'spring', stiffness: 60, damping: 16 }} style={{ originX: 0, originY: 0, transformBox: 'view-box' }}>
        <rect width="1200" height="660" fill="url(#wall)" />
        <path d="M0 300H1200" stroke="#f0b741" strokeWidth="3" />
        <rect y="468" width="1200" height="24" fill="#8a5a33" />
        <rect y="468" width="1200" height="7" fill="#a8733f" />
        <rect y="492" width="1200" height="168" fill="#0a3aa8" />
        {[150, 400, 800, 1050].map((line) => (
          <path key={line} d={`M${line} 492V660`} stroke="#0d49cf" strokeWidth="3" />
        ))}

        <g {...device('kitchen')}>
          <rect x="60" y="54" width="290" height="196" rx="16" fill="url(#dark)" />
          <rect x="72" y="66" width="266" height="172" rx="6" fill="#eef3fb" />
          <rect x="72" y="66" width="266" height="30" rx="6" fill="#0a3aa8" />
          <text x="84" y="87" fontSize="16" fontWeight="800" fill="#fff">{t.journey.screen}</text>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${80 + i * 86} 106)`}>
              <rect width="78" height="122" rx="6" fill="#fff" stroke={i ? '#cfdaef' : '#d93a1f'} strokeWidth={i ? 1 : 3} />
              <text x="8" y="20" fontSize="13" fontWeight="800" fill="#0b1c4a">T{[2, 7, 4][i]}</text>
              <path d="M8 36H66M8 50H58M8 64H62" stroke="#b9c7e0" strokeWidth="6" strokeLinecap="round" />
              <rect x="8" y="94" width="62" height="18" rx="5" fill={['#d93a1f', '#ffb820', '#0c7a4d'][i]} className={i ? '' : 'flash'} />
            </g>
          ))}
        </g>

        <g {...device('laptop')}>
          <rect x="58" y="340" width="184" height="118" rx="9" fill="url(#dark)" />
          <rect x="66" y="348" width="168" height="102" rx="3" fill="#f8fafc" />
          <rect x="66" y="348" width="36" height="102" fill="#0f172a" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="72" y={358 + i * 14} width="24" height="6" rx="3" fill={i === 1 ? '#3b82f6' : '#475569'} />
          ))}
          {['#2563eb', '#16a34a', '#f59e0b'].map((color, i) => (
            <rect key={color} x={110 + i * 41} y="356" width="36" height="22" rx="4" fill={color} />
          ))}
          {[22, 34, 26, 44, 52, 38].map((height, i) => (
            <rect key={i} x={112 + i * 20} y={442 - height} width="13" height={height} rx="2" fill="#2563eb" opacity={0.45 + i * 0.1} />
          ))}
          <path d="M40 458H260L252 470H48Z" fill="#c7d1e2" />
        </g>

        <g {...device('phone')}>
          <path d="M306 468 318 440H342L354 468Z" fill="#273449" />
          <rect x="292" y="322" width="76" height="136" rx="13" fill="url(#dark)" />
          <rect x="298" y="329" width="64" height="122" rx="8" fill="#fff" />
          <rect x="298" y="329" width="64" height="22" rx="8" fill="#0a3aa8" />
          <text x="330" y="345" fontSize="11" fontWeight="800" fill="#fff" textAnchor="middle">{t.hero.table}</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx="310" cy={367 + i * 19} r="6" fill="#ffb820" />
              <rect x="321" y={364 + i * 19} width={34 - i * 5} height="6" rx="3" fill="#a9b9d8" />
            </g>
          ))}
          <rect x="304" y="426" width="52" height="18" rx="6" fill="#0c7a4d" />
        </g>

        <g {...device('till')}>
          <path d="M560 412H640L662 468H538Z" fill="#c1ccde" />
          <rect x="430" y="180" width="340" height="238" rx="20" fill="#fff" />
          <rect x="444" y="194" width="312" height="210" rx="9" fill="#07297a" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${454 + (i % 3) * 66} ${206 + Math.floor(i / 3) * 74})`}>
              <rect width="60" height="66" rx="8" fill="#fff" />
              <circle cx="30" cy="25" r="13" fill={['#ffb820', '#f58b6c', '#2f8f5b', '#e07b39', '#8fb0ff', '#8a5a33'][i]} />
              <rect x="11" y="49" width="38" height="6" rx="3" fill="#a9b9d8" />
            </g>
          ))}
          <rect x="656" y="206" width="90" height="186" rx="6" fill="#fdfdf9" />
          <path d="M666 224H734M666 242H722M666 260H728" stroke="#b9c7e0" strokeWidth="6" strokeLinecap="round" />
          <text x="701" y="330" fontSize="19" fontWeight="800" textAnchor="middle" fill="#0b1c4a">Rs 670</text>
          <rect x="664" y="346" width="74" height="36" rx="8" fill="#ffb820" />
          <rect x="454" y="362" width="192" height="30" rx="8" fill="#123a9c" />
        </g>

        <g {...device('printer')}>
          <g clipPath="url(#slot)">
            <motion.g initial={false} animate={{ y: active === 'printer' ? 0 : 78 }} transition={{ duration: 1.1, ease: (p) => Math.ceil(p * 12) / 12 }}>
              <path d="M822 214l8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8V460H822Z" fill="#fdfdf9" />
              <text x="870" y="240" fontSize="13" fontWeight="800" textAnchor="middle" fill="#1b1b1b">LOKAL360</text>
              <path d="M834 258H888M834 274H880M834 290H892M834 306H872M834 330H906" stroke="#a5a59b" strokeWidth="5" strokeLinecap="round" />
              <text x="870" y="356" fontSize="15" fontWeight="800" textAnchor="middle" fill="#1b1b1b">Rs 670</text>
            </motion.g>
          </g>
          <rect x="800" y="364" width="140" height="104" rx="14" fill="url(#dark)" />
          <rect x="814" y="368" width="112" height="7" rx="3" fill="#05080f" />
          <circle cx="918" cy="448" r="5" fill="#3ddc97" className="flash" />
          <rect x="816" y="440" width="38" height="12" rx="6" fill="#4b5d7d" />
        </g>

        <g {...device('scanner')}>
          {active === 'scanner' && <path d="M1010 398 930 368V446Z" fill="#ff2d1a" opacity=".35" className="flash" />}
          <path d="M1050 420 1082 424 1092 468H1056Z" fill="#17212f" />
          <path d="M1008 382Q1010 366 1026 366L1102 371Q1120 374 1120 394T1102 426L1028 422Q1010 420 1008 406Z" fill="#273449" />
          <path d="M1008 382Q1010 366 1026 366H1032V422H1028Q1010 420 1008 406Z" fill="#e4491f" />
          <path d="M1074 468Q1076 440 1160 468" fill="none" stroke="#17212f" strokeWidth="5" />
          <rect x="1034" y="460" width="78" height="10" rx="5" fill="#17212f" />
        </g>

        <g {...device('drawer')}>
          <rect x="420" y="500" width="360" height="24" rx="5" fill="#0c1322" />
          <rect x="432" y="520" width="336" height="84" fill="#39465d" />
          {['#c9744f', '#4f8bc9', '#58a071', '#b79443'].map((color, i) => (
            <g key={color}>
              <rect x={442 + i * 80} y="528" width="72" height="38" rx="2" fill={color} />
              <circle cx={478 + i * 80} cy="547" r="10" fill="#fff" opacity=".45" />
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <circle cx={466 + i * 54} cy="584" r="12" fill={i % 2 ? '#d7dce4' : '#d9a441'} />
              <circle cx={474 + i * 54} cy="582" r="12" fill={i % 2 ? '#eef1f5' : '#edc05f'} />
            </g>
          ))}
          <motion.g initial={false} animate={{ y: active === 'drawer' ? 76 : 0 }} transition={{ type: 'spring', stiffness: 160, damping: 15 }}>
            <rect x="414" y="520" width="372" height="62" rx="7" fill="url(#steel)" />
            <circle cx="600" cy="551" r="9" fill="#7e8ca5" />
            <path d="M600 546V556" stroke="#26313c" strokeWidth="3" />
          </motion.g>
          {active !== 'drawer' && <rect x="414" y="582" width="372" height="24" fill="#0a3aa8" />}
        </g>
      </motion.g>
    </svg>
  )
}

/** One counter, one camera. Choosing a device moves the camera to it. */
export function Devices() {
  const { t } = useLang()
  const [active, setActive] = useState('all')
  const [webgl] = useState(hasWebGL)
  const stage = useRef<HTMLDivElement>(null)
  const near = useInView(stage, { once: true, margin: '900px' })
  const running = useInView(stage)
  const pick = (id: string) => setActive((now) => (now === id ? 'all' : id))
  const flat = <FlatCounter active={active} pick={pick} />

  return (
    <section className="devices" id="devices">
      <div className="bill-head">
        <h2>{t.devices.title}</h2>
        <p>{t.devices.text}</p>
      </div>
      <div className="devices-grid">
        <ul>
          {t.devices.items.map((item) => (
            <li key={item.id} className={active === item.id ? 'on' : ''}>
              <button type="button" aria-expanded={active === item.id} onClick={() => pick(item.id)}>
                {item.name}
              </button>
              <div>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="counter" ref={stage}>
          {webgl && near ? (
            <Safe fallback={flat}>
              <Suspense fallback={flat}>
                <Counter3D active={active} onPick={pick} running={running} />
              </Suspense>
            </Safe>
          ) : (
            flat
          )}
          {active !== 'all' && (
            <button type="button" className="btn zoom-out" onClick={() => setActive('all')}>
              {t.devices.all}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
