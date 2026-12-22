/* Tells the page-wide gold particle field which shape to take.
   Kept outside React so scrolling never causes a re-render. */
export const dust = { shape: 'scatter', opacity: 0, front: false, ready: false, listeners: new Set() }

export function setDust(next) {
  Object.assign(dust, next)
  dust.listeners.forEach((fn) => fn(dust))
}
export const pointer = { x: 0, y: 0, active: false }
if (typeof window !== 'undefined')
  addEventListener('pointermove', (e) => {
    pointer.active = e.pointerType === 'mouse'
    pointer.x = (e.clientX / innerWidth) * 2 - 1
    pointer.y = -(e.clientY / innerHeight) * 2 + 1
  }, { passive: true })
