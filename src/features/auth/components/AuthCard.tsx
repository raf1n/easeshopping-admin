import type { ReactNode } from 'react';
import { Logo } from '@/components/layout/Logo';

export function AuthCard({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="m-auto w-full max-w-sm py-12">
          <h1 className="display text-4xl">{title}</h1>
          {text && <p className="mt-2 text-muted">{text}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <PriceTag />
    </main>
  );
}

/** The mark of the shop, with the taka sign. */
function PriceTag() {
  return (
    <div aria-hidden className="relative hidden overflow-hidden bg-brand lg:block">
      <svg viewBox="0 0 28 28" className="absolute top-1/2 left-[10%] h-[88%] -translate-y-1/2">
        <path d="M13 3h10a2 2 0 0 1 2 2v10L14.4 25.6a2 2 0 0 1-2.8 0L2.4 16.4a2 2 0 0 1 0-2.8z" className="fill-ink" />
        <circle cx="19.5" cy="8.5" r="2.25" className="fill-brand" />
        <text x="11.8" y="18.6" textAnchor="middle" className="display fill-brand text-[9px]">
          ৳
        </text>
      </svg>
    </div>
  );
}
