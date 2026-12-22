import { useEffect, useRef, useState } from 'react'
import { gsap, reduced, scrollLock } from '../lib/motion.js'
import { dust, setDust } from '../lib/dustStore.js'
import { Chars } from './Text.jsx'
import { profile } from '../data/profile.js'

const KEY = 'maharaja-intro-seen'
export const shouldPlayIntro = () => {
  if (reduced) return false
  try { return !sessionStorage.getItem(KEY) } catch { return true }
}

/* Dust gathers into an open book, becomes the emblem, then the curtains part. */
export default function Intro({ onReveal }) {
  const root = useRef(), tl = useRef()
  const [gone, setGone] = useState(false)
  useEffect(() => {
    scrollLock(true)
    const count = { v: 0 }
    const q = gsap.utils.selector(root)
    const finish = () => { scrollLock(false); setGone(true) }
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ paused: true, onComplete: finish })
        .call(() => setDust({ shape: 'book', duration: 1.5, opacity: 1, front: true }), null, 0.05)
        .to(count, { v: 100, duration: 3, ease: 'power1.inOut', onUpdate: () => { q('.intro__count')[0].textContent = String(Math.round(count.v)).padStart(2, '0') } }, 0.1)
        .call(() => setDust({ shape: 'emblem', duration: 1.2 }), null, 1.7)
        .from(q('.chars__c i'), { yPercent: 120, stagger: 0.035, duration: 0.8 }, 2.1)
        .from(q('.intro__line'), { scaleX: 0, duration: 0.9, ease: 'expo.inOut' }, 2.7)
        .addLabel('part', 3.5)
        .call(() => { try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ } onReveal() }, null, 'part')
        .to(q('.intro__copy'), { opacity: 0, duration: 0.35, ease: 'power1.in' }, 'part-=0.15')
        .to(q('.intro__l'), { xPercent: -101, duration: 1.1, ease: 'expo.inOut' }, 'part')
        .to(q('.intro__r'), { xPercent: 101, duration: 1.1, ease: 'expo.inOut' }, 'part')
    }, root)
    /* wait briefly for the particles, but never block on them */
    const started = Date.now()
    const id = setInterval(() => {
      if (dust.ready || Date.now() - started > 1600) { clearInterval(id); tl.current.play() }
    }, 60)
    return () => { clearInterval(id); ctx.revert(); scrollLock(false) }
  }, [onReveal])
  if (gone) return null
  return (
    <div ref={root} className="intro" role="dialog" aria-label="Opening animation">
      <div className="intro__l" /><div className="intro__r" />
      <div className="intro__copy">
        <p className="intro__name"><Chars>{profile.name}</Chars></p>
        <span className="intro__line" />
        <span className="intro__count" aria-hidden="true">00</span>
      </div>
      <button type="button" className="intro__skip" onClick={() => { tl.current.play(); if (tl.current.time() < tl.current.labels.part) tl.current.seek('part', false) }}>Skip intro</button>
    </div>
  )
}
