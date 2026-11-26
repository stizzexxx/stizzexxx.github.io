'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, useCallback } from 'react';
import Button from '@/components/ui/Button';
import LoadingScreen from './LoadingScreen';
import { heroTextIn } from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';
import { contacts } from '@/data/contacts';
const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const perf = useDevicePerformance();
  const onDone = useCallback(() => setDone(true), []);
  useEffect(() => { if (done && ref.current) return heroTextIn(ref.current, reduced); }, [done, reduced]);
  useEffect(() => { const el = ref.current; if (!el) return; const o = new IntersectionObserver(([e]) => setVisible(e.isIntersecting)); o.observe(el); return () => o.disconnect(); }, []);
  useEffect(() => { if (perf.ready && !perf.webgl) setDone(true); }, [perf.ready, perf.webgl]);
  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-black">
      {perf.ready && perf.webgl ? (
        <>
          <div className={`absolute inset-0 transition-opacity duration-[2000ms] ${done ? 'opacity-100' : 'opacity-0'}`}><HeroScene low={perf.low} dpr={perf.dpr} reduced={reduced} paused={!visible} /></div>
          {!done && <LoadingScreen onDone={onDone} />}
        </>
      ) : perf.ready ? (
        <div className="stripes absolute inset-0 flex items-center justify-center pb-40 font-mono text-xs text-dust">WEBGL НЕДОСТУПЕН. ДОБАВЬТЕ ФОТО public/images/skyline-fallback.jpg</div>
      ) : null}
      <div aria-hidden className="scanlines pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_40%,#090909_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {['left-6 top-20 border-l-2 border-t-2', 'right-6 top-20 border-r-2 border-t-2', 'left-6 bottom-6 border-b-2 border-l-2', 'right-6 bottom-6 border-b-2 border-r-2'].map((c) => <span key={c} className={`absolute h-8 w-8 border-street ${c}`} />)}
        <p className="flicker absolute right-12 top-24 text-right font-mono text-[11px] leading-5 text-dust">53.1927°N 44.9988°E<br />ПЕНЗА / ЗАХАРОВА 18<br /><span className="text-street">● REC</span></p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-5 pb-8 pt-40 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <p className="hero-fade mb-3 translate-y-3 font-mono text-[11px] tracking-widest text-street opacity-0">JDM INSPIRED. AUTOMOTIVE SERVICE. BODY / PAINT / DETAILING.</p>
          <h1 className="glitch font-bebas text-[clamp(48px,10.5vw,176px)] leading-[.85]">
            <span className="block overflow-hidden"><span className="hero-line">NOT JUST A GARAGE.</span></span>
            <span className="block overflow-hidden text-street"><span className="hero-line">IT’S OUR CULTURE.</span></span>
          </h1>
          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="hero-fade max-w-md translate-y-3 opacity-0">
              <p className="font-oswald text-xl uppercase tracking-wide">Твоя машина. Наше дело.</p>
              <p className="mt-2 text-sm text-dust">Кузовной ремонт, покраска и восстановление автомобилей. Работаем с деталями, а не с обещаниями.</p>
            </div>
            <div className="pointer-events-auto hero-fade flex translate-y-3 flex-col gap-3 opacity-0 sm:flex-row">
              <Button href={contacts.phoneHref}>Записаться на ремонт</Button>
              <Button href="#work" variant="line">Наши работы</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
