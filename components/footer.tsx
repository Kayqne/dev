'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-soft px-6 lg:px-16 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-cormorant text-lg text-gold-light tracking-[0.1em]">
          Ana <span className="italic text-cream-dim text-base">Cavalcanti</span>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <a
            href="#about"
            className="text-[0.65rem] tracking-[0.15em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Sobre
          </a>
          <a
            href="#services"
            className="text-[0.65rem] tracking-[0.15em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Serviços
          </a>
          <a
            href="#testimonials"
            className="text-[0.65rem] tracking-[0.15em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Depoimentos
          </a>
          <Link
            href="/agendar"
            className="text-[0.65rem] tracking-[0.15em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Agendar
          </Link>
        </div>

        <p className="text-[0.65rem] text-cream-dim opacity-40 tracking-[0.1em]">
          © 2025 Dra. Ana Cavalcanti · CRP 00/0000
        </p>
      </div>
    </footer>
  );
}
