import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/hero/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Portfolio from '@/components/sections/Portfolio';
import Advantages from '@/components/sections/Advantages';
import Contact from '@/components/sections/Contact';
import Marquee from '@/components/ui/Marquee';
import HazardTape from '@/components/ui/HazardTape';
import ScrollProgress from '@/components/layout/ScrollProgress';
export default function Page() {
  return <>
    <ScrollProgress /><Header />
    <main>
      <Hero />
      <Marquee items={['КУЗОВНОЙ РЕМОНТ', 'ПОКРАСКА', 'ПОЛИРОВКА', 'ДЕТЕЙЛИНГ', 'ПЕНЗА']} sepClass="text-black/40" className="bg-street py-3 font-oswald text-xl uppercase tracking-widest text-black" />
      <About /><Services /><HazardTape angle={-2.5} cross /><Portfolio />
      <Marquee reverse items={['BODY', 'PAINT', 'POLISH', 'DETAILING', 'KUZOV PRO']} className="stroke-text border-y border-concrete py-6 font-bebas text-[clamp(70px,12vw,200px)] leading-none" />
      <Advantages /><HazardTape angle={2} cross /><Contact />
    </main>
    <Footer />
  </>;
}
