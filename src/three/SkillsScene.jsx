import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Studio from './Studio.jsx'
import { Anchor, labelRef, useLabels } from './Labels.jsx'
import { useSpin } from './useSpin.js'
import { reduced } from '../lib/motion.js'

/* An armillary sphere: one tilted ring per skill group. */
const RINGS = [
  { r: 1.45, tilt: [0.95, 0.12], speed: 0.045, colour: '#ffc83d' },
  { r: 2.2, tilt: [0.8, -0.14], speed: 0.04, colour: '#ff923a' },
  { r: 2.95, tilt: [0.88, 0.16], speed: 0.036, colour: '#7fc4ff' },
  { r: 3.65, tilt: [0.78, -0.06], speed: 0.032, colour: '#3fdcca' },
]

function Ring({ ring, items, start, active, onSelect, paused, labels }) {
  const g = useRef(), a = useRef(start)
  const nodes = useRef([])
  useFrame((_, dt) => {
    if (!paused.current && !reduced) a.current += dt * ring.speed
    nodes.current.forEach((n, i) => {
      const t = a.current + (i / items.length) * Math.PI * 2
      n?.position.set(Math.cos(t) * ring.r, Math.sin(t) * ring.r, 0)
    })
  })
  const has = items.some((s) => s.name === active)
  return (
    <group ref={g} rotation={[ring.tilt[0], ring.tilt[1], 0]}>
      <mesh><torusGeometry args={[ring.r, has ? 0.014 : 0.007, 8, 160]} /><meshStandardMaterial color={ring.colour} roughness={0.4} /></mesh>
      {items.map((s, i) => (
        <group key={s.name} ref={(n) => { nodes.current[i] = n }}>
          <mesh onClick={(e) => { e.stopPropagation(); onSelect(s.name) }}><sphereGeometry args={[active === s.name ? 0.13 : 0.08, 24, 24]} /><meshStandardMaterial color={ring.colour} metalness={0.3} roughness={0.2} /></mesh>
          <Anchor labels={labels} id={s.name} />
        </group>
      ))}
    </group>
  )
}

function Scene({ groups, active, onSelect, paused, labels }) {
  const group = useRef(), core = useRef()
  const spin = useSpin(0.5)
  const { viewport } = useThree()
  const starts = useMemo(() => [0.4, 1.3, 3.0, 0.75], [])
  useFrame(({ clock }, dt) => {
    const sway = reduced ? 0 : Math.sin(clock.elapsedTime * 0.25) * 0.14
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, spin.current.y + sway, 6, dt)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, spin.current.x + 0.12, 6, dt)
    if (!reduced) core.current.rotation.y += dt * 0.25
  })
  return (
    <>
      <Studio />
      <ambientLight intensity={0.8} />
      <group ref={group} scale={Math.min(1.12, viewport.width / 10)}>
        <mesh ref={core}><icosahedronGeometry args={[0.62, 1]} /><meshStandardMaterial color="#ff923a" metalness={0.45} roughness={0.25} flatShading /></mesh>
        <Anchor labels={labels} id="core" />
        {groups.map(([name, items], i) => <Ring key={name} ring={RINGS[i]} items={items} start={starts[i]} active={active} onSelect={onSelect} paused={paused} labels={labels} />)}
      </group>
    </>
  )
}

export default function SkillsScene({ live, ...props }) {
  const labels = useLabels(), paused = useRef(false)
  const { groups, active, onSelect } = props
  return (
    <>
      <Canvas dpr={[1, 1.75]} frameloop={live ? 'always' : 'never'} camera={{ position: [0, 0, 9.4], fov: 42 }} gl={{ alpha: true, antialias: true }}>
        <Scene {...props} labels={labels} paused={paused} />
      </Canvas>
      <div className="labels">
        <span ref={labelRef(labels, 'core')} className="core-label">Academic Expertise</span>
        {groups.flatMap(([, items], ring) => items.map((k) => [k.name, ring])).map(([name, ring]) => (
          <button key={name} ref={labelRef(labels, name)} type="button" className={`node-label node-label--skill ${ring === 2 ? 'is-above' : ''} ${active === name ? 'is-on' : ''}`} aria-pressed={active === name}
            onPointerEnter={() => { paused.current = true }} onPointerLeave={() => { paused.current = false }} onClick={() => onSelect(name)}>{name}</button>
        ))}
      </div>
    </>
  )
}
