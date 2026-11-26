import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import { contacts } from '@/data/contacts';
export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-44">
      <Container className="grid gap-12 md:grid-cols-12">
        <SectionTitle num="01" title="МЫ НЕ ПРОСТО РЕМОНТИРУЕМ АВТОМОБИЛИ." className="md:col-span-8" />
        <div className="stripes relative flex aspect-[4/5] items-end p-4 md:col-span-4 md:mt-24 md:-rotate-2">
          <span className="font-mono text-[11px] text-dust">ФОТО МАСТЕРСКОЙ / public/images</span>
          <span className="absolute right-3 top-3 font-bebas text-6xl text-street/80">01</span>
        </div>
        <div className="md:col-span-5 md:col-start-2 md:-mt-24">
          <div className="border-l-4 border-street bg-concrete p-8">
            <p className="text-lg leading-relaxed">Кузовной ремонт, покраска и обслуживание в Пензе. Объясняем простыми словами, что случилось с машиной и что с этим делать.</p>
            <p className="mt-6 font-mono text-xs text-dust">{contacts.address.toUpperCase()}<br />РЕЙТИНГ {contacts.rating} НА ЯНДЕКС КАРТАХ</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
