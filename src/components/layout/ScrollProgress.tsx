'use client';
import { motion, useScroll, useSpring } from 'motion/react';
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX: x }} className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-street" />;
}
