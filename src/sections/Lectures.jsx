import { useRef, useState } from 'react'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'
import { Heading } from '../components/Text.jsx'
import { Chips } from '../components/PublicationExplorer.jsx'
import { lectures } from '../data/archive.js'
import { unique } from '../data/selectors.js'
import { gsap, useGSAP, ScrollTrigger, reduced } from '../lib/motion.js'

const topics = unique(lectures.flatMap((l) => l.topics))
const types = unique(lectures.map((l) => l.type))
const years = unique(lectures.map((l) => l.year && String(l.year))).sort().reverse()

export default function Lectures() {
  const ref = useRef()
  const [topic, setTopic] = useState(''), [type, setType] = useState(''), [year, setYear] = useState('')
  const shown = lectures.filter((l) => (!topic || l.topics.includes(topic)) && (!type || l.type === type) && (!year || String(l.year) === year))
  useGSAP(() => {
    if (!reduced) {
      const cards = gsap.utils.toArray('.talk')
      cards.slice(0, -1).forEach((c, i) => gsap.to(c.firstElementChild, {
        scale: 0.93 - (cards.length - i) * 0.004, rotate: i % 2 ? 0.9 : -0.9, '--shade': 0.55, ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 15%', scrub: true },
      }))
    }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, { scope: ref, dependencies: [topic, type, year], revertOnUpdate: true })
  return (
    <Section id="lectures" tone="light" className="lectures">
      <div ref={ref}>
        <Heading id="lectures-title" lines={['Sharing Knowledge', 'Beyond Boundaries.']} />
        <div className="lectures__bar">
          <Chips label="Filter by theme" options={topics} value={topic} onChange={setTopic} all="All themes" />
          {types.length > 1 && <Chips label="Filter by programme type" options={types} value={type} onChange={setType} all="All types" />}
          {years.length > 1 && <Chips label="Filter by year" options={years} value={year} onChange={setYear} all="All years" />}
        </div>
        <ol className="talks">
          {shown.map((l, i) => (
            <li key={l.title} className="talk" style={{ '--i': i }}>
              <article className={`talk__card talk__card--${lectures.indexOf(l) % 4}`}>
                <span className="talk__glyph" aria-hidden="true">{l.glyph}</span>
                <h3>{l.title}</h3>
                {(l.institution || l.date || l.type) && <p className="talk__where">{[l.type, l.institution, l.location, l.date].filter(Boolean).join(' · ')}</p>}
                {l.details && <details><summary>Programme details</summary><p>{l.details}</p></details>}
                <p className="talk__topics">{l.topics.map((t) => <span key={t}>{t}</span>)}</p>
              </article>
            </li>
          ))}
        </ol>
        <Button to="/archive" state={{ type: 'Guest lectures' }}>View all programmes</Button>
      </div>
    </Section>
  )
}
