import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, stats } from '../data/profile.js'
import { gsap, useGSAP, ScrollTrigger, reduced, finePointer, DESKTOP, scrollTo } from '../lib/motion.js'
import { setDust } from '../lib/dustStore.js'
import Img from '../components/Img.jsx'
import { Chars } from '../components/Text.jsx'
import Button, { CvButton } from '../components/Button.jsx'

const SYMBOLS = [['Σ', 4, 20, 1.4], ['χ²', 88, 16, 0.9], ['β', 93, 52, 1.6], ['σ', 10, 62, 0.8], ['₹', 80, 82, 1.2], ['Dr', 0, 42, 1.1], ['μ', 70, 5, 0.7], ['Cr', 97, 33, 0.9], ['↗', 18, 6, 1]]
const cut = `${import.meta.env.BASE_URL}img/hero-800.webp`
const BARS = [22, 34, 30, 48, 58, 74, 92]
const RINGS = [[330, 74, -16, 15], [385, 104, 11, 21], [292, 128, -38, 27]]

function RotatingTitle() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.titles.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="hero__title">
      <span className="sr-only">{profile.titles.join(', ')}</span>
      <span aria-hidden="true" className="hero__title-win">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={i} initial={{ y: '105%', rotateX: -70 }} animate={{ y: 0, rotateX: 0 }} exit={{ y: '-105%', rotateX: 70 }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>{profile.titles[i]}</motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}

function Orbits({ front }) {
  return (
    <svg className={`orbits ${front ? 'orbits--front' : ''}`} viewBox="-440 -440 880 880" aria-hidden="true">
      {front && <defs><clipPath id="near"><rect x="-440" y="0" width="880" height="440" /></clipPath></defs>}
      {RINGS.map(([rx, ry, rot, d]) => (
        <g key={rx} transform={`rotate(${rot})`} clipPath={front ? 'url(#near)' : undefined}>
          <ellipse rx={rx} ry={ry} className="orbits__track" />
          <ellipse rx={rx} ry={ry} pathLength="100" className="orbits__beam" style={{ animationDuration: `${d}s` }} />
        </g>
      ))}
    </svg>
  )
}

export default function Hero({ play }) {
  const ref = useRef()

  useGSAP(() => {
    if (!play) return
    const enter = () => setDust({ shape: 'halo', opacity: 0.8, duration: 2 })
    enter()
    ScrollTrigger.create({ trigger: ref.current, start: 'top top', end: 'bottom 60%', onEnterBack: enter })
    if (reduced) return
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .fromTo('.hero__portrait', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(-10% -10% 0% -10%)', duration: 1.9, ease: 'expo.inOut' }, 0)
      .from('.hero__portrait img', { scale: 1.16, duration: 2.4 }, 0.3)
      .from('.hero__beam', { opacity: 0, scale: 0.6, duration: 1.8 }, 0.5)
      .from('.hero__bars i', { scaleY: 0, stagger: 0.09, duration: 1.3, ease: 'back.out(1.3)' }, 0.5)
      .from('.hero__h .chars__c i', { yPercent: 118, rotate: 8, stagger: 0.045, duration: 1.4 }, 0.45)
      .from('.hero__fade', { y: 26, opacity: 0, stagger: 0.09, duration: 1.1 }, 1)
      .from('.orbits', { opacity: 0, scale: 0.8, transformOrigin: '50% 50%', duration: 1.8 }, 0.9)
      .from('.hero__sym', { opacity: 0, scale: 0, stagger: 0.06, duration: 1.2 }, 1.2)
    gsap.utils.toArray('.hero__sym i').forEach((el, i) => gsap.to(el, { y: i % 2 ? 22 : -22, rotate: i % 2 ? 12 : -10, duration: 3.4 + i * 0.35, yoyo: true, repeat: -1, ease: 'sine.inOut' }))

    /* scroll: the name expands, the portrait drifts, About takes over */
    gsap.matchMedia().add(DESKTOP, () => {
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: document.getElementById('about'), start: 'top bottom', end: 'top top', scrub: 0.5 } })
        .to('.hero__h', { scale: 1.42, transformOrigin: '0% 60%', x: '-1vw' }, 0)
        .to('.hero__p2', { y: -60, opacity: 0, duration: 0.3 }, 0)
        .to('.hero__stage', { yPercent: -9, scale: 1.1 }, 0)
        .to('.hero__ghost', { xPercent: -26 }, 0)
    })
  }, { scope: ref, dependencies: [play] })

  /* cursor depth: each layer moves by its own amount */
  useEffect(() => {
    if (!finePointer || reduced) return
    const layers = [...ref.current.querySelectorAll('[data-depth]')].map((el) => {
      const d = +el.dataset.depth
      return [gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3' }), gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3' }), d]
    })
    const f = (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5
      layers.forEach(([qx, qy, d]) => { qx(x * d); qy(y * d) })
      ref.current.style.setProperty('--lx', `${(e.clientX / innerWidth) * 100}%`)
      ref.current.style.setProperty('--ly', `${(e.clientY / innerHeight) * 100}%`)
    }
    addEventListener('pointermove', f, { passive: true })
    return () => removeEventListener('pointermove', f)
  }, [])

  return (
    <section id="home" ref={ref} className={`hero ${play ? '' : 'is-waiting'}`} aria-labelledby="home-title">
      <div className="hero__ghost" aria-hidden="true">COMMERCE</div>
      <div className="hero__stage">
        <div className="hero__beam" data-depth="-14" />
        <div className="hero__bars" data-depth="-34" aria-hidden="true">{BARS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
        <div data-depth="-22" className="hero__layer"><Orbits /></div>
        <div className="hero__layer" data-depth="16">
          <div className="hero__portrait">
<Img name="hero" eager className="img--cut" sizes="(min-width: 900px) 48vw, 90vw" alt="Portrait of Dr. M. Maharaja in a dark blazer and cream shirt" />
            <span className="hero__glint" style={{ maskImage: `url(${cut})`, WebkitMaskImage: `url(${cut})` }} />
          </div>
        </div>
        <div data-depth="34" className="hero__layer"><Orbits front /></div>
        {SYMBOLS.map(([s, x, y, d]) => <span key={s} className="hero__sym" data-depth={d * 46} style={{ left: `${x}%`, top: `${y}%`, fontSize: `${1 + d * 0.95}rem` }} aria-hidden="true"><i>{s}</i></span>)}
      </div>
      <div className="hero__shade" />
      <div className="hero__copy">
        <p className="hero__roles hero__fade hero__p2">{profile.roles.map((r) => <span key={r}>{r}</span>)}</p>
        <h1 id="home-title" className="hero__h"><Chars className="line">DR. M.</Chars> <Chars className="line">MAHARAJA</Chars></h1>
        <div className="hero__p2">
          <p className="hero__quals hero__fade">{profile.qualifications.join('  ')}</p>
          <div className="hero__fade"><RotatingTitle /></div>
          <p className="hero__tagline hero__fade">{profile.tagline.map((t) => <span key={t}>{t} </span>)}</p>
          <p className="hero__desc hero__fade">{profile.description}</p>
          <div className="hero__cta hero__fade">
            <Button variant="gold" onClick={() => scrollTo('about')}>Explore my journey</Button>
            <CvButton />
            <Button variant="text" onClick={() => scrollTo('contact')}>Get in touch</Button>
          </div>
        </div>
      </div>
      <div className="ticker" aria-hidden="true">{[0, 1].map((k) => <ul key={k}>{stats.map((t) => <li key={t.label}><b>▲ {t.value}{t.plus && '+'}</b>{t.label}</li>)}</ul>)}</div>
      <button type="button" className="hero__scroll hero__fade" onClick={() => scrollTo('about')}><span>Scroll</span><i aria-hidden="true" /></button>
    </section>
  )
}
