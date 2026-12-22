import { useRef } from 'react'
import Section from '../components/Section.jsx'
import { Heading } from '../components/Text.jsx'
import { education } from '../data/profile.js'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

export default function Education() {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return gsap.utils.toArray('.edu').forEach((e) => e.classList.add('is-lit'))
    gsap.fromTo('.edu-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.edu-list', start: 'top 62%', end: 'bottom 62%', scrub: 0.3 } })
    gsap.utils.toArray('.edu').forEach((el) => {
      const q = gsap.utils.selector(el)
      gsap.fromTo(q('.edu__year'), { yPercent: 45 }, { yPercent: -45, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 64%', toggleActions: 'play none none reverse' } })
        .call(() => el.classList.toggle('is-lit', !tl.reversed()), null, 0.01)
        .from(q('.edu__card'), { x: el.matches(':nth-child(even)') ? 70 : -70, opacity: 0, duration: 1 }, 0)
        .from(q('.edu__more'), { clipPath: 'inset(0% 0% 100% 0%)', y: -18, opacity: 0, duration: 0.9 }, 0.2)
      const num = q('.edu__score b')[0]
      if (num) {
        const p = { v: 0 }, v = +num.dataset.v
        tl.fromTo(q('.edu__bar i'), { scaleX: 0 }, { scaleX: v / 100, duration: 1.4 }, 0.3)
          .to(p, { v, duration: 1.4, onUpdate: () => { num.textContent = `${p.v.toFixed(Number.isInteger(v) ? 0 : 2)}%` } }, 0.3)
      }
    })
  }, { scope: ref })
  return (
    <Section id="education" bg="#123fa6" dust={{ shape: 'bars', opacity: 0.55 }} className="education">
      <div ref={ref}>
        <Heading id="education-title" lines={['Educational', 'journey.']} />
        <div className="edu-wrap">
          <span className="edu-line" aria-hidden="true"><i /></span>
          <ol className="edu-list">
            {education.map((e) => (
              <li key={e.year + e.degree} className="edu">
                <span className="edu__year" aria-hidden="true">{e.year.slice(-4)}</span>
                <span className="edu__node" aria-hidden="true" />
                <article className="edu__card">
                  <p className="edu__when">{e.year}</p>
                  <h3>{e.degree}{e.field && <em>{e.field}</em>}</h3>
                  <div className="edu__more">
                    <p>{e.institution}</p>
                    {e.affiliation && <p>{e.affiliation}</p>}
                    {e.score && <div className="edu__score"><b data-v={e.score}>{e.score}%</b><span className="edu__bar"><i style={{ transform: `scaleX(${e.score / 100})` }} /></span></div>}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
