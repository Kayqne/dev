'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';

const testimonials = [
  {
    initial: 'M',
    text: 'A Dra. Ana transformou minha relação comigo mesma. Entrei em terapia achando que precisava de respostas; saí entendendo as perguntas certas.',
    author: 'Mariana S.',
    detail: 'Paciente há 2 anos',
  },
  {
    initial: 'R',
    text: 'Profissional incrível. O atendimento online é tão completo quanto o presencial. Consegui superar o burnout com um suporte que nunca imaginei encontrar.',
    author: 'Rafael M.',
    detail: 'Paciente há 1 ano',
  },
  {
    initial: 'T',
    text: 'Sempre fui cético com terapia. A abordagem da Ana mudou tudo. É um espaço sem julgamentos onde consigo ser completamente honesto.',
    author: 'Thiago L.',
    detail: 'Paciente há 8 meses',
  },
];

export default function TestimonialsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="testimonials" ref={ref} className="py-28 px-6 lg:px-16 bg-bg2 relative overflow-hidden">
      {/* Large quote mark decoration */}
      <div className="absolute top-0 left-12 font-cormorant text-[30rem] font-light text-gold opacity-[0.025] leading-none pointer-events-none select-none">
        “
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4 inline-flex items-center gap-4">
            Depoimentos
          </p>
          <h2 className="font-cormorant text-5xl lg:text-6xl font-light leading-tight text-white">
            O que dizem
            <br />
            <em className="text-gold-light">meus pacientes</em>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="border border-soft px-10 py-10 hover:border-[rgba(201,168,76,0.18)] transition-colors duration-300 bg-white/[0.01]"
            >
              {/* Stars */}
              <div className="flex gap-1.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3 h-3 fill-gold text-gold"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="font-cormorant text-lg italic font-light leading-relaxed text-cream mb-8">
                “{testimonial.text}”
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2a2318] to-[#1a1610] border border-[rgba(201,168,76,0.18)] flex items-center justify-center font-cormorant text-base text-gold-dim">
                  {testimonial.initial}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-cream tracking-wider">
                    {testimonial.author}
                  </span>
                  <span className="text-[0.65rem] tracking-wider text-cream-dim">
                    {testimonial.detail}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
