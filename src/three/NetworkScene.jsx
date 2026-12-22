import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Studio from './Studio.jsx'
import { Anchor, labelRef, useLabels } from './Labels.jsx'
import { useSpin } from './useSpin.js'
import { reduced } from '../lib/motion.js'

const COLOURS = ['#ff923a', '#5aa9ff', '#ffc83d', '#2bd1bf', '#ff6f7d', '#ffffff']
const SPOTS = [[0, 0.25, 0.9], [-1.95, 1.15, -0.2], [1.75, -1.25, 0.5], [1.95, 1.1, -0.5], [-1.75, -1.2, 0.3], [0.1, -0.35, -1.9]]

function Link({ from, to, strength, state }) {
  const pulse = useRef(), mat = useRef()
  const curve = useMemo(() => {
    const mid = from.clone().add(to).multiplyScalar(0.5)
    return new THREE.QuadraticBezierCurve3(from, mid.multiplyScalar(1.28), to)
  }, [from, to])
  const offset = useMemo(() => Math.random(), [])
  useFrame(({ clock }, dt) => {
    mat.current.opacity = THREE.MathUtils.damp(mat.current.opacity, state === 'on' ? 1 : state === 'off' ? 0.1 : 0.5, 6, dt)
    pulse.current.visible = state !== 'off' && !reduced
    curve.getPoint((clock.elapsedTime * 0.22 + offset) % 1, pulse.current.position)
  })
  return (
    <>
      <mesh><tubeGeometry args={[curve, 40, 0.008 + strength * 0.008, 8]} /><meshBasicMaterial ref={mat} color="#8db8ff" transparent opacity={0.4} /></mesh>
      <mesh ref={pulse}><sphereGeometry args={[0.045, 12, 12]} /><meshBasicMaterial color="#ffc83d" /></mesh>
    </>
  )
}

const isLinked = (f, active, links) => !active || f === active || links.some((l) => (l.a === active && l.b === f) || (l.b === active && l.a === f))

function Scene({ fields, links, active, onSelect, labels }) {
  const group = useRef()
  const spin = useSpin(0.6)
  const { viewport } = useThree()
  const pos = useMemo(() => fields.map((_, i) => new THREE.Vector3(...SPOTS[i % SPOTS.length])), [fields])
  const degree = (f) => links.filter((l) => l.a === f || l.b === f).length
  useFrame((_, dt) => {
    if (!spin.current.drag && !active && !reduced) spin.current.y += dt * 0.09
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, spin.current.y, 6, dt)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, spin.current.x, 6, dt)
  })
  const linked = (f) => isLinked(f, active, links)
  return (
    <>
      <Studio />
      <ambientLight intensity={0.7} />
      <group ref={group} scale={Math.min(1, viewport.width / 6.6)}>
        {links.map((l) => (
          <Link key={l.a + l.b} from={pos[fields.indexOf(l.a)]} to={pos[fields.indexOf(l.b)]} strength={l.via.length} state={!active ? 'idle' : l.a === active || l.b === active ? 'on' : 'off'} />
        ))}
        {fields.map((f, i) => (
          <group key={f} position={pos[i]}>
            <mesh onClick={(e) => { e.stopPropagation(); onSelect(f) }}>
              <icosahedronGeometry args={[0.13 + degree(f) * 0.035, 4]} />
              <meshStandardMaterial color={COLOURS[i % 6]} transparent opacity={linked(f) ? 1 : 0.25} metalness={0.35} roughness={0.25} />
            </mesh>
            <Anchor labels={labels} id={f} y={-0.24 - degree(f) * 0.035} />
          </group>
        ))}
      </group>
    </>
  )
}

export default function NetworkScene({ live, ...props }) {
  const labels = useLabels()
  const { fields, links, active, onSelect } = props
  return (
    <>
      <Canvas dpr={[1, 1.75]} frameloop={live ? 'always' : 'never'} camera={{ position: [0, 0, 7], fov: 42 }} gl={{ alpha: true, antialias: true }}>
        <Scene {...props} labels={labels} />
      </Canvas>
      <div className="labels">
        {fields.map((f) => <button key={f} ref={labelRef(labels, f)} type="button" className={`node-label ${active === f ? 'is-on' : ''} ${isLinked(f, active, links) ? '' : 'is-dim'}`} aria-pressed={active === f} onClick={() => onSelect(f)}>{f}</button>)}
      </div>
    </>
  )
}
