/* Target positions for the gold dust. Each returns a Float32Array of xyz. */
const TAU = Math.PI * 2
const rnd = (a = 1, b = 0) => b + Math.random() * (a - b)

const fill = (n, fn) => {
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) out.set(fn(i, n), i * 3)
  return out
}
const place = (arr, { x = 0, y = 0, z = 0, s = 1, rx = 0, ry = 0, rz = 0 }) => {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)]
  for (let i = 0; i < arr.length; i += 3) {
    let [a, b, c] = [arr[i] * s, arr[i + 1] * s, arr[i + 2] * s]
    ;[b, c] = [b * cx - c * sx, b * sx + c * cx]
    ;[a, c] = [a * cy + c * sy, -a * sy + c * cy]
    ;[a, b] = [a * cz - b * sz, a * sz + b * cz]
    arr[i] = a + x
    arr[i + 1] = b + y
    arr[i + 2] = c + z
  }
  return arr
}

const scatter = (n, w) => fill(n, () => [rnd(w * 0.75, -w * 0.75), rnd(5.5, -5.5), rnd(2, -5)])

const book = (n) =>
  fill(n, (i) => {
    const side = i % 2 ? 1 : -1
    const roll = Math.random()
    const layer = Math.floor(Math.random() * 5)
    let u = Math.random()
    let v = rnd(1, -1)
    if (roll < 0.62) {
      v = -0.86 + Math.round(Math.random() * 13) * (1.72 / 13) /* lines of text */
      u = 0.1 + u * (0.8 - (Math.round(v * 40) % 3) * 0.07)
    } else if (roll < 0.78) v = v > 0 ? 1 : -1
    else if (roll < 0.86) u = 1
    const lift = 0.62 * Math.sin(Math.PI * Math.pow(u, 0.62)) * (1 - 0.25 * u)
    return [side * u * 2.35, lift - (roll < 0.62 ? 0 : layer * 0.055) + rnd(0.02, -0.02), -v * 1.55]
  })

const emblem = (n) =>
  fill(n, (i) => {
    const r = i / n
    const j = () => rnd(0.018, -0.018)
    if (r < 0.26) { const a = rnd(TAU); return [Math.cos(a) * 2.3 + j(), Math.sin(a) * 2.3 + j(), j()] }
    if (r < 0.38) { const a = rnd(TAU); return [Math.cos(a) * 2.08 + j(), Math.sin(a) * 2.08 + j(), j()] }
    if (r < 0.46) { const a = (Math.floor(rnd(72)) / 72) * TAU; const q = rnd(2.26, 2.12); return [Math.cos(a) * q, Math.sin(a) * q, 0] }
    if (r < 0.62) {
      /* laurel: leaves along two arcs */
      const side = Math.random() < 0.5 ? 1 : -1
      const k = Math.floor(rnd(9))
      const a = -Math.PI / 2 + side * (0.28 + k * 0.2)
      const t = rnd(1), w = Math.sin(Math.PI * t) * 0.09 * rnd(1, -1), dir = a + side * 0.75
      const bx = Math.cos(a) * 1.62, by = Math.sin(a) * 1.62
      return [bx + Math.cos(dir) * t * 0.42 - Math.sin(dir) * w, by + Math.sin(dir) * t * 0.42 + Math.cos(dir) * w, 0]
    }
    /* the rupee sign: two bars, a bowl and a leg */
    const w = () => rnd(0.085, -0.085), t = Math.random()
    if (r < 0.7) return [-0.68 + t * 1.36, 0.92 + w(), j()]
    if (r < 0.78) return [-0.68 + t * 1.36, 0.44 + w(), j()]
    if (r < 0.9) { const a = Math.PI / 2 - t * Math.PI; const q = 0.48 + w(); return [-0.02 + Math.cos(a) * q * 1.05, 0.44 + Math.sin(a) * q, j()] }
    if (r < 0.93) return [-0.68 + t * 0.7, -0.04 + w(), j()]
    return [-0.5 + t * 0.98 + w(), -0.04 - t * 1.05, j()]
  })

const halo = (n, w) =>
  fill(n, (i) => {
    if (i % 5 === 0) return [rnd(w * 0.7, -w * 0.7), rnd(5, -5), rnd(1, -5)]
    const a = rnd(TAU)
    const band = i % 3
    const r = [3.05, 3.5, 4.25][band] + (Math.random() + Math.random() - 1) * [0.12, 0.3, 0.6][band]
    return [Math.cos(a) * r, Math.sin(a) * r, rnd(0.5, -0.5) - 1]
  })

/* A rising bar chart, one column per qualification. */
const bars = (n) =>
  fill(n, (i) => {
    const k = i % 6, h = 1.2 + k * 1.25
    const edge = Math.random() < 0.6
    const x = edge ? (Math.random() < 0.5 ? 0.36 : -0.36) : rnd(0.36, -0.36)
    return [-3 + k * 1.15 + x, -4.2 + (edge ? rnd(h) : Math.random() < 0.6 ? h : rnd(h)), rnd(0.36, -0.36)]
  })

const wave = (n, w) =>
  fill(n, () => {
    const x = rnd(w * 0.85, -w * 0.85), z = rnd(3, -9)
    return [x, -3 + Math.sin(x * 0.8) * 0.35 + Math.cos(z * 0.9 + x * 0.3) * 0.4, z]
  })

export function makeShape(name, n, viewW, desktop) {
  const right = desktop ? viewW * 0.235 : 0
  switch (name) {
    case 'book': return place(book(n), { y: desktop ? 0.55 : 0.7, s: Math.min(1, viewW / 6), rx: 0.78 })
    case 'emblem': return place(emblem(n), { y: 0.95, s: Math.min(0.92, viewW / 6) })
    case 'halo': return place(halo(n, viewW), { x: right, y: desktop ? 0 : 1.2, s: desktop ? 1 : 0.62 })
    case 'bars': return place(bars(n), { x: desktop ? viewW * 0.16 : 0, y: desktop ? 0 : 0.6, z: -2, s: desktop ? 1.15 : 0.7, ry: -0.35 })
    case 'wave': return wave(n, viewW)
    default: return scatter(n, viewW)
  }
}
