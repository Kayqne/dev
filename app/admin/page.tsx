'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Calendar, Mail, LogOut, CheckCircle, XCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

type Appointment = {
  id: string;
  name: string;
  email: string;
  phone: string;
  modalidade: string;
  preferredDate: string;
  preferredTime: string;
  message: string | null;
  status: string;
  createdAt: string;
};

type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: string;
  createdAt: string;
};

export default function AdminPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'appointments' | 'contacts'>('appointments');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchData();
    }
  }, [status, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'appointments') {
        const res = await fetch('/api/admin/appointments');
        const data = await res.json();
        setAppointments(data?.appointments || []);
      } else {
        const res = await fetch('/api/admin/contacts');
        const data = await res.json();
        setContacts(data?.contacts || []);
      }
    } catch (error: any) {
      toast.error('Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/admin/appointments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });

      if (res.ok) {
        toast.success('Status atualizado');
        fetchData();
      } else {
        toast.error('Erro ao atualizar status');
      }
    } catch (error: any) {
      toast.error('Erro ao atualizar status');
    }
  };

  const updateContactStatus = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/admin/contacts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });

      if (res.ok) {
        toast.success('Status atualizado');
        fetchData();
      } else {
        toast.error('Erro ao atualizar status');
      }
    } catch (error: any) {
      toast.error('Erro ao atualizar status');
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-gold/10 text-gold border-gold/30',
      confirmed: 'bg-green-500/10 text-green-400 border-green-500/30',
      cancelled: 'bg-red-500/10 text-red-400 border-red-500/30',
      replied: 'bg-green-500/10 text-green-400 border-green-500/30',
    };

    const labels = {
      pending: 'Pendente',
      confirmed: 'Confirmado',
      cancelled: 'Cancelado',
      replied: 'Respondido',
    };

    return (
      <span
        className={`inline-block px-3 py-1 text-[0.65rem] tracking-wider uppercase border ${styles[status as keyof typeof styles] || styles.pending}`}
      >
        {labels[status as keyof typeof labels] || status}
      </span>
    );
  };

  if (status === 'loading' || status === 'unauthenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-cream-dim">Carregando...</div>
      </div>
    );
  }

  const stats = {
    totalAppointments: appointments?.length || 0,
    pendingAppointments: appointments?.filter?.((a: Appointment) => a?.status === 'pending')?.length || 0,
    totalContacts: contacts?.length || 0,
    pendingContacts: contacts?.filter?.((c: Contact) => c?.status === 'pending')?.length || 0,
  };

  return (
    <main className="min-h-screen px-6 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="font-cormorant text-4xl lg:text-5xl font-light text-white mb-2">
              Painel <em className="text-gold-light">Administrativo</em>
            </h1>
            <p className="text-[0.8rem] text-cream-dim">
              Bem-vinda, {session?.user?.name || session?.user?.email}
            </p>
          </div>

          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-bg2 border border-soft p-6">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-5 h-5 text-gold" />
              <span className="text-2xl font-cormorant font-light text-gold-light">
                {stats.totalAppointments}
              </span>
            </div>
            <p className="text-[0.7rem] tracking-wider uppercase text-cream-dim">
              Total Agendamentos
            </p>
          </div>

          <div className="bg-bg2 border border-soft p-6">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-gold" />
              <span className="text-2xl font-cormorant font-light text-gold-light">
                {stats.pendingAppointments}
              </span>
            </div>
            <p className="text-[0.7rem] tracking-wider uppercase text-cream-dim">
              Agend. Pendentes
            </p>
          </div>

          <div className="bg-bg2 border border-soft p-6">
            <div className="flex items-center justify-between mb-2">
              <Mail className="w-5 h-5 text-gold" />
              <span className="text-2xl font-cormorant font-light text-gold-light">
                {stats.totalContacts}
              </span>
            </div>
            <p className="text-[0.7rem] tracking-wider uppercase text-cream-dim">
              Total Contatos
            </p>
          </div>

          <div className="bg-bg2 border border-soft p-6">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-gold" />
              <span className="text-2xl font-cormorant font-light text-gold-light">
                {stats.pendingContacts}
              </span>
            </div>
            <p className="text-[0.7rem] tracking-wider uppercase text-cream-dim">
              Contatos Pendentes
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-soft mb-8">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`pb-3 px-1 text-[0.75rem] tracking-[0.2em] uppercase transition-colors relative ${
              activeTab === 'appointments'
                ? 'text-gold'
                : 'text-cream-dim hover:text-cream'
            }`}
          >
            Agendamentos
            {activeTab === 'appointments' && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-px bg-gold"
              />
            )}
          </button>

          <button
            onClick={() => setActiveTab('contacts')}
            className={`pb-3 px-1 text-[0.75rem] tracking-[0.2em] uppercase transition-colors relative ${
              activeTab === 'contacts'
                ? 'text-gold'
                : 'text-cream-dim hover:text-cream'
            }`}
          >
            Contatos
            {activeTab === 'contacts' && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-px bg-gold"
              />
            )}
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center text-cream-dim py-12">Carregando...</div>
        ) : activeTab === 'appointments' ? (
          <div className="space-y-4">
            {appointments?.length === 0 ? (
              <div className="text-center text-cream-dim py-12 border border-soft">
                Nenhum agendamento encontrado
              </div>
            ) : (
              appointments?.map?.((apt: Appointment) => (
                <div
                  key={apt?.id}
                  className="bg-bg2 border border-soft p-6 hover:border-[rgba(201,168,76,0.18)] transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-cormorant text-xl text-cream mb-1">
                        {apt?.name}
                      </h3>
                      <p className="text-[0.8rem] text-cream-dim">
                        {apt?.email} • {apt?.phone}
                      </p>
                    </div>
                    {getStatusBadge(apt?.status)}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-[0.65rem] tracking-wider uppercase text-gold-dim mb-1">
                        Modalidade
                      </p>
                      <p className="text-[0.85rem] text-cream">{apt?.modalidade}</p>
                    </div>
                    <div>
                      <p className="text-[0.65rem] tracking-wider uppercase text-gold-dim mb-1">
                        Data e Horário
                      </p>
                      <p className="text-[0.85rem] text-cream">
                        {new Date(apt?.preferredDate).toLocaleDateString('pt-BR')} às{' '}
                        {apt?.preferredTime}
                      </p>
                    </div>
                  </div>

                  {apt?.message && (
                    <div className="mb-4">
                      <p className="text-[0.65rem] tracking-wider uppercase text-gold-dim mb-1">
                        Observações
                      </p>
                      <p className="text-[0.85rem] text-cream-dim leading-relaxed">
                        {apt?.message}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-soft">
                    {apt?.status !== 'confirmed' && (
                      <button
                        onClick={() => updateAppointmentStatus(apt?.id, 'confirmed')}
                        className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-400 border border-green-500/30 hover:bg-green-500/20 transition-colors text-[0.7rem] tracking-wider uppercase"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Confirmar
                      </button>
                    )}
                    {apt?.status !== 'cancelled' && (
                      <button
                        onClick={() => updateAppointmentStatus(apt?.id, 'cancelled')}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 transition-colors text-[0.7rem] tracking-wider uppercase"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Cancelar
                      </button>
                    )}
                    {apt?.status !== 'pending' && (
                      <button
                        onClick={() => updateAppointmentStatus(apt?.id, 'pending')}
                        className="px-4 py-2 bg-gold/10 text-gold border border-gold/30 hover:bg-gold/20 transition-colors text-[0.7rem] tracking-wider uppercase"
                      >
                        Marcar como Pendente
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {contacts?.length === 0 ? (
              <div className="text-center text-cream-dim py-12 border border-soft">
                Nenhum contato encontrado
              </div>
            ) : (
              contacts?.map?.((contact: Contact) => (
                <div
                  key={contact?.id}
                  className="bg-bg2 border border-soft p-6 hover:border-[rgba(201,168,76,0.18)] transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-cormorant text-xl text-cream mb-1">
                        {contact?.name}
                      </h3>
                      <p className="text-[0.8rem] text-cream-dim">
                        {contact?.email}
                        {contact?.phone && ` • ${contact?.phone}`}
                      </p>
                    </div>
                    {getStatusBadge(contact?.status)}
                  </div>

                  <div className="mb-4">
                    <p className="text-[0.65rem] tracking-wider uppercase text-gold-dim mb-1">
                      Mensagem
                    </p>
                    <p className="text-[0.85rem] text-cream-dim leading-relaxed">
                      {contact?.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-soft">
                    {contact?.status !== 'replied' && (
                      <button
                        onClick={() => updateContactStatus(contact?.id, 'replied')}
                        className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-400 border border-green-500/30 hover:bg-green-500/20 transition-colors text-[0.7rem] tracking-wider uppercase"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Marcar como Respondido
                      </button>
                    )}
                    {contact?.status !== 'pending' && (
                      <button
                        onClick={() => updateContactStatus(contact?.id, 'pending')}
                        className="px-4 py-2 bg-gold/10 text-gold border border-gold/30 hover:bg-gold/20 transition-colors text-[0.7rem] tracking-wider uppercase"
                      >
                        Marcar como Pendente
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
