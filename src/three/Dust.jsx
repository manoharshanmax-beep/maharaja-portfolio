import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { dust, setDust, pointer } from '../lib/dustStore.js'
import { gsap, reduced, isDesktop, scrollVelocity } from '../lib/motion.js'
import { makeShape } from './shapes.js'

const vertex = /* glsl */ `
  attribute vec3 aTo; attribute vec3 aSeed;
  uniform float uMix, uTime, uSize, uFlow; uniform vec2 uMouse;
  varying float vGlow; varying float vTone;
  void main() {
    vTone = fract(aSeed.z * 7.31);
    float m = smoothstep(0., 1., clamp(uMix * 1.45 - aSeed.x * .45, 0., 1.));
    vec3 p = mix(position, aTo, m);
    float mid = sin(m * 3.14159);
    p += mid * vec3(sin(aSeed.y * 40.), cos(aSeed.z * 40.), sin(aSeed.x * 40.)) * .7;
    p += .035 * vec3(sin(uTime * .6 + aSeed.y * 30.), cos(uTime * .5 + aSeed.z * 30.), 0.);
    p.y += uFlow * (.15 + aSeed.z * .85);
    vec2 d = p.xy - uMouse; float l = length(d);
    p.xy += normalize(d + .0001) * .5 * smoothstep(1.5, 0., l);
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (.55 + aSeed.y * aSeed.y * 1.7) * (10. / -mv.z);
    vGlow = .45 + .55 * sin(uTime * (.8 + aSeed.z * 1.6) + aSeed.x * 60.);
  }`
const fragment = /* glsl */ `
  uniform float uOpacity; varying float vGlow; varying float vTone;
  void main() {
    float d = length(gl_PointCoord - .5);
    float a = smoothstep(.5, .0, d); a *= a;
    vec3 c = vTone < .5 ? vec3(1., .56, .2) : vTone < .78 ? vec3(.36, .67, 1.) : vTone < .9 ? vec3(1., .8, .3) : vec3(1.);
    gl_FragColor = vec4(mix(c * .8, mix(c, vec3(1.), .3), vGlow), a * uOpacity * (.45 + vGlow * .55));
  }`

function Field({ count }) {
  const { viewport, gl } = useThree()
  const points = useRef()
  const view = useRef(viewport)
  view.current = viewport

  const { geometry, uniforms, material } = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const start = makeShape('scatter', count, 14, true)
    const seed = Float32Array.from({ length: count * 3 }, Math.random)
    g.setAttribute('position', new THREE.BufferAttribute(start, 3))
    g.setAttribute('aTo', new THREE.BufferAttribute(start.slice(), 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3))
    /* built by hand so these uniform objects stay the ones the shader reads */
    const m = new THREE.ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uMix: { value: 1 }, uTime: { value: 0 }, uOpacity: { value: 0 }, uFlow: { value: 0 },
        uSize: { value: 5 }, uMouse: { value: new THREE.Vector2(99, 99) },
      },
    })
    return { geometry: g, uniforms: m.uniforms, material: m }
  }, [count])

  useEffect(() => {
    let shape = 'scatter'
    const { position, aTo, aSeed } = geometry.attributes
    const morph = (name, duration) => {
      shape = name
      /* freeze wherever the grains are now, then head for the next shape */
      const mix = uniforms.uMix.value
      for (let i = 0; i < count; i++) {
        const t = Math.min(1, Math.max(0, mix * 1.45 - aSeed.array[i * 3] * 0.45))
        const m = t * t * (3 - 2 * t)
        for (let k = i * 3; k < i * 3 + 3; k++) position.array[k] += (aTo.array[k] - position.array[k]) * m
      }
      aTo.array.set(makeShape(name, count, view.current.width, isDesktop()))
      position.needsUpdate = aTo.needsUpdate = true
      gsap.fromTo(uniforms.uMix, { value: 0 }, { value: 1, duration: reduced ? 0.01 : duration, ease: 'power2.inOut', overwrite: true })
    }
    const apply = (d) => {
      if (d.shape !== shape) morph(d.shape, d.duration || 1.8)
      gsap.to(uniforms.uOpacity, { value: d.opacity, duration: 0.8, ease: 'power1.out', overwrite: true })
    }
    dust.listeners.add(apply)
    apply(dust)
    setDust({ ready: true })
    let w = innerWidth
    const onResize = () => { if (innerWidth !== w) { w = innerWidth; morph(shape, 0.8) } }
    addEventListener('resize', onResize)
    return () => { dust.listeners.delete(apply); removeEventListener('resize', onResize) }
  }, [geometry, uniforms, count])

  useFrame((_, dt) => {
    const u = uniforms
    points.current.visible = u.uOpacity.value > 0.01
    if (!reduced) u.uTime.value += Math.min(dt, 0.05)
    u.uSize.value = 4.6 * gl.getPixelRatio()
    const k = 1 - Math.exp(-dt * 6)
    const flow = THREE.MathUtils.clamp(scrollVelocity() * 0.02, -1.6, 1.6)
    u.uFlow.value += (flow - u.uFlow.value) * k
    u.uMouse.value.x += (pointer.x * view.current.width * 0.5 - u.uMouse.value.x) * k
    u.uMouse.value.y += ((pointer.active ? pointer.y * view.current.height * 0.5 : 99) - u.uMouse.value.y) * k
    points.current.rotation.y += (pointer.x * 0.06 - points.current.rotation.y) * k * 0.5
  })

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} />
}

export default function Dust() {
  const count = isDesktop() ? 9000 : 3800
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }} style={{ pointerEvents: 'none' }}>
      <Field count={count} />
    </Canvas>
  )
}
