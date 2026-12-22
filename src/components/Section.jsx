import { useRef } from 'react'
import { gsap, useGSAP, reduced, ScrollTrigger } from '../lib/motion.js'
import { setDust } from '../lib/dustStore.js'
import { sections } from '../data/navigation.js'
import { Scramble } from './Text.jsx'

/* Shared shell: numbering, dark/light tone, background shift and dust shape. */
export default function Section({ id, tone = 'dark', bg = '#08090C', dust, className = '', children, bare }) {
  const ref = useRef()
  const index = sections.findIndex((s) => s.id === id)
  useGSAP(() => {
    const enter = () => {
      if (dust) setDust(dust)
      if (tone === 'dark') gsap.to(document.body, { backgroundColor: bg, duration: reduced ? 0 : 0.9, ease: 'power1.out', overwrite: 'auto' })
    }
    ScrollTrigger.create({ trigger: ref.current, start: 'top 60%', end: 'bottom 60%', onEnter: enter, onEnterBack: enter })
    if (tone === 'light' && !reduced)
      gsap.fromTo(ref.current, { clipPath: 'inset(0% 7% 0% 7% round 56px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top 15%', scrub: true },
      })
  }, { scope: ref })
  return (
    <section id={id} ref={ref} className={`section section--${tone} ${className}`} aria-labelledby={`${id}-title`}>
      {!bare && <SectionTag index={index} />}
      {children}
    </section>
  )
}

export function SectionTag({ index }) {
  const s = sections[index]
  return (
    <div className="section-tag">
      <span className="section-tag__n"><Scramble>{String(index + 1).padStart(2, '0')}</Scramble></span>
      <Scramble>{s.label}</Scramble>
    </div>
  )
}
