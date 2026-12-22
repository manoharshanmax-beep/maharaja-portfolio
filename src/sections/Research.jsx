import { lazy, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section from '../components/Section.jsx'
import Stage from '../three/Stage.jsx'
import PublicationExplorer from '../components/PublicationExplorer.jsx'
import { Counter, Heading } from '../components/Text.jsx'
import { researchFields, researchOutput } from '../data/profile.js'
import { fieldLinks, recordsForTopic } from '../data/selectors.js'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

const NetworkScene = lazy(() => import('../three/NetworkScene.jsx'))

function Output() {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.utils.toArray('.output__row').forEach((r) => gsap.from(r.querySelectorAll('.output__marks i'), { scaleY: 0, opacity: 0, stagger: 0.022, duration: 0.7, scrollTrigger: { trigger: r, start: 'top 88%' } }))
  }, { scope: ref })
  return (
    <figure ref={ref} className="output">
      <figcaption>One mark for every paper</figcaption>
      {researchOutput.map((r) => (
        <div key={r.id} className="output__row">
          <strong><Counter value={r.count} plus={r.plus} /></strong>
          <span className="output__label">{r.label}</span>
          <span className={`output__marks ${r.plus ? 'is-open' : ''}`} aria-hidden="true">{Array.from({ length: r.count }, (_, i) => <i key={i} />)}</span>
        </div>
      ))}
    </figure>
  )
}

export default function Research() {
  const [field, setField] = useState(null)
  const pick = (f) => setField((c) => (c === f ? null : f))
  const found = field ? recordsForTopic(field) : []
  return (
    <Section id="research" bg="#08090C" dust={{ shape: 'scatter', opacity: 0.3 }} className="research">
      <Heading id="research-title" lines={['Research That', 'Inspires Discovery.']} />
      <div className="network">
        <Stage className="network__stage" fallback={<div className="chips">{researchFields.map((f) => <button type="button" key={f} aria-pressed={field === f} onClick={() => pick(f)}>{f}</button>)}</div>}>
          {(live) => <NetworkScene live={live} fields={researchFields} links={fieldLinks} active={field} onSelect={pick} />}
        </Stage>
        <div className="network__info" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={field || 'intro'} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              {field ? (
                <><h3>{field}</h3><ul>{found.map((r) => <li key={r.title}><small>{r.kind}</small>{r.title}</li>)}</ul></>
              ) : (
                <><h3>Six fields, one practice</h3><p>Two fields are joined when a lecture topic brings them together. Thicker lines mean more shared topics. Choose a field to see the work behind it.</p></>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <Output />
      <div className="research__find"><h3 className="sub">Find a publication</h3><PublicationExplorer /></div>
    </Section>
  )
}
