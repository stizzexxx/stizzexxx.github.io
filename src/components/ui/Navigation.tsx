'use client';
import { NAV } from '@/lib/constants';
export default function Navigation({ onNavigate, className = '' }: { onNavigate?: () => void; className?: string }) {
  return <nav className={className} aria-label="Основная навигация">{NAV.map((n) => (
    <a key={n.href} href={n.href} onClick={onNavigate} className="relative font-oswald text-sm uppercase tracking-widest text-bone transition-colors hover:text-street after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-street after:transition-all hover:after:w-full">{n.label}</a>
  ))}</nav>;
}
