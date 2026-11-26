'use client';
import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const { active, progress } = useProgress();
  const [minTime, setMin] = useState(false);
  const [hide, setHide] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMin(true), 1600); const x = setTimeout(() => setMin(true), 6000); return () => { clearTimeout(t); clearTimeout(x); }; }, []);
  useEffect(() => { if (minTime && !active) { setHide(true); const t = setTimeout(onDone, 500); return () => clearTimeout(t); } }, [minTime, active, onDone]);
  return (
    <div className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black transition-opacity duration-500 ${hide ? 'pointer-events-none opacity-0' : 'opacity-100'}`} role="status" aria-live="polite">
      <p className="font-bebas text-6xl tracking-wide md:text-8xl">KUЗОВ ПРО<sup className="text-2xl text-street">®</sup></p>
      <div className="mt-6 h-px w-48 bg-concrete"><div className="h-px bg-street transition-all duration-300" style={{ width: `${Math.max(progress, 8)}%` }} /></div>
      <p className="mt-3 font-mono text-xs text-dust">ЗАГРУЗКА {Math.round(progress)}%</p>
    </div>
  );
}
