import { useRef, useState, useEffect } from 'react'

const at = (name, ext) => [480, 800, 1122].map((w) => `${import.meta.env.BASE_URL}img/${name}-${w}.${ext} ${w}w`).join(', ')

/* A photo with a shimmering skeleton until it has loaded. Sizes live in public/img. */
export default function Img({ name, alt, sizes, eager, className = '' }) {
  const [ready, setReady] = useState(false)
  const img = useRef()
  useEffect(() => { if (img.current.complete && img.current.naturalWidth) setReady(true) }, [])
  return (
    <span className={`img ${ready ? 'is-ready' : ''} ${className}`}>
      <span className="img__bone skeleton" aria-hidden="true" />
      <picture>
        <source type="image/avif" srcSet={at(name, 'avif')} sizes={sizes} />
        <img ref={img} src={`${import.meta.env.BASE_URL}img/${name}-800.webp`} srcSet={at(name, 'webp')} sizes={sizes} width="1122" height="1402" alt={alt}
          loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" onLoad={() => setReady(true)} onError={() => setReady(true)} />
      </picture>
    </span>
  )
}
