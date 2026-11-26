'use client';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls, PerformanceMonitor, Sparkles } from '@react-three/drei';
import { MathUtils } from 'three';
import SceneLighting from './SceneLighting';
import Turntable from './Turntable';
import SkylineModel from './SkylineModel';
import { SPIN_SECONDS } from '@/lib/constants';

// Автовращение с плавным возобновлением после ручного управления
function Spin({ reduced }: { reduced: boolean }) {
  const controls = useThree((s) => s.controls) as unknown as { autoRotate: boolean; autoRotateSpeed: number; addEventListener: (t: string, f: () => void) => void; removeEventListener: (t: string, f: () => void) => void } | null;
  const ref = useRef({ drag: false, resumeAt: 0 });
  const state = ref.current;
  useEffect(() => {
    if (!controls) return;
    controls.autoRotate = true; controls.autoRotateSpeed = 0;
    const s = () => { state.drag = true; }; const e = () => { state.drag = false; state.resumeAt = performance.now() + 1500; };
    controls.addEventListener('start', s); controls.addEventListener('end', e);
    return () => { controls.removeEventListener('start', s); controls.removeEventListener('end', e); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls]);
  useFrame((_, dt) => {
    if (!controls) return;
    const target = reduced || state.drag || performance.now() < state.resumeAt ? 0 : 60 / SPIN_SECONDS;
    controls.autoRotateSpeed = MathUtils.damp(controls.autoRotateSpeed, target, 1.5, dt);
  });
  return null;
}

export default function HeroScene({ low, dpr, reduced, paused }: { low: boolean; dpr: [number, number]; reduced: boolean; paused: boolean }) {
  const max = Math.min(dpr[1], 1.5);
  const [d, setD] = useState(max);
  return (
    <Canvas frameloop={paused ? 'never' : 'always'} dpr={d} camera={{ position: [6.2, 1.9, 7.2], fov: 32 }} gl={{ antialias: !low, powerPreference: 'high-performance' }}>
      <PerformanceMonitor onDecline={() => setD(1)} onIncline={() => setD(max)} />
      <color attach="background" args={['#090909']} />
      <fog attach="fog" args={['#090909', 12, 24]} />
      <SceneLighting low={low} />
      <Suspense fallback={null}>
        <Turntable parallax={!low && !reduced}><SkylineModel /></Turntable>
        <ContactShadows position={[0, 0.01, 0]} opacity={0.6} blur={2.4} scale={9} far={3} resolution={low ? 256 : 512} frames={120} />
      </Suspense>
      <Sparkles count={low ? 30 : 80} scale={[9, 3.5, 9]} position={[0, 1.6, 0]} size={3} speed={0.35} color="#FF4B24" />
      <OrbitControls makeDefault enablePan={false} enableZoom={false} enableDamping target={[0, -0.35, 0]} minPolarAngle={Math.PI * 0.32} maxPolarAngle={Math.PI * 0.52} />
      <Spin reduced={reduced} />
    </Canvas>
  );
}
