import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { sections, barLinks } from '../data/navigation.js'
import { profile } from '../data/profile.js'
import { scrollLock, scrollTo } from '../lib/motion.js'
import { CvButton } from './Button.jsx'
import Sound from './Sound.jsx'

const ease = [0.22, 1, 0.36, 1]
const pages = [['/publications', 'Publication library'], ['/archive', 'Academic archive'], ['/cv', 'Printable profile']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [down, setDown] = useState(false)
  const [here, setHere] = useState('')
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const toggle = useRef(), panel = useRef()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const f = () => setDown(scrollY > 60)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  /* the pill in the bar follows the section on screen */
  useEffect(() => {
    setHere('')
    if (pathname !== '/') return
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setHere(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    const t = setTimeout(() => sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) }), 400)
    return () => { clearTimeout(t); io.disconnect() }
  }, [pathname])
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
      <header className={`nav ${down ? 'is-down' : ''} ${open ? 'is-open' : ''}`}>
        <a href="#home" className="nav__brand" onClick={go('home')} aria-label={`${profile.name}, home`}>
          <svg viewBox="0 0 40 40" aria-hidden="true"><path className="nav__cover" d="M4 9.5c6-2.500 11-2 16 1.500v22c-5-3.500-10-4-16-1.500z" /><path d="M36 9.5c-6-2.500-11-2-16 1.500v22c5-3.500 10-4 16-1.500z" /></svg>
          <span>{profile.name}</span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {barLinks.map((id) => (
            <a key={id} href={`#${id}`} onClick={go(id)} aria-current={here === id || undefined}>
              {here === id && <motion.span className="nav__pill" layoutId="pill" transition={{ duration: 0.6, ease }} />}<span>{label(id)}</span>
            </a>
          ))}
        </nav>
        <div className="nav__tools">
          <Sound />
          <CvButton variant="blue" className="nav__cv" />
          <button ref={toggle} type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
        <motion.span className="nav__progress" style={{ scaleX: scrollYProgress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div key="menu" id="menu" ref={panel} className="menu" data-lenis-prevent initial={{ clipPath: 'circle(0% at calc(100% - 60px) 40px)' }} animate={{ clipPath: 'circle(160% at calc(100% - 60px) 40px)' }} exit={{ clipPath: 'circle(0% at calc(100% - 60px) 40px)' }} transition={{ duration: 0.8, ease }}>
            <ul className="menu__list">
              {sections.map((s, i) => <motion.li key={s.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.035 }}><a href={`#${s.id}`} onClick={go(s.id)}>{s.label}</a></motion.li>)}
            </ul>
            <motion.div className="menu__side" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              {pages.map(([to, t]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{t}</Link>)}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </motion.div>
          </motion.div>
        )}
        {down && !open && <motion.button key="top" type="button" className="to-top" aria-label="Back to top" onClick={() => scrollTo(0)} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><ArrowUp size={18} /></motion.button>}
      </AnimatePresence>
    </>
  )
}
