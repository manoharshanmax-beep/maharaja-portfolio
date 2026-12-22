import { Fragment, useRef } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

/* Each word rises out of its own line. */
export function Heading({ as: Tag = 'h2', lines, className = '', ...rest }) {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.from(ref.current.querySelectorAll('.word i'), { yPercent: 118, rotate: 4, duration: 1.1, stagger: 0.07, scrollTrigger: { trigger: ref.current, start: 'top 88%' } })
  }, { scope: ref })
  return (
    <Tag ref={ref} className={`display ${className}`} {...rest}>
      {lines.map((l, i) => <Fragment key={l}>{i > 0 && ' '}<span className="line">{l.split(' ').map((w, j) => <Fragment key={j}>{j > 0 && ' '}<span className="word"><i>{w}</i></span></Fragment>)}</span></Fragment>)}
    </Tag>
  )
}

/* Words fill with colour as the reader scrolls past them. */
export function Words({ children, className = '' }) {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.fromTo(ref.current.children, { opacity: 0.22 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 60%', scrub: 0.4 } })
  }, { scope: ref })
  return <p ref={ref} className={className}>{children.split(' ').map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span>{w}</span></Fragment>)}</p>
}

export function Counter({ value, pad = 1, plus }) {
  const ref = useRef()
  const show = (v) => `${String(Math.round(v)).padStart(pad, '0')}${plus ? '+' : ''}`
  useGSAP(() => {
    if (reduced) return
    const p = { v: 0 }
    gsap.to(p, { v: value, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 94%' }, onStart: () => { ref.current.textContent = show(0) }, onUpdate: () => { ref.current.textContent = show(p.v) } })
  }, { scope: ref })
  return <span ref={ref}>{show(value)}</span>
}
