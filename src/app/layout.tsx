import type { Metadata } from 'next';
import { Anek_Bangla } from 'next/font/google';
import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { StoreProvider } from '@/store/StoreProvider';
import './globals.css';

/** The font of the shop. Drawn for Bangla and Latin together, so that the taka sign belongs to it. */
const anek = Anek_Bangla({ subsets: ['latin', 'bengali'], axes: ['wdth'], variable: '--font-anek' });

export const metadata: Metadata = {
  title: { default: 'EaseShopping panel', template: '%s | EaseShopping panel' },
  description: 'Where admins and sellers manage EaseShopping.',
  robots: { index: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={anek.variable}>
      {/* Browser extensions add attributes to the body before React starts. This ignores them on this tag only. */}
      <body suppressHydrationWarning>
        <StoreProvider>
          {children}
          <Toaster toastOptions={{ style: { background: 'var(--color-ink)', color: 'white' } }} />
        </StoreProvider>
      </body>
    </html>
  );
}
