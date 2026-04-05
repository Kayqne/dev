'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="py-28 px-6 lg:px-16 bg-bg2">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative aspect-[3/4] bg-gradient-to-br from-[#1c1810] to-[#0f0d09] overflow-hidden"
        >
          <Image
            src="https://cdn.abacus.ai/images/4971af28-46e3-415e-8da0-00f93424dc70.png"
            alt="Consultório profissional"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg2 via-transparent to-transparent" />
          
          {/* Decorative frame */}
          <div className="absolute inset-0 -translate-x-2 -translate-y-2 border border-[rgba(201,168,76,0.18)] rotate-1 pointer-events-none" />
          
          {/* Gold accent line */}
          <div className="absolute left-0 top-12 w-12 h-px bg-gold -translate-x-6" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="py-4"
        >
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4 flex items-center gap-4">
            <span className="w-6 h-px bg-gold" />
            Sobre mim
          </p>

          <h2 className="font-cormorant text-5xl lg:text-6xl font-light leading-tight text-white mb-6">
            Cuidado que <em className="text-gold-light">transforma</em>
          </h2>

          <p className="text-[0.92rem] leading-loose text-cream-dim mb-5">
            Sou psicóloga clínica com formação em Psicologia Analítica (Junguiana)
            e especialização em saúde mental. Acredito que cada pessoa carrega
            consigo recursos internos únicos para superar seus desafios — meu
            papel é criar um espaço seguro para que você os encontre.
          </p>

          <p className="text-[0.92rem] leading-loose text-cream-dim mb-10">
            Atendo adultos e adolescentes com foco em ansiedade, depressão,
            relacionamentos, autoconhecimento e desenvolvimento pessoal. Cada
            processo terapêutico é singular e conduzido com escuta ativa, empatia
            e ética.
          </p>

          <div className="flex flex-col gap-3.5">
            <div className="flex items-start gap-4">
              <div className="w-1 h-1 bg-gold rounded-full mt-2.5 flex-shrink-0" />
              <span className="text-[0.82rem] text-cream-dim leading-relaxed">
                Graduação em Psicologia — Universidade de Brasília (UnB)
              </span>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-1 h-1 bg-gold rounded-full mt-2.5 flex-shrink-0" />
              <span className="text-[0.82rem] text-cream-dim leading-relaxed">
                Especialização em Psicologia Analítica Junguiana
              </span>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-1 h-1 bg-gold rounded-full mt-2.5 flex-shrink-0" />
              <span className="text-[0.82rem] text-cream-dim leading-relaxed">
                Formação em Terapia Cognitivo-Comportamental (TCC)
              </span>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-1 h-1 bg-gold rounded-full mt-2.5 flex-shrink-0" />
              <span className="text-[0.82rem] text-cream-dim leading-relaxed">
                Membro do Conselho Federal de Psicologia
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2.5 border border-[rgba(201,168,76,0.18)] px-4 py-2.5 mt-8">
            <span className="text-[0.65rem] tracking-[0.2em] uppercase text-gold-dim">
              CRP
            </span>
            <span className="text-[0.65rem] tracking-[0.2em] uppercase text-cream-dim">
              00/0000 — Registro ativo
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
