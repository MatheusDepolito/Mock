// The app serves its own fonts; the font tokens of `libs/ui` name them.
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/cal-sans/400.css';
import '@mockp/ui/styles.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { QueryProvider } from '../providers/query-provider';

export const metadata: Metadata = {
  title: 'Mockp',
  description: 'Fundação técnica do app web Mockp',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-surface font-sans text-content">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
