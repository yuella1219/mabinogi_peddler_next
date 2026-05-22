'use client';

import type { ReactNode } from 'react';
import { GlobalProvider } from 'core';
import { Gnb } from 'screens/public/gnb';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <GlobalProvider>
      <div id="container">
        <Gnb />
        {children}
      </div>
    </GlobalProvider>
  );
}
