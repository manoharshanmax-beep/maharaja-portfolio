/* Lightweight CSS book, used on phones and in the publication library. */
export default function BookCover({ book }) {
  if (book.officialCover) return <div className="cover"><img src={book.officialCover} alt={`Cover of ${book.title}`} loading="lazy" /></div>
  return (
    <div className="cover" style={{ '--cloth': book.colour, '--foil': book.foil }} aria-hidden="true">
      <div className="cover__front"><strong>{book.title}</strong><span>Dr. M. Maharaja</span></div>
    </div>
  )
}
