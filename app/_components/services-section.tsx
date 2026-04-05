'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const services = [
  {
    number: '01',
    name: 'Psicoterapia Individual',
    description:
      'Processo terapêutico individual focado em autoconhecimento, resolução de conflitos internos e desenvolvimento emocional sustentável.',
    tag: 'Presencial · Online',
  },
  {
    number: '02',
    name: 'Ansiedade & Depressão',
    description:
      'Acompanhamento especializado para quadros de ansiedade, síndrome do pânico, burnout e transtornos depressivos com abordagem integrativa.',
    tag: 'Especialidade',
  },
  {
    number: '03',
    name: 'Psicologia Analítica',
    description:
      'Abordagem junguiana com foco no inconsciente, arquétipos e individuação. Um mergulho profundo na sua história e potencial de transformação.',
    tag: 'Jung · Profundidade',
  },
  {
    number: '04',
    name: 'Terapia de Casal',
    description:
      'Espaço para ressignificar padrões relacionais, melhorar a comunicação e fortalecer vínculos afetivos com escuta imparcial e técnica.',
    tag: 'Presencial',
  },
  {
    number: '05',
    name: 'Atendimento Online',
    description:
      'Sessões por videochamada com a mesma qualidade e sigilo do atendimento presencial. Flexibilidade para sua rotina, onde quer que você esteja.',
    tag: 'Nationwide',
  },
  {
    number: '06',
    name: 'Orientação Parental',
    description:
      'Suporte especializado para pais e mães navegarem os desafios da criação de filhos com mais segurança, presença e consciência emocional.',
    tag: 'Família',
  },
];

export default function ServicesSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" ref={ref} className="py-28 px-6 lg:px-16 bg-bg">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4 flex items-center gap-4">
              <span className="w-6 h-px bg-gold" />
              O que ofereço
            </p>
            <h2 className="font-cormorant text-5xl lg:text-6xl font-light leading-tight text-white max-w-[20ch]">
              Serviços &<br />
              <em className="text-gold-light">Abordagens</em>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[0.88rem] leading-relaxed text-cream-dim max-w-[30ch]"
          >
            Cada modalidade é pensada para atender às suas necessidades de forma
            personalizada e cuidadosa.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-soft">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-bg px-10 py-12 group hover:bg-[#14120d] transition-all duration-400 relative overflow-hidden cursor-default"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 w-full h-px bg-gold transform scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100" />

              <div className="font-cormorant text-7xl font-light text-[rgba(201,168,76,0.25)] leading-none mb-6 transition-colors group-hover:text-[rgba(201,168,76,0.18)]">
                {service.number}
              </div>

              <h3 className="font-cormorant text-2xl font-normal text-cream mb-4 leading-tight">
                {service.name}
              </h3>

              <p className="text-[0.82rem] leading-relaxed text-cream-dim mb-6">
                {service.description}
              </p>

              <span className="inline-block text-[0.58rem] tracking-[0.2em] uppercase text-gold-dim border border-[rgba(201,168,76,0.18)] px-3 py-1.5">
                {service.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
