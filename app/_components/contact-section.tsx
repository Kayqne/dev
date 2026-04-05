'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '@/components/contact-form';

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="contact" ref={ref} className="py-28 px-6 lg:px-16 bg-bg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left - Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="pt-2"
        >
          <p className="text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4 flex items-center gap-4">
            <span className="w-6 h-px bg-gold" />
            Agendamento
          </p>

          <h2 className="font-cormorant text-5xl lg:text-6xl font-light leading-tight text-white mb-6">
            Dê o primeiro
            <br />
            <em className="text-gold-light">passo</em>
          </h2>

          <p className="text-[0.9rem] leading-relaxed text-cream-dim mb-10 max-w-[36ch]">
            O início de um processo terapêutico é um ato de coragem. Entre em
            contato e agende sua consulta — responderei em até 24 horas.
          </p>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-5">
              <div className="w-10 h-10 border border-[rgba(201,168,76,0.18)] flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-gold" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim">
                  Telefone / WhatsApp
                </span>
                <span className="text-[0.88rem] text-cream">
                  (61) 9 9999-9999
                </span>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-10 h-10 border border-[rgba(201,168,76,0.18)] flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-gold" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim">
                  E-mail
                </span>
                <span className="text-[0.88rem] text-cream">
                  contato@dranacavalcanti.com.br
                </span>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-10 h-10 border border-[rgba(201,168,76,0.18)] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-gold" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim">
                  Localização
                </span>
                <span className="text-[0.88rem] text-cream">
                  Brasília, DF — Atendimento presencial e online
                </span>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-10 h-10 border border-[rgba(201,168,76,0.18)] flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-gold" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim">
                  Horários
                </span>
                <span className="text-[0.88rem] text-cream">
                  Seg–Sex: 8h–19h &nbsp;|&nbsp; Sáb: 8h–13h
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right - Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
