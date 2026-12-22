import { useEffect } from 'react'
import { Heading } from '../components/Text.jsx'
import { setDust } from '../lib/dustStore.js'

export default function Page({ title, lines, children }) {
  useEffect(() => {
    const before = document.title
    document.title = `${title} | Dr. M. Maharaja`
    document.body.style.backgroundColor = '#101827'
    setDust({ shape: 'scatter', opacity: 0.35 })
    return () => { document.title = before }
  }, [title])
  return <div className="page"><Heading as="h1" lines={lines} />{children}</div>
}
