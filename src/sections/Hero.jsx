import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, stats } from '../data/profile.js'
import { gsap, useGSAP, reduced, finePointer, DESKTOP, scrollTo } from '../lib/motion.js'
import Img from '../components/Img.jsx'
import DotField from '../components/DotField.jsx'
import Button, { CvButton } from '../components/Button.jsx'

const chips = stats.slice(1, 4)

function RotatingTitle() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.titles.length), 2400)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="hero__role">
      <span className="sr-only">{profile.titles.join(', ')}</span>
      <span aria-hidden="true" className="hero__role-win">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={i} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>{profile.titles[i]}</motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}

export default function Hero({ play }) {
  const ref = useRef()
  useGSAP(() => {
    if (!play || reduced) return
    gsap.timeline()
      .from('.hero__name i', { yPercent: 115, rotate: 6, stagger: 0.035, duration: 1.1 }, 0.1)
      .from('.hero__disc', { scale: 0, duration: 1.3, ease: 'back.out(1.3)' }, 0.2)
      .from('.hero__me', { y: 90, opacity: 0, duration: 1.2 }, 0.35)
      .fromTo('.hero__line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }, 0.3)
      .from('.hero__area', { opacity: 0, y: 60, duration: 1.4 }, 0.6)
      .from('.hero__in', { y: 30, opacity: 0, stagger: 0.09, duration: 0.9 }, 0.6)
      .from('.chip', { scale: 0.4, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'back.out(1.8)' }, 1)
    gsap.utils.toArray('.chip__in').forEach((c, i) => gsap.to(c, { y: i % 2 ? 7 : -7, duration: 2.6 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }))
    gsap.matchMedia().add(DESKTOP, () => {
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 0.4 } })
        .to('.hero__name', { xPercent: -14 }, 0)
        .to('.hero__shift', { y: 90 }, 0)
        .to('.hero__disc-wrap', { scale: 1.5 }, 0)
        .to('.chip', { y: (i) => -60 - i * 50 }, 0)
    })
  }, { scope: ref, dependencies: [play] })

  /* layers lean towards the cursor */
  useEffect(() => {
    if (!finePointer || reduced) return
    const layers = [...ref.current.querySelectorAll('[data-depth]')].map((el) => [gsap.quickTo(el, 'x', { duration: 0.9 }), +el.dataset.depth])
    const f = (e) => layers.forEach(([to, d]) => to((e.clientX / innerWidth - 0.5) * d))
    addEventListener('pointermove', f, { passive: true })
    return () => removeEventListener('pointermove', f)
  }, [])

  return (
    <section id="home" ref={ref} className="hero" aria-labelledby="home-title">
      <DotField />
      <svg className="hero__chart" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
        <path className="hero__area" d="M0 340C160 320 240 250 400 262S640 330 780 232s260-60 380-120S1360 30 1440 20V420H0Z" />
        <path className="hero__line" pathLength="1" d="M0 340C160 320 240 250 400 262S640 330 780 232s260-60 380-120S1360 30 1440 20" />
      </svg>
      <h1 id="home-title" className="hero__name" aria-label={profile.name}>
        {profile.name.split(' ').map((w, i) => <span key={i} className="hero__word" aria-hidden="true">{[...w].map((c, j) => <span key={j}><i>{c}</i></span>)}</span>)}
      </h1>
      <div className="hero__grid">
        <div className="hero__left">
          <p className="hero__quals hero__in">{profile.qualifications.join('  ')}</p>
          <div className="hero__in"><RotatingTitle /></div>
          <p className="hero__desc hero__in">{profile.description}</p>
          <div className="hero__cta hero__in">
            <Button variant="blue" onClick={() => scrollTo('about')}>Explore my journey</Button>
            <CvButton variant="line" />
          </div>
        </div>
        <div className="hero__stage">
          <div className="hero__disc-wrap" data-depth="-30"><span className="hero__disc" /><span className="hero__ring" /></div>
          <div className="hero__shift"><div className="hero__me" data-depth="18"><Img name="hero" eager className="img--cut" sizes="(min-width: 900px) 40vw, 86vw" alt="Dr. M. Maharaja in a dark blazer and cream shirt" /></div></div>
        </div>
        <div className="hero__right">
          <p className="hero__tag hero__in">{profile.tagline.map((t) => <span key={t}>{t} </span>)}</p>
          <ul className="hero__chips">{chips.map((s) => <li key={s.label} className="chip"><div className="chip__in"><b>{s.value}{s.plus && '+'}</b>{s.label}</div></li>)}</ul>
          <button type="button" className="hero__touch hero__in" onClick={() => scrollTo('contact')}>Get in touch</button>
        </div>
      </div>
    </section>
  )
}
