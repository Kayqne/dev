'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-bg/92 backdrop-blur-lg border-b border-[rgba(201,168,76,0.18)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-5 flex justify-between items-center">
        <Link
          href="/"
          className="font-cormorant text-lg tracking-[0.12em] text-gold-light hover:text-gold transition-colors"
        >
          Ana <span className="italic font-light text-cream-dim">Cavalcanti</span>
        </Link>

        <ul className="hidden md:flex gap-10 items-center">
          <li>
            <a
              href="#about"
              className="text-[0.7rem] tracking-[0.2em] uppercase text-cream-dim hover:text-gold-light transition-colors"
            >
              Sobre
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="text-[0.7rem] tracking-[0.2em] uppercase text-cream-dim hover:text-gold-light transition-colors"
            >
              Serviços
            </a>
          </li>
          <li>
            <a
              href="#testimonials"
              className="text-[0.7rem] tracking-[0.2em] uppercase text-cream-dim hover:text-gold-light transition-colors"
            >
              Depoimentos
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-[0.7rem] tracking-[0.2em] uppercase text-cream-dim hover:text-gold-light transition-colors"
            >
              Contato
            </a>
          </li>
        </ul>

        <Link
          href="/agendar"
          className="text-[0.7rem] tracking-[0.18em] uppercase text-gold border border-gold-dim px-5 py-2.5 hover:bg-gold hover:text-bg transition-all duration-300"
        >
          Agendar Consulta
        </Link>
      </div>
    </motion.nav>
  );
}
