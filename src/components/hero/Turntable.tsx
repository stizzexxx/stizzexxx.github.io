'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, Mesh, MeshBasicMaterial } from 'three';
export default function Turntable({ children, parallax }: { children: React.ReactNode; parallax: boolean }) {
  const rings = useRef<Group>(null);
  const root = useRef<Group>(null);
  const glow = useRef<Mesh>(null);
  useFrame((s, dt) => {
    if (rings.current) rings.current.rotation.y -= dt * 0.12;
    const k = Math.min(1, s.clock.elapsedTime / 3.2);
    if (root.current) root.current.position.y = -1.4 * Math.pow(1 - k, 3); // сцена поднимается из темноты
    if (glow.current) (glow.current.material as MeshBasicMaterial).opacity = 0.5 + 0.2 * Math.sin(s.clock.elapsedTime * 2.2);
    if (root.current && parallax) {
      root.current.rotation.x += (s.pointer.y * 0.02 - root.current.rotation.x) * 0.05;
      root.current.rotation.z += (s.pointer.x * 0.02 - root.current.rotation.z) * 0.05;
    }
  });
  return (
    <group ref={root}>
      <mesh position={[0, -0.12, 0]} receiveShadow><cylinderGeometry args={[3.6, 3.7, 0.24, 96]} /><meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.35} /></mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[3.35, 3.4, 128]} /><meshBasicMaterial color="#FF4B24" /></mesh>
      <group ref={rings}>
        {[2.8, 2.2, 1.6].map((r, i) => (
          <mesh key={r} position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[r, r + 0.03 + i * 0.01, 96, 1, 0, i === 1 ? Math.PI * 1.5 : Math.PI * 2]} /><meshStandardMaterial color="#E7E5DF" metalness={0.8} roughness={0.5} /></mesh>
        ))}
      </group>
      <mesh ref={glow} position={[0, -0.26, 0]}><cylinderGeometry args={[3.2, 3.2, 0.06, 64]} /><meshBasicMaterial color="#FF4B24" transparent opacity={0.55} /></mesh>
      {children}
    </group>
  );
}
