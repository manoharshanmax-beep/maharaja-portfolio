import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Page from './Page.jsx'
import { Chips, SearchBox } from '../components/PublicationExplorer.jsx'
import { records, unique } from '../data/selectors.js'

const types = unique(records.map((r) => r.type))
const years = unique(records.map((r) => r.year)).sort().reverse()

export default function Archive() {
  const { state } = useLocation()
  const [q, setQ] = useState(''), [type, setType] = useState(state?.type || ''), [year, setYear] = useState('')
  const found = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return records.filter((r) => (!type || r.type === type) && (!year || r.year === year) && words.every((w) => `${r.type} ${r.title} ${r.meta} ${r.when || ''} ${r.details || ''}`.toLowerCase().includes(w)))
  }, [q, type, year])
  const reset = () => { setQ(''); setType(''); setYear('') }
  return (
    <Page title="Academic archive" lines={['Academic', 'archive.']}>
      <div className="explorer__bar">
        <SearchBox id="archive-search" value={q} onChange={setQ} label="Search every record" />
        <Chips label="Filter by category" options={types} value={type} onChange={setType} />
        <label className="select">Year<select value={year} onChange={(e) => setYear(e.target.value)}><option value="">Any</option>{years.map((y) => <option key={y}>{y}</option>)}</select></label>
      </div>
      <p className="page__count" aria-live="polite">{found.length} {found.length === 1 ? 'record' : 'records'}</p>
      <ul className="ledger">
        <AnimatePresence mode="popLayout">
          {found.map((r) => (
            <motion.li key={r.type + r.title + (r.when || '') + r.meta} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <span className="ledger__type">{r.type}</span><div><h2>{r.title}</h2>{r.meta && <p>{r.meta}</p>}{r.details && <p>{r.details}</p>}</div><span className="ledger__when">{r.when}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {!found.length && <p className="empty">Nothing matches. <button type="button" onClick={reset}>Clear all filters</button></p>}
    </Page>
  )
}
