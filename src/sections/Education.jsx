import { useRef } from 'react'
import Section from '../components/Section.jsx'
import { Heading } from '../components/Text.jsx'
import { education } from '../data/profile.js'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

/* School at the bottom step, doctorate at the top. */
const steps = [...education].reverse()

export default function Education() {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.utils.toArray('.step').forEach((el, i) => {
      const q = gsap.utils.selector(el)
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%' }, delay: (i % 6) * 0.13 })
        .from(q('.step__bar'), { scaleY: 0, duration: 1.1, ease: 'back.out(1.2)' })
        .from(q('.step__copy > *'), { y: 26, opacity: 0, stagger: 0.07, duration: 0.7 }, 0.45)
      if (steps[i].score) tl.from(q('.step__score'), { opacity: 0, scale: 0.5, duration: 0.6, ease: 'back.out(2)' }, 0.8)
    })
  }, { scope: ref })
  return (
    <Section id="education" sky className="education">
      <div ref={ref}>
        <Heading id="education-title" lines={['Educational journey.']} />
        <ol className="steps">
          {steps.map((e, i) => (
            <li key={e.year + e.degree} className="step" style={{ '--i': i }}>
              <div className="step__copy">
                <p className="step__when">{e.year}</p>
                <h3>{e.degree}</h3>
                {e.field && <p className="step__field">{e.field}</p>}
                <p>{e.institution}</p>
                {e.affiliation && <p>{e.affiliation}</p>}
              </div>
              <div className="step__bar">{e.score && <span className="step__score">{e.score}%</span>}</div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
