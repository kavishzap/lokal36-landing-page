import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame, useThree, type ThreeElements } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { CatmullRomCurve3, DoubleSide, MathUtils, NeutralToneMapping, PlaneGeometry, Vector3, type Group, type Mesh, type Texture } from 'three'
import { useLang } from '../lang'
import { makeScreens } from './screens'

type V3 = [number, number, number]

/** Camera position and the point it looks at, for each device. */
const SHOTS: Record<string, { at: V3; look: V3 }> = {
  all: { at: [1.2, 5.6, 17], look: [0, 2.3, 0] },
  till: { at: [0.9, 4.2, 7.4], look: [0, 2.8, 0] },
  drawer: { at: [2.4, 6.6, 9.6], look: [0, 0.6, 2.1] },
  printer: { at: [5.1, 3.7, 5.8], look: [3.75, 1.7, 0] },
  kitchen: { at: [-4, 5, 4.6], look: [-4.9, 4.7, -2.6] },
  phone: { at: [-2.6, 2.4, 5.4], look: [-3.15, 1.05, 1] },
  scanner: { at: [4.6, 2.5, 5.4], look: [6.2, 1.1, 0.4] },
  laptop: { at: [-5.3, 3.4, 6.6], look: [-6.1, 1.3, 0.3] },
}

export default function Counter3D({ active, onPick, running }: { active: string; onPick: (id: string) => void; running: boolean }) {
  const { t, lang } = useLang()
  const screens = useMemo(() => makeScreens(t, lang), [t, lang])
  useEffect(
    () => () => {
      const { notes, ...rest } = screens
      ;[...Object.values(rest), ...notes].forEach((item) => item.dispose())
    },
    [screens],
  )

  return (
    <Canvas shadows gl={{ toneMapping: NeutralToneMapping }} dpr={[1, 1.75]} frameloop={running ? 'always' : 'never'} camera={{ fov: 32, position: SHOTS.all.at, near: 0.5, far: 90 }}>
      <color attach="background" args={['#f2c66d']} />
      <fog attach="fog" args={['#f2c66d', 45, 90]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 11, 9]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={6}>
        <orthographicCamera attach="shadow-camera" args={[-11, 11, 9, -6, 1, 32]} />
      </directionalLight>
      <Environment resolution={256} environmentIntensity={1.7}>
        <Lightformer form="rect" intensity={3} position={[0, 7, 6]} scale={[14, 4, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-9, 3, 3]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffdca0" position={[9, 3, 2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
      </Environment>

      <Room />
      <Pick id="till" onPick={onPick}><Till screen={screens.till} /></Pick>
      <Pick id="drawer" onPick={onPick}><CashDrawer open={active === 'drawer'} notes={screens.notes} /></Pick>
      <Pick id="printer" onPick={onPick}><Printer paper={screens.receipt} printing={active === 'printer'} /></Pick>
      <Pick id="kitchen" onPick={onPick}><KitchenTablet screen={screens.kitchen} /></Pick>
      <Pick id="phone" onPick={onPick}><Phone screen={screens.phone} /></Pick>
      <Pick id="scanner" onPick={onPick}><Scanner on={active === 'scanner'} /></Pick>
      <Pick id="laptop" onPick={onPick}><Laptop screen={screens.laptop} /></Pick>
      <ContactShadows position={[0, 0.012, 0]} scale={20} blur={2.2} opacity={0.5} far={2.4} frames={2} />
      <Camera active={active} />
    </Canvas>
  )
}

function Camera({ active }: { active: string }) {
  const { camera, size } = useThree()
  const reduced = useReducedMotion()
  const look = useRef(new Vector3(...SHOTS.all.look))
  const goal = useMemo(() => new Vector3(), [])
  const aim = useMemo(() => new Vector3(), [])

  useFrame(({ pointer }, delta) => {
    const shot = SHOTS[active] ?? SHOTS.all
    const aspect = size.width / size.height
    // Narrow screens step back, so the device still fits.
    const back = Math.max(1, (active === 'all' ? 1.62 : 1.15) / aspect)
    aim.set(...shot.look)
    goal.set(...shot.at).sub(aim).multiplyScalar(back).add(aim)
    if (!reduced) {
      goal.x += pointer.x * 0.5
      goal.y += pointer.y * 0.25
    }
    const ease = reduced ? 1 : 1 - Math.exp(-3.4 * Math.min(delta, 0.05))
    camera.position.lerp(goal, ease)
    look.current.lerp(aim, ease)
    camera.lookAt(look.current)
  })
  return null
}

function Pick({ id, onPick, children }: { id: string; onPick: (id: string) => void; children: ReactNode }) {
  return (
    <group
      onClick={(event) => {
        event.stopPropagation()
        if (event.delta < 6) onPick(id)
      }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = '')}
    >
      {children}
    </group>
  )
}

/* Materials */
const Black = () => <meshPhysicalMaterial color="#22252c" roughness={0.36} metalness={0.1} clearcoat={0.5} clearcoatRoughness={0.3} />
const Matte = ({ color = '#2f343d' }: { color?: string }) => <meshStandardMaterial color={color} roughness={0.72} />
const Metal = ({ color = '#b9c0ca' }: { color?: string }) => <meshStandardMaterial color={color} roughness={0.34} metalness={0.55} />

function Block({ size, r = 0.05, children, ...rest }: { size: V3; r?: number; children: ReactNode } & Omit<ThreeElements['group'], 'children' | 'ref'>) {
  return (
    <group {...rest}>
      <RoundedBox args={size} radius={r} smoothness={5} castShadow receiveShadow>
        {children}
      </RoundedBox>
    </group>
  )
}

/** Lit panel with a thin glass layer that catches the light. */
function Screen({ map, size, z }: { map: Texture; size: [number, number]; z: number }) {
  return (
    <group position-z={z}>
      <mesh>
        <planeGeometry args={size} />
        <meshBasicMaterial map={map} toneMapped={false} />
      </mesh>
      <mesh position-z={0.004}>
        <planeGeometry args={size} />
        <meshPhysicalMaterial transparent opacity={0.07} roughness={0.06} metalness={0.2} color="#ffffff" />
      </mesh>
    </group>
  )
}

function Room() {
  return (
    <group>
      <mesh position={[0, 6, -3.2]} receiveShadow>
        <planeGeometry args={[60, 24]} />
        <meshStandardMaterial color="#ffc64f" roughness={0.95} />
      </mesh>
      <Block size={[19, 0.42, 6.6]} r={0.08} position={[0, -0.21, 0.2]}>
        <meshPhysicalMaterial color="#c98a55" roughness={0.42} clearcoat={0.35} clearcoatRoughness={0.4} />
      </Block>
      <mesh position={[0, -3.4, 0.1]} receiveShadow>
        <boxGeometry args={[18.4, 6, 6]} />
        <meshStandardMaterial color="#0a3aa8" roughness={0.6} />
      </mesh>
    </group>
  )
}

function Till({ screen }: { screen: Texture }) {
  return (
    <group position={[0, 1.06, -0.3]}>
      <Block size={[2.1, 0.12, 1.5]} r={0.05} position={[0, 0.06, 0]}><Metal color="#8f98a5" /></Block>
      <Block size={[0.62, 1.5, 0.2]} r={0.08} position={[0, 0.78, -0.2]} rotation-x={-0.12}><Metal color="#8f98a5" /></Block>
      <group position={[0, 1.78, 0.14]} rotation-x={-0.24}>
        <Block size={[4.1, 2.68, 0.2]} r={0.09}><Black /></Block>
        <Screen map={screen} size={[3.84, 2.4]} z={0.103} />
      </group>
    </group>
  )
}

function CashDrawer({ open, notes }: { open: boolean; notes: Texture[] }) {
  const tray = useRef<Group>(null)
  useFrame((_, delta) => {
    if (tray.current) tray.current.position.z = MathUtils.damp(tray.current.position.z, open ? 2.5 : 0, 6, delta)
  })
  const dark = <Matte color="#343a45" />
  return (
    <group position={[0, 0, 0.1]}>
      {/* Housing: open at the front, so the tray can slide out. */}
      <Block size={[4.5, 0.08, 4.1]} r={0.03} position={[0, 1.01, 0]}>{dark}</Block>
      <Block size={[4.5, 0.08, 4.1]} r={0.03} position={[0, 0.06, 0]}>{dark}</Block>
      <Block size={[0.08, 1, 4.1]} r={0.03} position={[-2.21, 0.53, 0]}>{dark}</Block>
      <Block size={[0.08, 1, 4.1]} r={0.03} position={[2.21, 0.53, 0]}>{dark}</Block>
      <Block size={[4.5, 1, 0.08]} r={0.03} position={[0, 0.53, -2]}>{dark}</Block>
      <group ref={tray}>
        <Block size={[4.42, 0.84, 0.14]} r={0.04} position={[0, 0.53, 2.05]}><Metal color="#cfd5dd" /></Block>
        <mesh position={[0, 0.56, 2.14]} rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 0.06, 32]} />
          <Metal color="#7d8591" />
        </mesh>
        <mesh position={[0, 0.56, 2.175]}>
          <boxGeometry args={[0.025, 0.12, 0.01]} />
          <Matte color="#111" />
        </mesh>
        <Block size={[4.2, 0.06, 3.9]} r={0.02} position={[0, 0.16, 0]}><Matte color="#2f3540" /></Block>
        {[-2.05, -1.03, 0, 1.03, 2.05].map((x) => (
          <Block key={x} size={[0.05, 0.4, 3.8]} r={0.02} position={[x, 0.36, 0.05]}><Matte color="#3a4250" /></Block>
        ))}
        <Block size={[4.1, 0.34, 0.05]} r={0.02} position={[0, 0.34, 1.02]}><Matte color="#3a4250" /></Block>
        {notes.map((map, i) => (
          <group key={i} position={[-1.54 + i * 1.03, 0.3, 0.06]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.86, 0.16, 1.7]} />
              <meshStandardMaterial color="#e9e4d6" roughness={0.9} />
            </mesh>
            <mesh position-y={0.082} rotation-x={-Math.PI / 2}>
              <planeGeometry args={[0.86, 1.7]} />
              <meshStandardMaterial map={map} roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.13, 0.15]} rotation-z={Math.PI / 2} castShadow>
              <cylinderGeometry args={[0.035, 0.035, 0.7, 12]} />
              <Metal />
            </mesh>
          </group>
        ))}
        {Array.from({ length: 24 }, (_, i) => {
          const cup = i % 4
          const n = Math.floor(i / 4)
          return (
            <mesh key={i} position={[-1.76 + cup * 1.03 + (n % 3) * 0.22, 0.23 + Math.floor(n / 3) * 0.05, 1.3 + ((n * 7) % 5) * 0.11]} rotation={[0.1 * ((n % 3) - 1), 0, 0.08 * (cup - 1)]} castShadow>
              <cylinderGeometry args={[0.13, 0.13, 0.035, 28]} />
              <Metal color={cup < 2 ? '#e0b04c' : '#d4d8de'} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

const PAPER = { width: 1.02, height: 1.85 }

function Printer({ paper, printing }: { paper: Texture; printing: boolean }) {
  const sheet = useRef<Mesh>(null)
  const out = useRef(0.42)
  const geometry = useMemo(() => {
    const shape = new PlaneGeometry(PAPER.width, PAPER.height, 1, 24)
    const points = shape.attributes.position
    for (let i = 0; i < points.count; i++) {
      const up = (points.getY(i) + PAPER.height / 2) / PAPER.height
      points.setZ(i, -0.42 * up * up)
    }
    shape.computeVertexNormals()
    return shape
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  useEffect(() => {
    if (printing) out.current = 0.1
  }, [printing])
  useFrame((_, delta) => {
    const goal = printing ? 1 : 0.42
    out.current += Math.sign(goal - out.current) * Math.min(Math.abs(goal - out.current), delta * 0.7)
    // Moves in small steps, like a thermal printer.
    const step = Math.ceil(out.current * 26) / 26
    if (sheet.current) sheet.current.position.y = 1.32 - PAPER.height / 2 + PAPER.height * step
  })
  return (
    <group position={[3.75, 0, 0]}>
      <Block size={[1.55, 0.92, 2]} r={0.14} position={[0, 0.48, 0]}><Black /></Block>
      <Block size={[1.55, 0.5, 1.02]} r={0.14} position={[0, 1.08, -0.49]}><Black /></Block>
      <Block size={[1.5, 0.46, 0.86]} r={0.12} position={[0, 0.98, 0.52]} rotation-x={0.2}><Matte color="#2c313b" /></Block>
      <mesh position={[0, 1.31, 0.02]}>
        <boxGeometry args={[1.14, 0.05, 0.09]} />
        <Matte color="#050607" />
      </mesh>
      {/* The part still inside the printer is hidden by the body. */}
      <mesh ref={sheet} geometry={geometry} position={[0, 1.2, 0.03]} castShadow>
        <meshStandardMaterial map={paper} side={DoubleSide} roughness={0.9} />
      </mesh>
      <mesh position={[0.5, 0.55, 1.005]}>
        <circleGeometry args={[0.04, 20]} />
        <meshBasicMaterial color="#3df29b" toneMapped={false} />
      </mesh>
      <mesh position={[0.34, 0.55, 1.005]}>
        <circleGeometry args={[0.04, 20]} />
        <meshBasicMaterial color="#5a6474" />
      </mesh>
    </group>
  )
}

function KitchenTablet({ screen }: { screen: Texture }) {
  return (
    <group position={[-4.9, 4.7, -2.75]}>
      <Block size={[0.9, 0.9, 0.5]} r={0.08} position={[0, 0, -0.2]}><Metal color="#8f98a5" /></Block>
      <group rotation-x={0.08} position-z={0.16}>
        <Block size={[4.02, 2.66, 0.2]} r={0.1}><Black /></Block>
        <Screen map={screen} size={[3.72, 2.38]} z={0.103} />
        <mesh position={[0, 1.265, 0.103]}>
          <circleGeometry args={[0.022, 16]} />
          <meshBasicMaterial color="#334" />
        </mesh>
      </group>
    </group>
  )
}

function Phone({ screen }: { screen: Texture }) {
  return (
    <group position={[-3.15, 0, 1]} rotation-y={0.22}>
      <Block size={[0.8, 0.1, 0.75]} r={0.04} position={[0, 0.05, -0.05]}><Metal color="#c3c9d1" /></Block>
      <Block size={[0.5, 0.95, 0.08]} r={0.03} position={[0, 0.5, -0.24]} rotation-x={-0.3}><Metal color="#c3c9d1" /></Block>
      <group position={[0, 1.06, -0.14]} rotation-x={-0.3}>
        <Block size={[0.98, 1.98, 0.1]} r={0.05}><Black /></Block>
        <Screen map={screen} size={[0.9, 1.87]} z={0.053} />
        <mesh position={[0, 0.86, 0.06]}>
          <circleGeometry args={[0.024, 16]} />
          <meshBasicMaterial color="#05070a" />
        </mesh>
      </group>
    </group>
  )
}

function Scanner({ on }: { on: boolean }) {
  const beam = useRef<Mesh>(null)
  const cord = useMemo(() => new CatmullRomCurve3([new Vector3(0.12, 0.1, -0.35), new Vector3(0.5, 0.07, -0.9), new Vector3(0, 0.06, -1.6), new Vector3(0.8, 0.06, -2.6)]), [])
  useFrame(({ clock }) => {
    if (!beam.current) return
    beam.current.visible = on
    beam.current.rotation.x = Math.PI / 2 + 0.12 + Math.sin(clock.elapsedTime * 5) * 0.08
  })
  return (
    <group position={[6.3, 0, 0.4]} rotation-y={-0.75}>
      <mesh position-y={0.06} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.68, 0.12, 48]} />
        <Matte />
      </mesh>
      <group position={[0, 0.12, 0]} rotation-x={0.12}>
        <mesh position={[0, 0.68, -0.12]} rotation-x={-0.12} castShadow>
          <capsuleGeometry args={[0.2, 0.95, 8, 24]} />
          <Matte color="#20242c" />
        </mesh>
        <group position={[0, 1.5, 0.16]}>
          <Block size={[0.74, 0.5, 1.24]} r={0.19}><Black /></Block>
          <Block size={[0.79, 0.55, 0.3]} r={0.13} position={[0, 0, 0.5]}><Matte color="#d8431d" /></Block>
          <Block size={[0.6, 0.32, 0.06]} r={0.03} position={[0, 0, 0.64]}>
            <meshPhysicalMaterial color="#3a0906" roughness={0.08} clearcoat={1} emissive="#ff2a12" emissiveIntensity={on ? 1.6 : 0.15} />
          </Block>
          <mesh position={[0, 0.255, -0.2]} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.05, 20]} />
            <meshBasicMaterial color={on ? '#3df29b' : '#2b6cff'} toneMapped={false} />
          </mesh>
          <group position={[0, 0, 0.68]}>
            <mesh ref={beam}>
              <circleGeometry args={[2.4, 24, Math.PI / 2 - 0.36, 0.72]} />
              <meshBasicMaterial color="#ff2a12" side={DoubleSide} transparent opacity={0.42} toneMapped={false} />
            </mesh>
          </group>
        </group>
        <Block size={[0.12, 0.26, 0.12]} r={0.04} position={[0, 1.1, 0.12]}><Matte color="#d8431d" /></Block>
      </group>
      <mesh castShadow>
        <tubeGeometry args={[cord, 40, 0.035, 10]} />
        <Matte color="#15181d" />
      </mesh>
    </group>
  )
}

function Laptop({ screen }: { screen: Texture }) {
  return (
    <group position={[-6.2, 0, 0.75]} rotation-y={0.3}>
      <Block size={[3.3, 0.12, 2.25]} r={0.05} position={[0, 0.08, 0.2]}><Metal color="#c9ced6" /></Block>
      <mesh position={[0, 0.143, -0.1]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[2.86, 1.05]} />
        <Matte color="#22262d" />
      </mesh>
      {Array.from({ length: 48 }, (_, i) => (
        <mesh key={i} position={[-1.29 + (i % 12) * 0.235, 0.152, -0.5 + Math.floor(i / 12) * 0.26]}>
          <boxGeometry args={[0.2, 0.02, 0.21]} />
          <Matte color="#0f1216" />
        </mesh>
      ))}
      <mesh position={[0, 0.144, 0.88]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.1, 0.7]} />
        <Metal color="#b5bbc4" />
      </mesh>
      <group position={[0, 0.14, -0.92]} rotation-x={-0.22}>
        <Block size={[3.3, 2.16, 0.08]} r={0.04} position={[0, 1.08, 0]}><Metal color="#c9ced6" /></Block>
        <mesh position={[0, 1.08, 0.042]}>
          <planeGeometry args={[3.2, 2.06]} />
          <meshBasicMaterial color="#07090c" />
        </mesh>
        <group position={[0, 1.1, 0]}>
          <Screen map={screen} size={[3.06, 1.91]} z={0.045} />
        </group>
      </group>
    </group>
  )
}
