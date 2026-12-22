import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'

/* Drag to rotate. Vertical swipes still scroll the page on touch screens. */
export function useSpin(limitX = 0.5) {
  const el = useThree((s) => s.gl.domElement.parentElement)
  const spin = useRef({ x: 0, y: 0, vy: 0, drag: false })
  useEffect(() => {
    let last
    const s = spin.current
    const down = (e) => { last = [e.clientX, e.clientY]; s.drag = true }
    const move = (e) => {
      if (!last) return
      s.vy = (e.clientX - last[0]) * 0.006
      s.y += s.vy
      if (e.pointerType === 'mouse') s.x = Math.max(-limitX, Math.min(limitX, s.x + (e.clientY - last[1]) * 0.004))
      last = [e.clientX, e.clientY]
    }
    const up = () => { last = null; s.drag = false }
    el.style.touchAction = 'pan-y'
    el.addEventListener('pointerdown', down)
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
    addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
    }
  }, [el, limitX])
  return spin
}
