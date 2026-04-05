'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';

const modalidades = [
  'Psicoterapia Individual (Presencial)',
  'Psicoterapia Individual (Online)',
  'Terapia de Casal',
  'Orientação Parental',
  'Primeira Consulta / Triagem',
];

const horarios = [
  '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00',
];

export default function AgendarPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    modalidade: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data?.message || 'Agendamento solicitado com sucesso!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          modalidade: '',
          preferredDate: '',
          preferredTime: '',
          message: '',
        });
      } else {
        toast.error(data?.error || 'Erro ao solicitar agendamento');
      }
    } catch (error: any) {
      toast.error('Erro ao solicitar agendamento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-6 lg:px-16">
        <div className="max-w-3xl mx-auto">
          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase text-cream-dim hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <p className="text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4 flex items-center gap-4">
              <span className="w-6 h-px bg-gold" />
              Agendamento de Consulta
            </p>
            <h1 className="font-cormorant text-5xl lg:text-6xl font-light leading-tight text-white mb-4">
              Solicite seu
              <br />
              <em className="text-gold-light">agendamento</em>
            </h1>
            <p className="text-[0.9rem] leading-relaxed text-cream-dim max-w-[50ch]">
              Preencha o formulário abaixo com seus dados e preferências de
              horário. Entrarei em contato em até 24 horas para confirmar sua
              consulta e fornecer mais informações.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 bg-bg2 border border-soft p-8 lg:p-12"
          >
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
                Nome Completo *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Seu nome completo"
                className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
                  E-mail *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="seu@email.com"
                  className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
                  Telefone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="(00) 9 0000-0000"
                  className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30"
                />
              </div>
            </div>

            {/* Modalidade */}
            <div className="flex flex-col gap-2">
              <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
                Modalidade de Atendimento *
              </label>
              <select
                required
                value={formData.modalidade}
                onChange={(e) =>
                  setFormData({ ...formData, modalidade: e.target.value })
                }
                className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#1a1610]">Selecione uma modalidade</option>
                {modalidades.map((mod) => (
                  <option key={mod} value={mod} className="bg-[#1a1610]">
                    {mod}
                  </option>
                ))}
              </select>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
                  Data Preferencial *
                </label>
                <input
                  type="date"
                  required
                  value={formData.preferredDate}
                  onChange={(e) =>
                    setFormData({ ...formData, preferredDate: e.target.value })
                  }
                  min={new Date().toISOString().split('T')[0]}
                  className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
                  Horário Preferencial *
                </label>
                <select
                  required
                  value={formData.preferredTime}
                  onChange={(e) =>
                    setFormData({ ...formData, preferredTime: e.target.value })
                  }
                  className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#1a1610]">Selecione um horário</option>
                  {horarios.map((hora) => (
                    <option key={hora} value={hora} className="bg-[#1a1610]">
                      {hora}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
                Observações (opcional)
              </label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Conte um pouco sobre o que busca ou inclua informações relevantes..."
                rows={4}
                className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30 resize-none"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gold text-bg font-jost text-[0.7rem] font-medium tracking-[0.2em] uppercase px-8 py-4 transition-all hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed mt-4"
            >
              {loading ? 'Enviando solicitação...' : 'Solicitar Agendamento'}
            </motion.button>

            <div className="bg-[#f2ead8]/5 border border-soft px-6 py-4 mt-2">
              <p className="text-[0.72rem] text-cream-dim leading-relaxed">
                <strong className="text-cream">Importante:</strong> Esta é uma solicitação de agendamento.
                Você receberá um email de confirmação e entrarei em contato para
                confirmar disponibilidade e fornecer mais detalhes.
              </p>
            </div>
          </motion.form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
