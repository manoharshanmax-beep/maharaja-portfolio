import { useRef } from 'react'
import { MapPin } from 'lucide-react'
import Section from '../components/Section.jsx'
import { Heading } from '../components/Text.jsx'
import { experience } from '../data/profile.js'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

/* A winding road with one stop per college. x and y are percentages. */
const N = experience.length
const roadX = (t) => 50 + 34 * Math.sin(t * Math.PI * N)
const road = 'M' + Array.from({ length: 121 }, (_, i) => `${roadX(i / 120).toFixed(2)} ${(i / 1.2).toFixed(2)}`).join('L')

export default function Experience() {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    const go = (t) => {
      gsap.set('.road__done', { clipPath: `inset(0 -20% ${100 - t * 100}% -20%)` })
      gsap.set('.road__pin', { left: `${roadX(t)}%`, top: `${t * 100}%` })
    }
    const p = { t: 0 }
    go(0)
    gsap.to(p, { t: 1, ease: 'none', onUpdate: () => go(p.t), scrollTrigger: { trigger: '.road-map', start: 'top 60%', end: 'bottom 62%', scrub: 0.5 } })
    gsap.utils.toArray('.stop').forEach((el, i) => gsap.from(el, { x: i % 2 ? 120 : -120, rotate: i % 2 ? 4 : -4, opacity: 0, duration: 1.1, scrollTrigger: { trigger: el, start: 'top 78%' } }))
  }, { scope: ref })
  return (
    <Section id="experience" className="experience">
      <div ref={ref}>
        <Heading id="experience-title" lines={['A Journey of', 'Academic Excellence.']} />
        <div className="road-map">
          <div className="road" aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d={road} /></svg>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="road__done"><path d={road} /></svg>
            <span className="road__pin"><MapPin size={22} /></span>
          </div>
          <ol className="stops">
            {experience.map((e) => (
              <li key={e.institution} className={`stop ${e.current ? 'stop--now' : ''}`}>
                <p className="stop__when">{e.from}–{e.to}</p>
                <h3>{e.institution}</h3>
                <p>{e.role}, {e.city}</p>
                {e.current && <p className="now"><i />Current position</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
