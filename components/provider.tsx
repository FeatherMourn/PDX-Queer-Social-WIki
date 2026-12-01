'use client';

import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ReactNode } from 'react';

export function Provider({ children }: { children: ReactNode }) {
  const api = process.env.NODE_ENV === 'production'
    ? '/PDX-Queer-Social-WIki/api/search'
    : '/api/search';

  return (
    <RootProvider theme={{ defaultTheme: 'dark' }} search={{ options: { type: 'static', api } }}>
      {children}
    </RootProvider>
  );
}
