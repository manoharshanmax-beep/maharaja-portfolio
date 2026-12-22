import { useRef } from 'react'
import full from '../assets/portrait-1122.webp'
import small from '../assets/portrait-640.webp'
import Section from '../components/Section.jsx'
import Tilt from '../components/Tilt.jsx'
import { Counter, Heading, Words } from '../components/Text.jsx'
import { profile, stats } from '../data/profile.js'
import { gsap, useGSAP, reduced, finePointer } from '../lib/motion.js'

export default function About() {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.fromTo('.about__photo', { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.about__photo', start: 'top 92%', end: 'top 30%', scrub: 0.5 } })
    gsap.fromTo('.about__photo img', { yPercent: -7, scale: 1.22 }, { yPercent: 5, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.about__photo', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.from('.about__skills li', { xPercent: 12, opacity: 0, stagger: 0.07, scrollTrigger: { trigger: '.about__skills', start: 'top 82%' } })
    gsap.from('.stat', { y: 70, opacity: 0, stagger: 0.08, clearProps: 'transform,opacity', scrollTrigger: { trigger: '.stats', start: 'top 84%' } })
  }, { scope: ref })
  const warp = (v) => finePointer && !reduced && gsap.to('#warp-map', { attr: { scale: v }, duration: 0.7, ease: 'power2.out' })
  return (
    <Section id="about" tone="light" className="about">
      <div ref={ref}>
        <svg width="0" height="0" className="defs" aria-hidden="true"><filter id="warp"><feTurbulence type="fractalNoise" baseFrequency=".008 .014" numOctaves="2" seed="4" /><feDisplacementMap id="warp-map" in="SourceGraphic" scale="0" /></filter></svg>
        <Heading id="about-title" lines={['Beyond the', 'Classroom.']} className="about__h" />
        <div className="about__grid">
          <figure className="about__photo" onPointerEnter={() => { warp(26); gsap.delayedCall(0.35, warp, [0]) }}>
            <img src={full} srcSet={`${small} 640w, ${full} 1122w`} sizes="(min-width: 900px) 42vw, 92vw" width="1122" height="1402" loading="lazy" alt="Dr. M. Maharaja, studio portrait" />
          </figure>
          <div className="about__text">
            <Words className="about__lead">{profile.description}</Words>
            <p className="about__now">{profile.designation} of {profile.specialisation}, {profile.institution}, {profile.city}.</p>
            <ul className="about__skills">{profile.expertise.map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
        </div>
        <ul className="stats" aria-label="Academic statistics">
          {stats.map((s, i) => (
            <li key={s.label} className={`stat stat--${i}`}>
              <Tilt className="stat__in"><strong><Counter {...s} /></strong><span>{s.label}</span></Tilt>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
