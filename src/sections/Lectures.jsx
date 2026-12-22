import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'
import { Heading } from '../components/Text.jsx'
import { Chips } from '../components/PublicationExplorer.jsx'
import { lectures } from '../data/archive.js'
import { unique } from '../data/selectors.js'

const topics = unique(lectures.flatMap((l) => l.topics))
const types = unique(lectures.map((l) => l.type))
const years = unique(lectures.map((l) => l.year && String(l.year))).sort().reverse()

export default function Lectures() {
  const [topic, setTopic] = useState(''), [type, setType] = useState(''), [year, setYear] = useState('')
  const shown = lectures.filter((l) => (!topic || l.topics.includes(topic)) && (!type || l.type === type) && (!year || String(l.year) === year))
  return (
    <Section id="lectures" className="lectures">
      <Heading id="lectures-title" lines={['Sharing Knowledge', 'Beyond Boundaries.']} />
      <div className="lectures__bar" data-rise>
        <Chips label="Filter by theme" options={topics} value={topic} onChange={setTopic} all="All themes" />
        {types.length > 1 && <Chips label="Filter by programme type" options={types} value={type} onChange={setType} all="All types" />}
        {years.length > 1 && <Chips label="Filter by year" options={years} value={year} onChange={setYear} all="All years" />}
      </div>
      <ul className="talks">
        <AnimatePresence mode="popLayout">
          {shown.map((l, i) => (
            <motion.li key={l.title} layout className="talk" initial={{ opacity: 0, y: 60, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }} transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}>
              <span className="talk__glyph" aria-hidden="true">{l.glyph}</span>
              <h3>{l.title}</h3>
              {(l.institution || l.date || l.type) && <p>{[l.type, l.institution, l.location, l.date].filter(Boolean).join(' · ')}</p>}
              {l.details && <details><summary>Programme details</summary><p>{l.details}</p></details>}
              <p className="talk__topics">{l.topics.join(', ')}</p>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <Button to="/archive" state={{ type: 'Guest lectures' }}>View all programmes</Button>
    </Section>
  )
}
