import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'
import { Accordion } from '../components/PublicationExplorer.jsx'
import { Heading } from '../components/Text.jsx'
import { activities } from '../data/archive.js'

const filled = activities.filter((a) => a.items.length)
const open = activities.filter((a) => !a.items.length)

/* Two bands drift in opposite directions and pause under the cursor. */
const Band = ({ items, back }) => (
  <div className={`band ${back ? 'band--back' : ''}`}>
    <ul>{items.map((c) => <li key={c.category}>{c.category}</li>)}</ul>
    <ul aria-hidden="true">{items.map((c) => <li key={c.category}>{c.category}</li>)}</ul>
  </div>
)

export default function Activities() {
  const half = Math.ceil(open.length / 2)
  return (
    <Section id="activities" className="activities">
      <Heading id="activities-title" lines={['Leadership and', 'development.']} />
      {filled.length > 0 && (
        <ul className="acc-list">
          {filled.map((c) => (
            <Accordion key={c.category} title={c.category} aside={c.items.length}>
              <ul className="entries">{c.items.map((i) => <li key={i.title + (i.date || '')}><strong>{i.title}</strong><span>{[i.organiser, i.location, i.date].filter(Boolean).join(' · ')}</span>{i.details && <p>{i.details}</p>}</li>)}</ul>
            </Accordion>
          ))}
        </ul>
      )}
      {open.length > 0 && <div className="bands"><Band items={open.slice(0, half)} />{open.length > half && <Band back items={open.slice(half)} />}</div>}
      <Button to="/archive">Search the academic archive</Button>
    </Section>
  )
}
