import { useRef } from 'react'
import Section from '../components/Section.jsx'
import { Heading } from '../components/Text.jsx'
import { experience } from '../data/profile.js'
import { gsap, useGSAP, ScrollTrigger, reduced, DESKTOP, scrollTo } from '../lib/motion.js'

/* A line-drawn cloister. Each chapter looks further down it. */
function Arcade({ i }) {
  const vx = [250, 330, 400][i % 3]
  const arch = (k) => {
    const s = Math.pow(0.74, k), w = 330 * s, h = 380 * s, x = 400 + (vx - 400) * (1 - s), base = 620 - (1 - s) * 190
    return `M${x - w} ${base}V${base - h}A${w} ${w * 0.92} 0 0 1 ${x + w} ${base - h}V${base}`
  }
  const deep = 7, s = Math.pow(0.74, deep - 1), x = 400 + (vx - 400) * (1 - s), base = 620 - (1 - s) * 190
  return (
    <svg className={`arcade arcade--${i % 3}`} viewBox="0 -90 800 730" aria-hidden="true">
      <defs><radialGradient id={`lamp${i}`}><stop offset="0" stopColor="#ffe6b4" /><stop offset=".25" stopColor="#d4af72" stopOpacity=".55" /><stop offset="1" stopColor="#d4af72" stopOpacity="0" /></radialGradient></defs>
      <circle className="arcade__lamp" cx={x} cy={base - 90} r={150 + i * 60} fill={`url(#lamp${i})`} />
      {Array.from({ length: deep }, (_, k) => <path key={k} d={arch(k)} pathLength="1" style={{ '--k': k, opacity: 1 - k * 0.1 }} />)}
      {[-1, 1].map((d) => <path key={d} d={`M${400 + d * 330} 620L${x + d * 330 * s} ${base}`} pathLength="1" style={{ '--k': 2, opacity: 0.6 }} />)}
    </svg>
  )
}

export default function Experience() {
  const ref = useRef()
  useGSAP(() => {
    const panels = gsap.utils.toArray('.chapter')
    const n = panels.length
    gsap.matchMedia().add({ wide: DESKTOP, small: '(max-width: 899px)' }, ({ conditions }) => {
      if (!conditions.wide || reduced) {
        panels.forEach((p) => ScrollTrigger.create({ trigger: p, start: 'top 70%', onEnter: () => p.classList.add('is-on') }))
        return
      }
      const stops = gsap.utils.toArray('.route__stop')
      const render = (p) => {
        const at = p * (n - 1)
        gsap.set('.chapters', { xPercent: -100 * at })
        gsap.set('.route__fill', { scaleX: p })
        panels.forEach((el, i) => {
          const d = i - at
          el.style.setProperty('--d', d)
          el.classList.toggle('is-on', Math.abs(d) < 0.55)
          stops[i].classList.toggle('is-on', at >= i - 0.4)
        })
      }
      const ease = gsap.parseEase('power1.inOut')
      const hold = (p) => { const x = p * (n - 1), i = Math.min(n - 2, Math.floor(x)); return (i + ease(gsap.utils.clamp(0, 1, (x - i - 0.14) / 0.72))) / (n - 1) }
      render(0)
      ScrollTrigger.create({ trigger: '.chapters-track', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => render(hold(s.progress)) })
      return () => gsap.set('.chapters', { clearProps: 'all' })
    })
  }, { scope: ref })
  const jump = (i) => {
    const t = ref.current.querySelector('.chapters-track')
    scrollTo(t.getBoundingClientRect().top + scrollY + (i / (experience.length - 1)) * (t.offsetHeight - innerHeight))
  }
  return (
    <Section id="experience" bg="#061230" dust={{ shape: 'wave', opacity: 0.55 }} className="experience">
      <div ref={ref}>
        <Heading id="experience-title" lines={['A Journey of', 'Academic Excellence.']} />
        <div className="chapters-track" style={{ '--n': experience.length }}>
          <div className="chapters-view">
            <div className="chapters">
              {experience.map((e, i) => (
                <article key={e.institution} className={`chapter ${e.current ? 'chapter--now' : ''}`}>
                  <span className="chapter__year" aria-hidden="true">{e.from}</span>
                  <Arcade i={i} />
                  <div className="chapter__copy">
                    <p className="chapter__no">Chapter {String(i + 1).padStart(2, '0')}</p>
                    <h3>{e.institution}</h3>
                    <p className="chapter__city">{e.city}</p>
                    <p className="chapter__role">{e.role}</p>
                    <p className="chapter__when">{e.from}–{e.to}{e.current && <span className="now"><i />Current position</span>}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="route" role="group" aria-label="Go to chapter">
              <span className="route__line"><i className="route__fill" /></span>
              {experience.map((e, i) => <button type="button" key={e.city} className="route__stop" onClick={() => jump(i)}><i />{e.city}</button>)}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
