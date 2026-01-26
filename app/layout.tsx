import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import './globals.css';
import { ColorSchemeScript, MantineProvider } from '@mantine/core';
import type { Metadata } from "next";
import { LayoutShell } from '../components/layout/LayoutShell';

export const metadata: Metadata = {
  title: "OUS Reports Dashboard",
  description: "Energy-as-a-Service Business Intelligence Reports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body suppressHydrationWarning>
        <MantineProvider 
          defaultColorScheme="light"
          forceColorScheme="light"
          theme={{
            colors: {
              gray: [
                '#f8f9fa',
                '#f1f3f5',
                '#e9ecef',
                '#dee2e6',
                '#ced4da',
                '#adb5bd',
                '#868e96',
                '#495057',
                '#343a40',
                '#212529',
              ],
            },
          }}
        >
          <LayoutShell>
            {children}
          </LayoutShell>
        </MantineProvider>
      </body>
    </html>
  );
}
