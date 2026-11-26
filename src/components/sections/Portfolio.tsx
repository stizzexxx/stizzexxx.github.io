import Image from 'next/image';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import { portfolio } from '@/data/portfolio';
const layout = ['md:col-span-7 aspect-[16/10]', 'md:col-span-5 aspect-[4/5] md:mt-20', 'md:col-span-5 aspect-[4/5] md:-mt-16', 'md:col-span-7 aspect-[16/10]'];
export default function Portfolio() {
  return (
    <section id="work" className="py-28 md:py-40">
      <Container>
        <SectionTitle num="03" title="REAL WORK. REAL RESULTS." />
        <div className="mt-16 grid gap-6 md:grid-cols-12">
          {portfolio.map((p, i) => (
            <figure key={p.id} className={layout[i % 4]}>
              <div className="stripes relative h-full w-full overflow-hidden">
                {p.image ? <Image src={p.image} alt={p.title} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover" /> : <span className="absolute inset-0 flex items-center justify-center font-mono text-xs text-dust">ДОБАВЬТЕ ФОТО РАБОТЫ</span>}
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black p-4">
                  <span className="font-bebas text-4xl">{p.title}</span><span className="text-right font-mono text-[11px] text-dust">{p.spec}<br />{p.work}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
