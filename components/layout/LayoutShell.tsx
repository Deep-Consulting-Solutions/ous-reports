'use client';

import { AppShell } from '@mantine/core';
import { ReportsSidebar } from './ReportsSidebar';

export function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      navbar={{ width: 240, breakpoint: 'sm' }}
      padding="md"
    >
      <ReportsSidebar />
      <AppShell.Main>
        {children}
      </AppShell.Main>
    </AppShell>
  );
}
