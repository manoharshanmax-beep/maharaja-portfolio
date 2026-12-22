import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { sections, barLinks } from '../data/navigation.js'
import { profile } from '../data/profile.js'
import { scrollLock, scrollTo } from '../lib/motion.js'
import { CvButton } from './Button.jsx'
import Sound from './Sound.jsx'

const ease = [0.76, 0, 0.24, 1]
const pages = [['/publications', 'Publication library'], ['/archive', 'Academic archive'], ['/cv', 'Printable profile']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const toggle = useRef(), panel = useRef()

  useEffect(() => {
    const f = () => setCompact(scrollY > 80)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    scrollLock(open)
    if (!open) return
    panel.current?.querySelector('a')?.focus()
    const key = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current.focus() }
      if (e.key !== 'Tab') return
      const f = [toggle.current, ...panel.current.querySelectorAll('a,button')]
      const i = f.indexOf(document.activeElement)
      e.preventDefault()
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus()
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    scrollLock(false)
    if (pathname === '/') scrollTo(id)
    else navigate('/', { state: { section: id } })
  }
  const label = (id) => sections.find((s) => s.id === id).label
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`nav ${compact ? 'is-compact' : ''} ${open ? 'is-open' : ''}`}>
        <a href="#home" className="nav__brand" onClick={go('home')} aria-label={`${profile.name}, home`}>
          <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" /><path d="M10.500 27V13.500L20 22.500l9.500-9V27" /></svg>
          <span>{profile.name}</span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {barLinks.map((id) => <a key={id} href={`#${id}`} onClick={go(id)}>{label(id)}</a>)}
        </nav>
        <div className="nav__tools">
          <Sound />
          <CvButton variant="gold" className="nav__cv" />
          <button ref={toggle} type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><span className="burger__t">{open ? 'Close' : 'Menu'}</span><i /><i /></button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" ref={panel} className="menu" data-lenis-prevent initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ clipPath: 'inset(0% 0% 100% 0%)' }} transition={{ duration: 0.8, ease }}>
            <ol className="menu__list">
              {sections.map((s, i) => (
                <li key={s.id}><motion.a href={`#${s.id}`} onClick={go(s.id)} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.035 }}>{s.label}</motion.a></li>
              ))}
            </ol>
            <motion.div className="menu__side" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              {pages.map(([to, t]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{t}</Link>)}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {compact && !open && (
          <motion.button type="button" className="to-top" aria-label="Back to top" onClick={() => scrollTo(0)} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><ArrowUp size={18} /></motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
