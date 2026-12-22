import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import Footer from './components/Footer.jsx'
import Intro, { shouldPlayIntro } from './components/Intro.jsx'
import Home from './pages/Home.jsx'
import { dust, setDust } from './lib/dustStore.js'
import { scrollTo, startSmoothScroll, ScrollTrigger } from './lib/motion.js'

const Dust = lazy(() => import('./three/Dust.jsx').catch(() => ({ default: () => null })))
const Publications = lazy(() => import('./pages/Publications.jsx'))
const Archive = lazy(() => import('./pages/Archive.jsx'))
const Cv = lazy(() => import('./pages/Cv.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const webgl = (() => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } })()

function DustLayer() {
  const [front, setFront] = useState(dust.front)
  useEffect(() => { const f = (d) => setFront(d.front); dust.listeners.add(f); return () => dust.listeners.delete(f) }, [])
  return webgl && <div className={`dust ${front ? 'dust--front' : ''}`} aria-hidden="true"><Suspense fallback={null}><Dust /></Suspense></div>
}

export default function App() {
  const location = useLocation()
  const [intro] = useState(() => location.pathname === '/' && shouldPlayIntro())
  const [play, setPlay] = useState(!intro)
  const reveal = useCallback(() => { setPlay(true); setTimeout(() => setDust({ front: false }), 750) }, [])
  useEffect(startSmoothScroll, [])

  return (
    <>
      <DustLayer />
      <div className="grain" aria-hidden="true" />
      {intro && <Intro onReveal={reveal} />}
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => { scrollTo(0, true); ScrollTrigger.refresh() }}>
        <motion.main id="main" key={location.pathname} initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <Suspense fallback={<div className="loading" />}>
            <Routes location={location}>
              <Route path="/" element={<Home play={play} />} />
              <Route path="/publications" element={<Publications />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/cv" element={<Cv />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
          <motion.div className="wipe" initial={{ scaleY: location.key === 'default' ? 0 : 1 }} animate={{ scaleY: 0 }} exit={{ scaleY: [0, 1], transition: { duration: 0.35 } }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} />
        </motion.main>
      </AnimatePresence>
    </>
  )
}
