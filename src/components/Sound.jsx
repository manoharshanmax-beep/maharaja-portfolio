import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

/* A quiet synthesised chord. Off until the visitor turns it on. */
export default function Sound() {
  const [on, setOn] = useState(false)
  const audio = useRef()
  const toggle = () => {
    if (!audio.current) {
      const ctx = new AudioContext()
      const out = ctx.createGain(), low = ctx.createBiquadFilter()
      out.gain.value = 0; low.type = 'lowpass'; low.frequency.value = 620
      low.connect(out).connect(ctx.destination)
      ;[110, 164.81, 220, 277.18, 329.63].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain()
        o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = i * 3 - 6
        g.gain.value = 0.16 / (i + 1); lfo.frequency.value = 0.05 + i * 0.023; depth.gain.value = 0.07 / (i + 1)
        lfo.connect(depth).connect(g.gain); o.connect(g).connect(low); o.start(); lfo.start()
      })
      audio.current = { ctx, out }
    }
    const { ctx, out } = audio.current
    ctx.resume()
    out.gain.setTargetAtTime(on ? 0 : 0.35, ctx.currentTime, 0.8)
    setOn(!on)
  }
  useEffect(() => () => { audio.current?.ctx.close() }, [])
  return <button type="button" className="icon-btn" aria-pressed={on} aria-label={on ? 'Turn ambient sound off' : 'Turn ambient sound on'} onClick={toggle}>{on ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
}
