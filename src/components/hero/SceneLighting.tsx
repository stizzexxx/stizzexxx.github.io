'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import type { Group } from 'three';
export default function SceneLighting({ low }: { low: boolean }) {
  const g = useRef<Group>(null);
  // свет проявляется за ~3 секунды после монтирования сцены
  useFrame(({ clock }) => { if (g.current) g.current.scale.setScalar(Math.min(1, clock.elapsedTime / 3) || 0.001); });
  return (
    <>
      <ambientLight intensity={0.15} />
      <group ref={g}>
        <directionalLight position={[3, 8, 4]} intensity={2.2} />
        <spotLight position={[-5, 3, -6]} angle={0.6} penumbra={1} intensity={900} color="#FF4B24" />
        <pointLight position={[5, 2, 5]} intensity={25} color="#6f8fb8" />
        <pointLight position={[0, 0.2, 3.9]} intensity={14} color="#FF4B24" />
        <pointLight position={[0, 0.2, -3.9]} intensity={14} color="#FF4B24" />
      </group>
      {!low && <Environment preset="warehouse" environmentIntensity={0.35} />}
    </>
  );
}
