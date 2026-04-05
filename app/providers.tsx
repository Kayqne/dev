'use client';

import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1610',
            color: '#f2ead8',
            border: '1px solid rgba(201,168,76,0.18)',
          },
          success: {
            iconTheme: {
              primary: '#c9a84c',
              secondary: '#0c0b09',
            },
          },
        }}
      />
    </SessionProvider>
  );
}
