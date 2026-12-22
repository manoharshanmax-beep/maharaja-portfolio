import { useEffect, useRef, useState } from 'react'
import { gsap, reduced, scrollLock } from '../lib/motion.js'
import { profile } from '../data/profile.js'

const KEY = 'maharaja-intro-seen'
export const shouldPlayIntro = () => {
  if (reduced) return false
  try { return !sessionStorage.getItem(KEY) } catch { return true }
}

/* Short on purpose: a book opens, then two sky-blue sheets lift off the page. */
export default function Intro({ onReveal }) {
  const root = useRef(), tl = useRef()
  const [gone, setGone] = useState(false)
  useEffect(() => {
    scrollLock(true)
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ onComplete: () => { scrollLock(false); setGone(true) } })
        .from('.intro__leaf--r', { rotateY: -180, duration: 0.8, ease: 'power3.inOut', stagger: 0.12 }, 0.1)
        .from('.intro__name', { y: 24, opacity: 0, duration: 0.6 }, 0.4)
        .addLabel('part', 1.35)
        .call(() => { try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ } onReveal() }, null, 'part')
        .to('.intro__copy', { y: -60, opacity: 0, duration: 0.4, ease: 'power2.in' }, 'part-=0.2')
        .to('.intro__sheet', { yPercent: -101, duration: 0.95, ease: 'expo.inOut', stagger: 0.09 }, 'part-=0.1')
    }, root)
    return () => { ctx.revert(); scrollLock(false) }
  }, [onReveal])
  if (gone) return null
  return (
    <div ref={root} className="intro" role="dialog" aria-label="Opening animation">
      <div className="intro__sheet intro__sheet--top" /><div className="intro__sheet intro__sheet--back" />
      <div className="intro__copy">
        <div className="intro__book" aria-hidden="true"><b /><i className="intro__leaf--r" /><i className="intro__leaf--r" /><i className="intro__leaf--r" /></div>
        <p className="intro__name">{profile.name}</p>
      </div>
      <button type="button" className="intro__skip" onClick={() => { if (tl.current.time() < 1.35) tl.current.seek('part', false) }}>Skip intro</button>
    </div>
  )
}
