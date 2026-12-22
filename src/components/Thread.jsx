import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger, scrollTo } from '../lib/motion.js'
import { sections } from '../data/navigation.js'

/* The gold thread: scroll progress, with a stop for every chapter. */
export default function Thread() {
  const ref = useRef()
  useGSAP(() => {
    gsap.fromTo('.thread__line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
    const stops = gsap.utils.toArray('.thread__stop')
    sections.forEach((s, i) => ScrollTrigger.create({
      trigger: document.getElementById(s.id), start: 'top 55%', end: 'bottom 55%',
      onToggle: (t) => {
        stops[i].classList.toggle('is-here', t.isActive)
        stops[i].toggleAttribute('aria-current', t.isActive)
        if (t.isActive) ref.current.classList.toggle('on-light', document.getElementById(s.id).classList.contains('section--light'))
      },
      onEnter: () => stops[i].classList.add('is-lit'),
      onLeaveBack: () => stops[i].classList.remove('is-lit'),
    }))
  }, { scope: ref })
  return (
    <nav ref={ref} className="thread" aria-label="Chapters">
      <span className="thread__line"><i /></span>
      {sections.map((s) => <button key={s.id} type="button" className="thread__stop" onClick={() => scrollTo(s.id)}><span>{s.label}</span></button>)}
    </nav>
  )
}
