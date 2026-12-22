import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* Real HTML labels that follow points in a 3D scene. The labels sit beside the
   canvas, so they stay focusable and readable by assistive technology. */
export const useLabels = () => useRef({})
export const labelRef = (labels, key) => (el) => { if (el) labels.current[key] = el; else delete labels.current[key] }

export function Anchor({ labels, id, y = 0 }) {
  const o = useRef()
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera, size }) => {
    const el = labels.current[id]
    if (!el) return
    o.current.getWorldPosition(v)
    const depth = v.distanceTo(camera.position)
    v.project(camera)
    el.style.transform = `translate(-50%, -50%) translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px)`
    el.style.zIndex = Math.max(1, 40 - Math.round(depth * 2))
    el.style.visibility = 'visible'
  })
  return <group ref={o} position-y={y} />
}
