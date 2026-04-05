'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data?.message || 'Mensagem enviada com sucesso!');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        toast.error(data?.error || 'Erro ao enviar mensagem');
      }
    } catch (error: any) {
      toast.error('Erro ao enviar mensagem. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
            Nome *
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

        <div className="flex flex-col gap-2">
          <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
            Telefone
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="(00) 9 0000-0000"
            className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
          E-mail *
        </label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="seu@email.com"
          className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
          Mensagem *
        </label>
        <textarea
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Conte um pouco sobre o que busca..."
          rows={5}
          className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30 resize-none"
        />
      </div>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gold text-bg font-jost text-[0.7rem] font-medium tracking-[0.2em] uppercase px-8 py-4 transition-all hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed mt-2"
      >
        {loading ? 'Enviando...' : 'Enviar Mensagem'}
      </motion.button>

      <p className="text-[0.68rem] text-cream-dim opacity-60 text-center">
        Sigilo e ética garantidos. Retorno em até 24h úteis.
      </p>
    </form>
  );
}
