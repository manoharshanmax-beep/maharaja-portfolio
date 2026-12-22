import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { copy } from '../lib/clipboard.js'

export function CopyIsbn({ isbn }) {
  const [state, setState] = useState('')
  return (
    <button type="button" className="copy" onClick={async () => { setState((await copy(isbn)) ? 'Copied' : 'Select the number to copy it'); setTimeout(() => setState(''), 2000) }}>
      {state === 'Copied' ? <Check size={15} /> : <Copy size={15} />}<span aria-live="polite">{state || 'Copy ISBN'}</span>
    </button>
  )
}

export default function BookDetails({ book }) {
  return (
    <dl className="facts">
      <div><dt>Type</dt><dd>{book.kind}</dd></div>
      <div><dt>ISBN</dt><dd>{book.isbn} <CopyIsbn isbn={book.isbn} /></dd></div>
      {book.publisher && <div><dt>Publisher</dt><dd>{book.publisher}</dd></div>}
      {book.year && <div><dt>Year</dt><dd>{book.year}</dd></div>}
      {!book.officialCover && <div><dt>Cover</dt><dd>Concept design for this website, not the published cover.</dd></div>}
    </dl>
  )
}
