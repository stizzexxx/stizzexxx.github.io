export default function Marquee({ items, reverse, className = '', sepClass = 'text-street' }: { items: string[]; reverse?: boolean; className?: string; sepClass?: string }) {
  const group = (k: string) => (
    <div key={k} className={`marquee-g ${reverse ? 'rev' : ''}`}>
      {items.map((t) => <span key={t} className="whitespace-nowrap px-6">{t}<span className={`ml-12 ${sepClass}`}>//</span></span>)}
    </div>
  );
  return <div className={`marquee ${className}`} aria-hidden>{group('a')}{group('b')}</div>;
}
