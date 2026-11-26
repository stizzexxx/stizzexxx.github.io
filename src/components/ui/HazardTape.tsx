// Опасная лента, «налепленная» по диагонали поверх стыка секций. Высота wrapper = 0, лента перекрывает обе секции.
export default function HazardTape({ angle = -2.5, cross = false }: { angle?: number; cross?: boolean }) {
  const tape = 'hazard absolute -left-[6%] top-0 h-7 w-[112%] shadow-[0_8px_20px_rgba(0,0,0,.65)]';
  return (
    <div aria-hidden className="pointer-events-none relative z-20 h-0">
      <div className={tape} style={{ transform: `translateY(-50%) rotate(${angle}deg)` }} />
      {cross && <div className={tape} style={{ transform: `translateY(-50%) rotate(${-angle * 0.7}deg)`, animationDirection: 'reverse' }} />}
    </div>
  );
}
