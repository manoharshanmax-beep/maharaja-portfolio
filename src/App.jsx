import { Suspense, lazy, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Intro, { shouldPlayIntro } from './components/Intro.jsx'
import Home from './pages/Home.jsx'
import { scrollTo, startSmoothScroll, ScrollTrigger } from './lib/motion.js'

const Publications = lazy(() => import('./pages/Publications.jsx'))
const Archive = lazy(() => import('./pages/Archive.jsx'))
const Cv = lazy(() => import('./pages/Cv.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const PageSkeleton = () => <div className="page" aria-busy="true" aria-label="Loading"><span className="skeleton bone-title" />{Array.from({ length: 6 }, (_, i) => <span key={i} className="skeleton bone-row" />)}</div>

export default function App() {
  const location = useLocation()
  const [intro] = useState(() => location.pathname === '/' && shouldPlayIntro())
  const [play, setPlay] = useState(!intro)
  const [reveal] = useState(() => () => setPlay(true))
  useEffect(startSmoothScroll, [])

  return (
    <MotionConfig reducedMotion="user">
      {intro && <Intro onReveal={reveal} />}
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => { scrollTo(0, true); ScrollTrigger.refresh() }}>
        <motion.main id="main" key={location.pathname} initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <Suspense fallback={<PageSkeleton />}>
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
    </MotionConfig>
  )
}
