import { Fragment, useRef } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'

/* Characters rise into place. Screen readers get the plain text. */
export function Chars({ children, className = '' }) {
  return (
    <span className={`chars ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((w, i) => (
          <Fragment key={i}>{i > 0 && ' '}<span className="chars__word">{[...w].map((c, j) => <span className="chars__c" key={j}><i>{c}</i></span>)}</span></Fragment>
        ))}
      </span>
    </span>
  )
}

export function Heading({ as: Tag = 'h2', lines, className = '', ...rest }) {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.from(ref.current.querySelectorAll('.chars__c i'), {
      yPercent: 115, rotate: 7, duration: 1.2, stagger: 0.022,
      scrollTrigger: { trigger: ref.current, start: 'top 86%' },
    })
  }, { scope: ref })
  return <Tag ref={ref} className={`display ${className}`} {...rest}>{lines.map((l, i) => <Fragment key={l}>{i > 0 && ' '}<Chars className="line">{l}</Chars></Fragment>)}</Tag>
}

/* Words brighten as the reader scrolls past them. */
export function Words({ children, className = '' }) {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    gsap.fromTo(ref.current.children, { opacity: 0.2 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 62%', scrub: 0.4 },
    })
  }, { scope: ref })
  return <p ref={ref} className={className}>{children.split(' ').map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span>{w}</span></Fragment>)}</p>
}

const GLYPHS = 'ΣμσβχρπλΔ∂√∞≈≠%₹'
export function Scramble({ children, className = '' }) {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    const text = children
    const p = { v: 0 }
    gsap.to(p, {
      v: text.length, duration: 1.1, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 90%' },
      onUpdate: () => {
        const n = Math.floor(p.v)
        ref.current.textContent = text.slice(0, n) + [...text.slice(n, n + 4)].map((c) => (c === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('') + text.slice(n + 4).replace(/\S/g, '\u2007')
      },
      onComplete: () => { ref.current.textContent = text },
    })
  }, { scope: ref })
  return <span className={className} aria-label={children} role="text"><span ref={ref} aria-hidden="true">{children}</span></span>
}

export function Counter({ value, pad = 1, plus }) {
  const ref = useRef()
  const show = (v) => `${String(Math.round(v)).padStart(pad, '0')}${plus ? '+' : ''}`
  useGSAP(() => {
    if (reduced) return
    const p = { v: 0 }
    gsap.to(p, { v: value, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 92%' }, onStart: () => { ref.current.textContent = show(0) }, onUpdate: () => { ref.current.textContent = show(p.v) } })
  }, { scope: ref })
  return <span ref={ref}>{show(value)}</span>
}
