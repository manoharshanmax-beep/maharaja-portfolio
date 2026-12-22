import { useRef } from 'react'
import Section from '../components/Section.jsx'
import Img from '../components/Img.jsx'
import { Counter, Heading, Words } from '../components/Text.jsx'
import { profile, stats } from '../data/profile.js'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

export default function About() {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.fromTo('.about__photo', { clipPath: 'inset(18% 22% 18% 22% round 300px)' }, { clipPath: 'inset(0% 0% 0% 0% round 36px)', ease: 'none', scrollTrigger: { trigger: '.about__photo', start: 'top 95%', end: 'top 35%', scrub: 0.5 } })
    gsap.fromTo('.about__photo img', { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.about__photo', start: 'top bottom', end: 'bottom 60%', scrub: true } })
  }, { scope: ref })
  return (
    <Section id="about" className="about">
      <div ref={ref} className="about__grid">
        <figure className="about__photo"><Img name="portrait" sizes="(min-width: 900px) 40vw, 92vw" alt="Dr. M. Maharaja, studio portrait" /></figure>
        <div className="about__text">
          <Heading id="about-title" lines={['Beyond the', 'Classroom.']} />
          <Words className="about__lead">{profile.description}</Words>
          <p className="about__now" data-rise>{profile.designation} of {profile.specialisation}, {profile.institution}, {profile.city}.</p>
          <ul className="tags">{profile.expertise.map((e) => <li key={e} data-rise>{e}</li>)}</ul>
        </div>
      </div>
      <ul className="stats" aria-label="Academic statistics">
        {stats.map((s, i) => <li key={s.label} className={`stat stat--${i}`} data-rise><strong><Counter {...s} /></strong><span>{s.label}</span></li>)}
      </ul>
    </Section>
  )
}
