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
    <html lang="en">
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <MantineProvider defaultColorScheme="light">
          <LayoutShell>
            {children}
          </LayoutShell>
        </MantineProvider>
      </body>
    </html>
  );
}
