'use client';
import { useEffect, useMemo, useState } from 'react';
import { Html, useGLTF } from '@react-three/drei';
import { Box3, Group, Vector3 } from 'three';
import type { Mesh } from 'three';
import { MODEL_LENGTH, MODEL_URL, MODEL_Y } from '@/lib/constants';

function Model() {
  const { scene } = useGLTF(MODEL_URL);
  // Автоподгонка: ось длины вдоль X/Z, центр по подиуму, колёса на уровне платформы, длина = MODEL_LENGTH
  const fitted = useMemo(() => {
    const root = new Group();
    root.add(scene);
    let box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    if (size.y > size.x && size.y > size.z) { scene.rotation.x = -Math.PI / 2; box = new Box3().setFromObject(scene); box.getSize(size); }
    const k = MODEL_LENGTH / Math.max(size.x, size.z);
    scene.scale.multiplyScalar(k);
    box = new Box3().setFromObject(scene);
    const c = box.getCenter(new Vector3());
    scene.position.set(-c.x, -box.min.y + MODEL_Y, -c.z);
    scene.traverse((o) => { const m = o as Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return root;
  }, [scene]);
  return <primitive object={fitted} />;
}
function Placeholder() {
  return (
    <Html center transform={false} zIndexRange={[5, 0]}>
      <div className="w-64 border border-dashed border-street bg-black/70 p-4 text-center font-mono text-xs text-bone">
        МОДЕЛЬ НЕ НАЙДЕНА<br /><span className="text-street">public/models/nissan_skyline_gtr_r35.glb</span>
      </div>
    </Html>
  );
}
// Замена модели: положите GLB по пути MODEL_URL. Код менять не нужно.
export default function SkylineModel() {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    fetch(MODEL_URL, { method: 'HEAD' }).then((r) => setOk(r.ok && !(r.headers.get('content-type') ?? '').includes('text/html'))).catch(() => setOk(false));
  }, []);
  if (ok === null) return null;
  return ok ? <Model /> : <Placeholder />;
}
