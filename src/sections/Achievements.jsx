import { lazy, useRef, useState } from 'react'
import Section from '../components/Section.jsx'
import Stage from '../three/Stage.jsx'
import { Heading } from '../components/Text.jsx'
import { awards } from '../data/archive.js'
import { useGSAP, ScrollTrigger } from '../lib/motion.js'

const AwardsScene = lazy(() => import('../three/AwardsScene.jsx'))

export default function Achievements() {
  const ref = useRef()
  const [active, setActive] = useState(0)
  useGSAP(() => {
    ref.current.querySelectorAll('.award').forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => s.isActive && setActive(i) }))
  }, { scope: ref })
  const light = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--sx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--sy', `${e.clientY - r.top}px`)
  }
  return (
    <Section id="achievements" bg="#061230" dust={{ shape: 'scatter', opacity: 0.45 }} className="achievements">
      <div ref={ref} className="awards" onPointerMove={light}>
        <Heading id="achievements-title" lines={['Milestones', 'of Excellence.']} />
        <div className="awards__stage-wrap"><Stage className="awards__stage">{(live) => <AwardsScene live={live} awards={awards} active={active} />}</Stage></div>
        <ol className="awards__list">
          {awards.map((a, i) => (
            <li key={a.title} className={`award ${i === active ? 'is-on' : ''}`}>
              {a.placement && <b className="award__place">{a.placement}</b>}
              <h3>{a.title}</h3>
              {(a.organiser || a.date) && <p>{[a.organiser, a.date].filter(Boolean).join(' · ')}</p>}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
