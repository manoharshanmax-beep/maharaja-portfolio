import { lazy, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Section from '../components/Section.jsx'
import Stage from '../three/Stage.jsx'
import Button from '../components/Button.jsx'
import BookCover from '../components/BookCover.jsx'
import BookDetails from '../components/BookDetails.jsx'
import { Heading } from '../components/Text.jsx'
import { books } from '../data/profile.js'
import { WEBGL } from '../lib/env.js'
import { isDesktop } from '../lib/motion.js'

const LibraryScene = lazy(() => import('../three/LibraryScene.jsx'))

const Shelf = () => (
  <ul className="swipe" tabIndex={0} aria-label="Publications, swipe sideways">
    {books.map((b) => <li key={b.id}><BookCover book={b} /><h3>{b.title}</h3><BookDetails book={b} /></li>)}
  </ul>
)

export default function Library() {
  const [id, setId] = useState(null)
  const [desktop] = useState(() => WEBGL && isDesktop())
  const book = books.find((b) => b.id === id)
  const opener = useRef()
  return (
    <Section id="publications" tone="light" className="library">
      <div className="library__head">
        <Heading id="publications-title" lines={['The library.']} />
        <p>One book and two book chapters, published with ISBN. {desktop ? 'Take one off the shelf to open it.' : 'Swipe to browse.'}</p>
      </div>
      {desktop ? (
        <div className="library__room">
          <Stage className="library__stage" fallback={<Shelf />}>{(live) => <LibraryScene live={live} books={books} selected={id} onSelect={setId} />}</Stage>
          <div className={`library__picks ${id ? 'is-hidden' : ''}`} inert={!!id}>
            {books.map((b) => <button key={b.id} type="button" onClick={(e) => { opener.current = e.currentTarget; setId(b.id) }}><small>{b.kind}</small>{b.title}</button>)}
          </div>
          <AnimatePresence>
            {book && (
              <motion.aside className="library__panel" aria-label={book.title} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                <button type="button" className="icon-btn" autoFocus aria-label="Close and return the book to the shelf" onClick={() => { setId(null); setTimeout(() => opener.current?.focus(), 50) }}><X size={18} /></button>
                <h3>{book.title}</h3>
                <BookDetails book={book} />
                <p className="library__hint">Drag the book to turn it.</p>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      ) : <Shelf />}
      <div className="library__foot"><Button to="/publications">Open the publication library</Button></div>
    </Section>
  )
}
