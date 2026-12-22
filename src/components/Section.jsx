import { useRef } from 'react'
import { gsap, useGSAP, reduced, ScrollTrigger } from '../lib/motion.js'

/* Shared shell. Anything marked data-rise floats in as it reaches the screen. */
export default function Section({ id, sky, className = '', children }) {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    const items = gsap.utils.toArray('[data-rise]')
    if (items.length) gsap.set(items, { y: 56, opacity: 0 })
    ScrollTrigger.batch(items, { start: 'top 90%', once: true, onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 1, stagger: 0.08, clearProps: 'transform,opacity' }) })
    if (sky) gsap.fromTo(ref.current, { '--inset': '4vw', '--round': '64px' }, { '--inset': '0vw', '--round': '0px', ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top 25%', scrub: true } })
  }, { scope: ref })
  return <section id={id} ref={ref} className={`section ${sky ? 'section--sky' : ''} ${className}`} aria-labelledby={`${id}-title`}>{children}</section>
}
