import gsap from 'gsap';
export function heroTextIn(scope: HTMLElement, instant: boolean) {
  const ctx = gsap.context(() => {
    const lines = scope.querySelectorAll('.hero-line');
    if (instant) { gsap.set(lines, { y: 0 }); gsap.set('.hero-fade', { opacity: 1, y: 0 }); return; }
    const tl = gsap.timeline();
    tl.to(lines, { y: 0, duration: 0.9, ease: 'power4.out', stagger: 0.12 })
      .to('.hero-fade', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1 }, '-=0.5');
  }, scope);
  return () => ctx.revert();
}
