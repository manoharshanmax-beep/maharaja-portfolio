import { Component, Suspense, useEffect, useRef, useState } from 'react'

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  render() { return this.state.failed ? this.props.fallback ?? null : this.props.children }
}

/* Loads a 3D scene only when it is near the screen, and pauses it when it is not. */
export default function Stage({ children, className = '', fallback, ...rest }) {
  const ref = useRef()
  const [near, setNear] = useState(false)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const a = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '80% 0px' })
    const b = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: '5% 0px' })
    a.observe(ref.current); b.observe(ref.current)
    return () => { a.disconnect(); b.disconnect() }
  }, [])
  return (
    <div ref={ref} className={`stage ${className}`} {...rest}>
      <Boundary fallback={fallback}>
        <Suspense fallback={<span className="stage__wait skeleton" aria-hidden="true" />}>{near && children(live)}</Suspense>
      </Boundary>
    </div>
  )
}
