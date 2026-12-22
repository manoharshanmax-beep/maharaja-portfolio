import * as THREE from 'three'

const wrap = (c, text, max) => {
  const lines = []
  let line = ''
  for (const w of text.split(' ')) {
    if (line && c.measureText(`${line} ${w}`).width > max) { lines.push(line); line = w } else line = line ? `${line} ${w}` : w
  }
  return [...lines, line]
}
const texture = (w, h, draw) => {
  const cv = Object.assign(document.createElement('canvas'), { width: w, height: h })
  draw(cv.getContext('2d'))
  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

export const coverTexture = (b) =>
  texture(720, 1040, (c) => {
    c.fillStyle = b.colour; c.fillRect(0, 0, 720, 1040)
    const g = c.createRadialGradient(480, 260, 20, 420, 420, 820)
    g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(0,0,0,.3)')
    c.fillStyle = g; c.fillRect(0, 0, 720, 1040)
    c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(38, 0, 5, 1040)
    c.strokeStyle = c.fillStyle = b.foil
    c.lineWidth = 3; c.strokeRect(78, 40, 602, 960)
    c.lineWidth = 1; c.strokeRect(90, 52, 578, 936)
    /* a different foil motif for each title */
    c.save(); c.translate(379, 760); c.lineWidth = 2.2
    if (b.id === 'business-organisation') {
      for (let i = 0; i < 9; i++) { const h = 30 + i * 19; c.strokeRect(-198 + i * 44, 130 - h, 30, h) }
    } else if (b.id === 'tourism-industry') {
      for (let i = -3; i <= 3; i++) { c.beginPath(); c.ellipse(0, 20, Math.abs(i) * 43 + 1, 132, 0, 0, 7); c.stroke(); const y = i * 38, r = Math.sqrt(1 - (y / 132) ** 2) * 129; c.beginPath(); c.moveTo(-r, y + 20); c.lineTo(r, y + 20); c.stroke() }
    } else {
      for (let i = 0; i < 7; i++) { c.beginPath(); for (let x = -210; x <= 210; x += 6) c.lineTo(x, 100 - i * 25 - Math.pow((x + 210) / 420, 1.6 + i * 0.35) * (60 + i * 9)); c.stroke() }
    }
    c.restore()
    let size = 78
    c.textBaseline = 'alphabetic'
    let lines
    do { size -= 4; c.font = `600 ${size}px "Playfair Display Variable", Georgia, serif`; lines = wrap(c, b.title, 500) } while (lines.length * size * 1.1 > 420 || lines.some((l) => c.measureText(l).width > 505))
    lines.forEach((l, i) => c.fillText(l, 126, 160 + i * size * 1.12))
    c.font = '500 27px "Space Grotesk Variable", sans-serif'
    c.fillText('Dr. M. Maharaja', 126, 950)
  })

export const spineTexture = (b) =>
  texture(130, 1040, (c) => {
    c.fillStyle = b.colour; c.fillRect(0, 0, 130, 1040)
    c.fillStyle = b.foil; c.fillRect(0, 60, 130, 3); c.fillRect(0, 975, 130, 3)
    c.translate(65, 95); c.rotate(Math.PI / 2); c.textBaseline = 'middle'
    let s = 50
    do c.font = `600 ${--s}px "Playfair Display Variable", Georgia, serif`; while (c.measureText(b.title).width > 850)
    c.fillText(b.title, 0, 0)
  })

export const titlePageTexture = (b) =>
  texture(720, 1040, (c) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, 720, 1040)
    c.fillStyle = '#0b1f52'; c.textAlign = 'center'
    c.font = '500 25px "Space Grotesk Variable", sans-serif'; c.fillText(b.kind, 360, 170)
    c.font = '600 54px "Playfair Display Variable", Georgia, serif'
    const l = wrap(c, b.title, 560); l.forEach((t, i) => c.fillText(t, 360, 300 + i * 66))
    c.fillStyle = '#ff7a1a'; c.fillRect(310, 320 + l.length * 66, 100, 2)
    c.fillStyle = '#0b1f52'; c.font = 'italic 500 38px "Cormorant Garamond Variable", Georgia, serif'
    c.fillText('Dr. M. Maharaja', 360, 400 + l.length * 66)
    c.font = '500 25px "Space Grotesk Variable", sans-serif'
    if (b.publisher) c.fillText(b.publisher, 360, 880)
    c.fillText(`ISBN ${b.isbn}`, 360, 925)
  })

export const pageEdgeTexture = () => {
  const t = texture(64, 256, (c) => {
    c.fillStyle = '#efe5cf'; c.fillRect(0, 0, 64, 256)
    for (let x = 0; x < 64; x += 2) { c.fillStyle = `rgba(110,85,45,${0.08 + Math.random() * 0.22})`; c.fillRect(x, 0, 1, 256) }
  })
  return t
}
