'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Navigation from '@/components/ui/Navigation';
export default function Header() {
  const [solid, setSolid] = useState(false);
  const [blur, setBlur] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); setBlur(scrollY > innerHeight * 0.95); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || open ? `bg-black/90 ${blur ? 'backdrop-blur-md' : ''}` : 'bg-transparent'}`}>
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-bebas text-2xl tracking-wide">KUЗОВ ПРО<sup className="ml-0.5 text-xs text-street">®</sup></a>
        <div className="hidden items-center gap-10 md:flex">
          <Navigation className="flex gap-8" />
          <a href="#contact" className="bg-street px-5 py-2 font-oswald text-sm font-medium uppercase tracking-wider text-black transition-colors hover:bg-bone">Записаться</a>
        </div>
        <button className="md:hidden" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="flex flex-col gap-6 border-t border-concrete px-5 py-8 md:hidden"><Navigation className="flex flex-col gap-6 text-2xl" onNavigate={() => setOpen(false)} /><a href="#contact" onClick={() => setOpen(false)} className="bg-street py-4 text-center font-oswald uppercase tracking-wider text-black">Записаться</a></div>}
    </header>
  );
}
