import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)
gsap.defaults({ ease: 'expo.out', duration: 1.1 })
ScrollTrigger.config({ ignoreMobileResize: true })

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
export const DESKTOP = '(min-width: 900px)'
export const isDesktop = () => matchMedia(DESKTOP).matches

let lenis
export function startSmoothScroll() {
  if (reduced || lenis) return
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
export const scrollLock = (on) => {
  lenis?.[on ? 'stop' : 'start']()
  document.documentElement.classList.toggle('is-locked', on)
}
export function scrollTo(target, instant = false) {
  const el = typeof target === 'string' ? document.getElementById(target) : target
  if (el == null) return
  if (instant) lenis?.resize() /* the page may have just changed height */
  if (lenis) lenis.scrollTo(el, { immediate: instant, duration: 1.6, force: true })
  else if (typeof el === 'number') window.scrollTo(0, el)
  else el.scrollIntoView()
}

export const pointer = { x: 0, y: 0 }
addEventListener('pointermove', (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = 1 - (e.clientY / innerHeight) * 2 }, { passive: true })

export { gsap, ScrollTrigger, useGSAP }
