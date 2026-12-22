import { useEffect, useRef } from 'react'
import { gsap, finePointer, reduced } from '../lib/motion.js'

export default function Cursor() {
  const ring = useRef(), glow = useRef()
  useEffect(() => {
    if (!finePointer || reduced) return
    const r = ring.current, g = glow.current
    gsap.set([r, g], { xPercent: -50, yPercent: -50 })
    const q = (el, p, d) => gsap.quickTo(el, p, { duration: d, ease: 'power3' })
    const [rx, ry, gx, gy] = [q(r, 'x', 0.35), q(r, 'y', 0.35), q(g, 'x', 1.1), q(g, 'y', 1.1)]
    const move = (e) => {
      gx(e.clientX); gy(e.clientY)
      const m = e.target.closest?.('[data-magnet], a, button')
      if (m) {
        const b = m.getBoundingClientRect(), small = b.width < 90
        rx(small ? b.left + b.width / 2 : e.clientX); ry(small ? b.top + b.height / 2 : e.clientY)
      } else { rx(e.clientX); ry(e.clientY) }
      r.classList.toggle('is-link', !!m)
      r.classList.toggle('is-ink', !!e.target.closest?.('.section--light'))
      r.style.opacity = 1
      g.style.opacity = 1
    }
    const out = () => { r.style.opacity = g.style.opacity = 0 }
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', out)
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', out) }
  }, [])
  return <><div ref={glow} className="cursor-glow" aria-hidden="true" /><div ref={ring} className="cursor" aria-hidden="true" /></>
}
