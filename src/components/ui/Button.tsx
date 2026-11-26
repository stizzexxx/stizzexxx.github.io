import { ArrowUpRight } from 'lucide-react';
interface Props { href: string; children: React.ReactNode; variant?: 'solid' | 'line'; className?: string; external?: boolean }
export default function Button({ href, children, variant = 'solid', className = '', external }: Props) {
  const base = 'group inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3 font-oswald text-base font-medium uppercase tracking-wider transition-all duration-300 active:scale-[.97]';
  const v = variant === 'solid' ? 'bg-street text-black hover:bg-bone' : 'border-2 border-bone text-bone hover:border-street hover:text-street';
  return <a href={href} className={`${base} ${v} ${className}`} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}<ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></a>;
}
