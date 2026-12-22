import Page from './Page.jsx'
import BookCover from '../components/BookCover.jsx'
import PublicationExplorer from '../components/PublicationExplorer.jsx'
import { books, researchOutput } from '../data/profile.js'

export default function Publications() {
  return (
    <Page title="Publication library" lines={['Publication', 'library.']}>
      <ul className="swipe swipe--page" tabIndex={0} aria-label="Book covers">{books.map((b) => <li key={b.id}><BookCover book={b} /><p>{b.title}</p></li>)}</ul>
      <p className="page__note">Covers shown are concept designs for this website, not the published covers.</p>
      <PublicationExplorer />
      <dl className="tally">{researchOutput.map((r) => <div key={r.id}><dt>{r.label}</dt><dd>{r.count}{r.plus && '+'}</dd></div>)}</dl>
    </Page>
  )
}
