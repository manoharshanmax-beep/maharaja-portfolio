import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Search } from 'lucide-react'
import { books, papers } from '../data/profile.js'
import { unique } from '../data/selectors.js'
import BookDetails from './BookDetails.jsx'

const KIND = { issn: 'ISSN journal article', isbn: 'ISBN edited volume', scopus: 'Scopus-indexed article', presented: 'Paper presented' }
const items = [
  ...books.map((b) => ({ ...b, body: <BookDetails book={b} /> })),
  ...papers.map((p) => ({
    ...p, id: p.title, kind: KIND[p.category],
    body: <dl className="facts">{[['Type', KIND[p.category]], ['Journal', p.journal], ['Year', p.year], ['ISSN', p.issn], ['ISBN', p.isbn], ['DOI', p.doi]].filter((r) => r[1]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>,
  })),
]
const kinds = unique(items.map((i) => i.kind))
const years = unique(items.map((i) => i.year && String(i.year))).sort().reverse()

export function Chips({ options, value, onChange, label, all = 'All' }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {['', ...options].map((o) => <button key={o || 'all'} type="button" aria-pressed={value === o} onClick={() => onChange(o)}>{o || all}</button>)}
    </div>
  )
}
export function SearchBox({ value, onChange, label, id }) {
  return <label className="search" htmlFor={id}><Search size={17} aria-hidden="true" /><span className="sr-only">{label}</span><input id={id} type="search" placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} /></label>
}

export function Accordion({ title, meta, aside, children }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.li layout="position" className={`acc ${open ? 'is-open' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" className="acc__head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="acc__t">{title}</span>{meta && <span className="acc__m">{meta}</span>}{aside && <span className="acc__a">{aside}</span>}<Plus size={20} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && <motion.div className="acc__body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}><div>{children}</div></motion.div>}
      </AnimatePresence>
    </motion.li>
  )
}

export default function PublicationExplorer() {
  const [q, setQ] = useState(''), [kind, setKind] = useState(''), [year, setYear] = useState('')
  const found = items.filter((i) => (!kind || i.kind === kind) && (!year || String(i.year) === year) && `${i.title} ${i.isbn || ''} ${i.publisher || ''} ${i.journal || ''}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="explorer">
      <div className="explorer__bar">
        <SearchBox id="pub-search" value={q} onChange={setQ} label="Search title, ISBN or publisher" />
        <Chips label="Filter by type" options={kinds} value={kind} onChange={setKind} />
        {years.length > 1 && <Chips label="Filter by year" options={years} value={year} onChange={setYear} all="All years" />}
      </div>
      <p className="sr-only" aria-live="polite">{found.length} found</p>
      <ul className="acc-list"><AnimatePresence mode="popLayout">{found.map((i) => <Accordion key={i.id} title={i.title} meta={i.kind} aside={i.year}>{i.body}</Accordion>)}</AnimatePresence></ul>
      {!found.length && <p className="empty">Nothing matches. <button type="button" onClick={() => { setQ(''); setKind(''); setYear('') }}>Clear the search</button></p>}
    </div>
  )
}
