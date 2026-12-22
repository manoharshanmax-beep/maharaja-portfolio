import { Environment, Lightformer } from '@react-three/drei'

/* Soft daylight reflections, generated locally. */
export default function Studio() {
  return (
    <Environment resolution={128} frames={1} environmentIntensity={0.55}>
      <color attach="background" args={['#dcebfa']} />
      <Lightformer intensity={3} color="#ffffff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
      <Lightformer intensity={2.4} color="#ffffff" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 1.2, 1]} />
      <Lightformer intensity={1.6} color="#6db8f8" position={[6, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 1.5, 1]} />
    </Environment>
  )
}
