import { useEffect, useRef } from 'react'
import { reduced } from '../lib/motion.js'

/* A sheet of light-blue dots that ripples, and swells around the cursor. */
export default function DotField() {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'), gap = innerWidth < 900 ? 26 : 32
    let w, h, id, on = true
    const m = { x: -999, y: -999 }
    const size = () => { const d = Math.min(devicePixelRatio, 2); w = c.offsetWidth; h = c.offsetHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); draw(0) }
    const draw = (t) => {
      x.clearRect(0, 0, w, h)
      x.fillStyle = '#8fc9fb'
      for (let i = gap / 2; i < w; i += gap)
        for (let j = gap / 2; j < h; j += gap) {
          const wave = Math.sin(i * 0.008 + t * 0.0011) * Math.cos(j * 0.011 - t * 0.0008)
          const near = Math.max(0, 1 - Math.hypot(i - m.x, j - m.y) / 170)
          x.globalAlpha = Math.min(1, 0.28 + wave * 0.22 + near * 0.7)
          x.beginPath(); x.arc(i + (i - m.x) * near * 0.14, j + wave * 7 + (j - m.y) * near * 0.14, 1.5 + wave * 0.7 + near * 3.2, 0, 7); x.fill()
        }
    }
    const loop = (t) => { draw(t); id = on && requestAnimationFrame(loop) }
    const move = (e) => { if (e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top }
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting && !reduced; cancelAnimationFrame(id); if (on) id = requestAnimationFrame(loop) })
    size(); io.observe(c)
    addEventListener('resize', size); addEventListener('pointermove', move, { passive: true })
    return () => { on = false; cancelAnimationFrame(id); io.disconnect(); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} className="dots" aria-hidden="true" />
}
