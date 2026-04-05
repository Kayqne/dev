'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden">
      {/* Left Content */}
      <div className="flex flex-col justify-center px-6 lg:px-16 xl:px-24 py-40 lg:py-28 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-8 flex items-center gap-4"
        >
          <span className="w-8 h-px bg-gold" />
          Psicologia Clínica & Analítica
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="font-cormorant text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.05] text-white mb-1"
        >
          Dra. Ana
          <br />
          <em className="text-gold-light">Cavalcanti</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9 }}
          className="font-cormorant text-xl lg:text-2xl font-light italic text-cream-dim mb-10"
        >
          Psicóloga — CRP 00/0000
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="text-[0.9rem] leading-relaxed text-cream-dim max-w-[38ch] mb-12"
        >
          Um espaço seguro e acolhedor para o seu processo de autoconhecimento,
          equilíbrio emocional e transformação pessoal. Atendimento presencial e
          online.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.9 }}
          className="flex flex-wrap gap-5 items-center"
        >
          <Link
            href="/agendar"
            className="bg-gold text-bg font-jost text-[0.7rem] font-medium tracking-[0.2em] uppercase px-9 py-4 hover:bg-gold-light transition-all hover:-translate-y-0.5 duration-300"
          >
            Agendar Consulta
          </Link>

          <a
            href="#about"
            className="text-[0.7rem] tracking-[0.2em] uppercase text-cream-dim hover:text-cream transition-colors flex items-center gap-2.5"
          >
            Conheça mais
            <ChevronDown className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Right Image */}
      <div className="relative overflow-hidden hidden lg:block">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.2 }}
          className="absolute inset-0"
        >
          <div className="relative w-full h-full">
            <Image
              src="https://cdn.abacus.ai/images/edcbb1ec-2113-4ad0-995c-bb8f5182e7e3.jpg"
              alt="Hero background"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Ornamental circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-[rgba(201,168,76,0.18)] rounded-full opacity-40 pointer-events-none">
          <div className="absolute inset-5 border border-soft rounded-full" />
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-bg pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg pointer-events-none" />
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.9 }}
        className="absolute bottom-12 left-6 lg:left-16 xl:left-24 flex flex-wrap gap-12 z-10"
      >
        <div>
          <div className="font-cormorant text-4xl font-light text-gold-light leading-none">
            8+
          </div>
          <div className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim mt-1">
            Anos de experiência
          </div>
        </div>
        <div>
          <div className="font-cormorant text-4xl font-light text-gold-light leading-none">
            500+
          </div>
          <div className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim mt-1">
            Pacientes atendidos
          </div>
        </div>
        <div>
          <div className="font-cormorant text-4xl font-light text-gold-light leading-none">
            98%
          </div>
          <div className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim mt-1">
            Satisfação
          </div>
        </div>
      </motion.div>
    </section>
  );
}
