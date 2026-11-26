'use client';
import { motion } from 'motion/react';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import { services } from '@/data/services';
export default function Services() {
  return (
    <section id="services" className="bg-asphalt py-28 md:py-40">
      <Container>
        <SectionTitle num="02" title="WHAT WE DO." />
        <div className="mt-16 grid gap-5 md:grid-cols-12">
          {services.map((s) => (
            <motion.article key={s.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.7 }}
              className={`cut group relative overflow-hidden bg-black ${s.span}`}>
              <div className="stripes h-56 transition-transform duration-500 group-hover:scale-105 md:h-72" aria-hidden />
              <span className="absolute right-4 top-2 font-bebas text-8xl text-bone/10 transition-colors duration-300 group-hover:text-street">{s.num}</span>
              <div className="relative -mt-16 bg-gradient-to-t from-black to-transparent p-6 pt-16">
                <h3 className="hover-glitch font-bebas text-4xl leading-none md:text-6xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-sm text-dust">{s.text}</p>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-street transition-transform duration-500 group-hover:scale-x-100" />
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
