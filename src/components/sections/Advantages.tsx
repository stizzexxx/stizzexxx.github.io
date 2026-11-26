import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
const items = ['ВНИМАНИЕ К ДЕТАЛЯМ', 'ПРОФЕССИОНАЛЬНЫЙ ПОДХОД', 'КОНТРОЛЬ КАЧЕСТВА', 'ИНДИВИДУАЛЬНАЯ РАБОТА С АВТОМОБИЛЕМ', 'ПРОЗРАЧНОСТЬ ПРОЦЕССА РЕМОНТА'];
export default function Advantages() {
  return (
    <section className="overflow-hidden bg-street py-28 text-black md:py-40">
      <Container>
        <SectionTitle num="04" title="WHY KUZOV PRO?" className="[&_span]:text-black [&_h2]:text-black" />
        <ul className="mt-14 border-t-4 border-black">
          {items.map((t, i) => (
            <li key={t} className="group flex items-baseline gap-5 border-b-2 border-black py-4 transition-all duration-300 hover:bg-black hover:px-4 hover:text-street" style={{ marginLeft: `${(i % 3) * 4}%` }}>
              <span className="font-mono text-sm">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-bebas text-[clamp(32px,6vw,92px)] leading-none">{t}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
