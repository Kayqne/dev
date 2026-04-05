import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Providers from './providers';

export const dynamic = 'force-dynamic';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  
  return {
    metadataBase: new URL(baseUrl),
    title: 'Dra. Ana Cavalcanti — Psicologia Clínica',
    description: 'Psicóloga clínica especializada em Psicologia Analítica. Atendimento presencial e online em Brasília, DF. Agende sua consulta.',
    keywords: ['psicóloga', 'psicologia clínica', 'terapia', 'Brasília', 'atendimento online', 'psicologia analítica'],
    openGraph: {
      title: 'Dra. Ana Cavalcanti — Psicologia Clínica',
      description: 'Psicóloga clínica especializada em Psicologia Analítica. Atendimento presencial e online.',
      images: ['/og-image.png'],
      type: 'website',
    },
    icons: {
      icon: '/favicon.svg',
      shortcut: '/favicon.svg',
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jost.variable}`}>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" async />
      </head>
      <body className="bg-[#0c0b09] text-[#f2ead8] font-jost font-light overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
