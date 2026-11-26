'use client';
import { useEffect, useState } from 'react';
export interface Perf { ready: boolean; webgl: boolean; low: boolean; dpr: [number, number] }
export function useDevicePerformance(): Perf {
  const [p, setP] = useState<Perf>({ ready: false, webgl: true, low: false, dpr: [1, 1.5] });
  useEffect(() => {
    let webgl = false;
    try { const c = document.createElement('canvas'); webgl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { webgl = false; }
    const nav = navigator as Navigator & { deviceMemory?: number };
    const low = innerWidth < 768 || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
    setP({ ready: true, webgl, low, dpr: low ? [1, 1.25] : [1, 2] });
  }, []);
  return p;
}
