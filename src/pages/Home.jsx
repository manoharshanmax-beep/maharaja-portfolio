import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Thread from '../components/Thread.jsx'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Education from '../sections/Education.jsx'
import Experience from '../sections/Experience.jsx'
import Library from '../sections/Library.jsx'
import Research from '../sections/Research.jsx'
import Lectures from '../sections/Lectures.jsx'
import Expertise from '../sections/Expertise.jsx'
import Activities from '../sections/Activities.jsx'
import Achievements from '../sections/Achievements.jsx'
import Contact from '../sections/Contact.jsx'
import { ScrollTrigger, scrollTo } from '../lib/motion.js'

export default function Home({ play }) {
  const { state } = useLocation()
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const t = setTimeout(() => { ScrollTrigger.refresh(); if (state?.section) scrollTo(state.section, true) }, 120)
    /* opened lists and filters change the page height, so re-measure the scroll animations */
    let h = document.body.offsetHeight, wait
    const ro = new ResizeObserver(() => { if (document.body.offsetHeight !== h) { h = document.body.offsetHeight; clearTimeout(wait); wait = setTimeout(() => ScrollTrigger.refresh(), 150) } })
    ro.observe(document.body)
    return () => { clearTimeout(t); clearTimeout(wait); ro.disconnect() }
  }, [state])
  return (
    <>
      <div className="act-one"><Hero play={play} /><About /></div>
      <Education />
      <Experience />
      <Library />
      <Research />
      <Lectures />
      <Expertise />
      <Activities />
      <Achievements />
      <Contact />
      <Thread />
    </>
  )
}
