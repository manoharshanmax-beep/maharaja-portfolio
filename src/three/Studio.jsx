import { Environment, Lightformer } from '@react-three/drei'

/* Softbox reflections for gold and foil, generated locally. */
export default function Studio({ warm = 1 }) {
  return (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={['#0b1a44']} />
      <Lightformer intensity={5 * warm} color="#ffffff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
      <Lightformer intensity={3} color="#ffffff" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 1.2, 1]} />
      <Lightformer intensity={2.4} color="#ffb066" position={[6, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 1, 1]} />
      <Lightformer intensity={1.2} color="#5f9dff" position={[0, -3, 6]} scale={[8, 1, 1]} />
    </Environment>
  )
}
