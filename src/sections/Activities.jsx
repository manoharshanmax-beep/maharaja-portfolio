import { useRef } from 'react'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'
import { Accordion } from '../components/PublicationExplorer.jsx'
import { Heading } from '../components/Text.jsx'
import { activities } from '../data/archive.js'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

export default function Activities() {
  const ref = useRef()
  const filled = activities.filter((a) => a.items.length)
  const open = activities.filter((a) => !a.items.length)
  useGSAP(() => {
    if (reduced) return
    gsap.utils.toArray('.area').forEach((el, i) => gsap.fromTo(el, { xPercent: i % 2 ? 9 : -9, opacity: 0.15 }, { xPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 62%', scrub: 0.4 } }))
  }, { scope: ref })
  return (
    <Section id="activities" tone="light" className="activities">
      <div ref={ref}>
        <Heading id="activities-title" lines={['Leadership and', 'development.']} />
        {filled.length > 0 && (
          <ul className="acc-list">
            {filled.map((c) => (
              <Accordion key={c.category} title={c.category} aside={c.items.length}>
                <ul className="entries">{c.items.map((i) => <li key={i.title + (i.date || '')}><strong>{i.title}</strong>{i.organiser && <span>{i.organiser}</span>}{i.date && <span className="entries__when">{i.date}</span>}{i.details && <p>{i.details}</p>}</li>)}</ul>
              </Accordion>
            ))}
          </ul>
        )}
        {open.length > 0 && <ul className="areas">{open.map((c) => <li key={c.category} className="area">{c.category}</li>)}</ul>}
        <Button to="/archive">Search the academic archive</Button>
      </div>
    </Section>
  )
}
