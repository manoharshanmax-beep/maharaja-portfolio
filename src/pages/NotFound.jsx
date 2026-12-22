import { useEffect } from 'react'
import Button from '../components/Button.jsx'
import { setDust } from '../lib/dustStore.js'

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found | Dr. M. Maharaja'; document.body.style.backgroundColor = '#061230'; setDust({ shape: 'book', opacity: 0.8 }) }, [])
  return <div className="lost"><p className="lost__n" aria-hidden="true"><span>4</span><span>0</span><span>4</span></p><h1>This page isn’t in the library.</h1><Button to="/" variant="gold">Return home</Button></div>
}
