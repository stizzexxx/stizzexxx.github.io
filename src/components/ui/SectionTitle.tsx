'use client';
import { motion } from 'motion/react';
export default function SectionTitle({ num, title, className = '' }: { num: string; title: string; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <span className="font-mono text-xs tracking-widest text-street">/{num}</span>
      <motion.h2 initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="font-bebas text-[clamp(52px,9vw,150px)] leading-[.88] text-bone">{title}</motion.h2>
    </div>
  );
}
