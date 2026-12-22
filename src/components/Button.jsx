import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, finePointer, reduced } from '../lib/motion.js'
import { CV_URL, PREVIEW } from '../lib/env.js'

/* Magnetic button with a liquid fill that starts where the cursor enters. */
export default function Button({ to, href, variant = 'line', children, className = '', ...rest }) {
  const ref = useRef()
  const at = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
    return r
  }
  const events = finePointer && !reduced ? {
    onPointerEnter: at,
    onPointerMove: (e) => {
      const r = ref.current.getBoundingClientRect()
      gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.5 })
    },
    onPointerLeave: (e) => { at(e); gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.45)' }) },
  } : {}
  const Tag = to ? Link : href ? 'a' : 'button'
  return (
    <Tag ref={ref} className={`btn btn--${variant} ${className}`} data-magnet {...(to ? { to } : href ? { href } : { type: 'button' })} {...events} {...rest}>
      <span className="btn__fill" aria-hidden="true" /><span className="btn__label">{children}</span>
    </Tag>
  )
}

export function CvButton({ children = 'Download CV', ...rest }) {
  return PREVIEW ? <Button to="/cv" {...rest}>View CV</Button> : <Button href={CV_URL} download {...rest}>{children}</Button>
}
