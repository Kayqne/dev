'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error('Credenciais inválidas');
      } else {
        toast.success('Login realizado com sucesso!');
        router.push('/admin');
      }
    } catch (error: any) {
      toast.error('Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <Link
            href="/"
            className="font-cormorant text-2xl text-gold-light tracking-[0.12em] inline-block mb-6"
          >
            Ana <span className="italic font-light text-cream-dim">Cavalcanti</span>
          </Link>

          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 border border-[rgba(201,168,76,0.18)] flex items-center justify-center">
              <Lock className="w-5 h-5 text-gold" />
            </div>
          </div>

          <h1 className="font-cormorant text-3xl font-light text-white mb-2">
            Painel <em className="text-gold-light">Administrativo</em>
          </h1>
          <p className="text-[0.75rem] tracking-[0.2em] uppercase text-cream-dim">
            Área restrita
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 bg-bg2 border border-soft p-10"
        >
          <div className="flex flex-col gap-2">
            <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
              E-mail
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="admin@email.com"
              className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">
              Senha
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder="••••••••"
              className="bg-white/[0.03] border border-soft text-cream font-jost text-[0.85rem] font-light px-4 py-3.5 outline-none transition-all focus:border-gold-dim focus:bg-[rgba(201,168,76,0.03)] placeholder:text-cream-dim/30"
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gold text-bg font-jost text-[0.7rem] font-medium tracking-[0.2em] uppercase px-8 py-4 transition-all hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            {loading ? 'Entrando...' : 'Entrar no Painel'}
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8"
        >
          <Link
            href="/"
            className="text-[0.7rem] tracking-[0.15em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Voltar ao site
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
