import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { contacts } from '@/data/contacts';
export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-44">
      <span aria-hidden className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-bebas text-[40vw] leading-none text-concrete/40">PRO</span>
      <Container className="relative">
        <h2 className="font-bebas text-[clamp(56px,11vw,190px)] leading-[.85]">YOUR CAR<br />NEEDS <span className="flicker text-street">ATTENTION?</span></h2>
        <p className="mt-8 font-oswald text-2xl uppercase">Есть задача? Привози. Разберёмся.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button href={contacts.phoneHref}>Оставить заявку</Button><Button href={contacts.mapUrl} variant="line" external>Построить маршрут</Button></div>
        <p className="mt-10 font-mono text-xs text-dust">{contacts.phone} / {contacts.address.toUpperCase()}</p>
      </Container>
    </section>
  );
}
