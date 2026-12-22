import { useEffect } from 'react'
import Button from '../components/Button.jsx'
import DotField from '../components/DotField.jsx'

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found | Dr. M. Maharaja' }, [])
  return <div className="lost"><DotField /><p className="lost__n" aria-hidden="true"><span>4</span><span>0</span><span>4</span></p><h1>This page isn’t in the library.</h1><Button to="/" variant="blue">Return home</Button></div>
}
