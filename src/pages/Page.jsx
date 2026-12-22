import { useEffect } from 'react'
import { Heading } from '../components/Text.jsx'

export default function Page({ title, lines, children }) {
  useEffect(() => {
    const before = document.title
    document.title = `${title} | Dr. M. Maharaja`
    return () => { document.title = before }
  }, [title])
  return <div className="page"><Heading as="h1" lines={lines} />{children}</div>
}
