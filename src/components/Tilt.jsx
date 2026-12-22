import { useRef } from 'react'
import { gsap, finePointer, reduced } from '../lib/motion.js'

export default function Tilt({ children, className = '', max = 9 }) {
  const ref = useRef()
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    ref.current.style.setProperty('--mx', `${x * 100}%`)
    ref.current.style.setProperty('--my', `${y * 100}%`)
    gsap.to(ref.current, { rotateY: (x - 0.5) * max * 2, rotateX: (0.5 - y) * max * 2, transformPerspective: 900, duration: 0.6 })
  }
  const on = finePointer && !reduced
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={on ? move : undefined} onPointerLeave={on ? () => gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 1 }) : undefined}>{children}</div>
}
