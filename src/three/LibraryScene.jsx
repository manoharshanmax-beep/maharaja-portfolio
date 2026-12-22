import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import Studio from './Studio.jsx'
import { useSpin } from './useSpin.js'
import { coverTexture, spineTexture, titlePageTexture, pageEdgeTexture } from './coverTexture.js'
import { reduced } from '../lib/motion.js'

const H = 2.16, PAGES = 6
const damp = THREE.MathUtils.damp

function Page({ i, thickness, open, width }) {
  const mesh = useRef()
  const geo = useMemo(() => new THREE.PlaneGeometry(width, H - 0.1, 14, 1).translate(width / 2, 0, 0), [width])
  const t = useRef(0)
  useFrame((_, dt) => {
    const goal = open.current && i < PAGES - 1 ? 1 : 0
    const lag = open.current ? i * 0.16 : (PAGES - i) * 0.05
    open.clock[i] = goal !== open.goal[i] ? lag : Math.max(0, open.clock[i] - dt)
    open.goal[i] = goal
    if (open.clock[i] === 0) t.current = damp(t.current, goal, 3.4, Math.min(dt, 0.05))
    const k = t.current
    mesh.current.rotation.y = -k * (2.92 - i * 0.05)
    const bend = Math.sin(k * Math.PI) * 0.34 + k * 0.05
    const p = geo.attributes.position
    for (let v = 0; v < p.count; v++) p.setZ(v, Math.sin((p.getX(v) / width) * Math.PI) * bend)
    p.needsUpdate = true
    geo.computeVertexNormals()
  })
  return (
    <mesh ref={mesh} geometry={geo} position={[0.02, 0, thickness / 2 - 0.012 - i * 0.004]} castShadow receiveShadow>
      <meshStandardMaterial color="#f4ecda" side={THREE.DoubleSide} roughness={0.95} />
    </mesh>
  )
}

function Book({ book, slot, selected, anySelected, onSelect, spin }) {
  const root = useRef(), hinge = useRef()
  const [hover, setHover] = useState(false)
  const width = 1.5
  const t = book.kind === 'Book' ? 0.32 : 0.22
  const tex = useMemo(() => ({ cover: coverTexture(book), spine: spineTexture(book), title: titlePageTexture(book), edge: pageEdgeTexture() }), [book])
  const open = useMemo(() => ({ current: false, clock: Array(PAGES).fill(0), goal: Array(PAGES).fill(0) }), [])
  open.current = selected

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05), g = root.current
    const sway = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.7 + slot) * 0.025
    const goal = selected
      ? { x: -0.95, y: 0.2, z: 1.15, ry: 0.12 + spin.current.y, rx: -0.12 + spin.current.x }
      : { x: slot * 2.35 - 0.62, y: hover ? 0.1 : 0, z: anySelected ? -0.35 : hover ? 0.45 : 0, ry: (hover ? 0.02 : 0.5) + sway, rx: 0 }
    for (const a of ['x', 'y', 'z']) g.position[a] = damp(g.position[a], goal[a], 4.5, d)
    g.rotation.y = damp(g.rotation.y, goal.ry, 4.5, d)
    g.rotation.x = damp(g.rotation.x, goal.rx, 4.5, d)
    hinge.current.rotation.y = damp(hinge.current.rotation.y, selected ? -3.0 : hover ? -0.14 : 0, 3.2, d)
  })

  const cloth = { roughness: 0.55, metalness: 0.12 }
  return (
    <group
      ref={root}
      position={[slot * 2.35 - 0.62, 0, 0]}
      rotation-y={0.5}
      onClick={(e) => { e.stopPropagation(); if (!selected) onSelect(book.id) }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = selected ? 'grab' : 'pointer' }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = '' }}
    >
      <mesh position={[width / 2, 0, -t / 2]} castShadow receiveShadow>
        <boxGeometry args={[width, H, 0.035]} />
        <meshStandardMaterial color={book.colour} {...cloth} />
      </mesh>
      <mesh position={[-0.012, 0, 0]} rotation-y={-Math.PI / 2} castShadow>
        <boxGeometry args={[t + 0.035, H, 0.03]} />
        <meshStandardMaterial map={tex.spine} {...cloth} />
      </mesh>
      <mesh position={[width / 2 - 0.02, 0, -0.01]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.07, H - 0.09, t - 0.055]} />
        <meshStandardMaterial attach="material-0" map={tex.edge} />
        <meshStandardMaterial attach="material-1" map={tex.edge} />
        <meshStandardMaterial attach="material-2" color="#ece1c8" />
        <meshStandardMaterial attach="material-3" color="#ece1c8" />
        <meshStandardMaterial attach="material-4" map={tex.title} roughness={0.95} />
        <meshStandardMaterial attach="material-5" color="#ece1c8" />
      </mesh>
      {Array.from({ length: PAGES - 1 }, (_, i) => <Page key={i} i={i} thickness={t} open={open} width={width - 0.07} />)}
      <group ref={hinge} position={[0, 0, t / 2]}>
        <mesh position={[width / 2, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[width, H, 0.035]} />
          {[0, 1, 2, 3].map((k) => <meshStandardMaterial key={k} attach={`material-${k}`} color={book.colour} {...cloth} />)}
          <meshStandardMaterial attach="material-4" map={tex.cover} roughness={0.42} metalness={0.18} />
          <meshStandardMaterial attach="material-5" color="#d9c7a0" roughness={0.9} />
        </mesh>
      </group>
    </group>
  )
}

function Scene({ books, selected, onSelect }) {
  const spin = useSpin(0.35)
  const { viewport } = useThree()
  useEffect(() => { Object.assign(spin.current, { x: 0, y: 0 }) }, [selected, spin])
  const scale = Math.min(1, viewport.width / 8.2)
  return (
    <>
      <Studio />
      <ambientLight intensity={0.55} />
      <directionalLight position={[-3.5, 6, 6]} intensity={2.4} color="#fff1d8" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={6}>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 5, -4, 0.1, 20]} />
      </directionalLight>
      <group scale={scale} position-y={-0.12}>
        {books.map((b, i) => (
          <Book key={b.id} book={b} slot={i - (books.length - 1) / 2} selected={selected === b.id} anySelected={!!selected} onSelect={onSelect} spin={spin} />
        ))}
        <RoundedBox args={[8, 0.16, 1.9]} radius={0.03} position={[0, -H / 2 - 0.09, 0.1]} receiveShadow castShadow>
          <meshStandardMaterial color="#3a2416" roughness={0.48} metalness={0.05} />
        </RoundedBox>
        <mesh position={[0, -H / 2 - 0.09, 1.056]}><boxGeometry args={[7.95, 0.025, 0.01]} /><meshStandardMaterial color="#d4af72" metalness={1} roughness={0.25} /></mesh>
        <mesh position={[0, 0, -0.85]} receiveShadow>
          <planeGeometry args={[24, 14]} />
          <shadowMaterial opacity={0.2} color="#2a1c08" />
        </mesh>
      </group>
    </>
  )
}

export default function LibraryScene({ live, ...props }) {
  return (
    <Canvas shadows={{ type: THREE.PCFShadowMap }} dpr={[1, 1.75]} frameloop={live ? 'always' : 'never'} camera={{ position: [0, 0.35, 7.6], fov: 34 }} gl={{ alpha: true, antialias: true }} onPointerMissed={() => props.onSelect(null)}>
      <Scene {...props} />
    </Canvas>
  )
}
