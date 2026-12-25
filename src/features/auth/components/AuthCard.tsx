import type { ReactNode } from 'react';
import { LargeLogo } from '@/components/layout/Logo';

export function AuthCard({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <LargeLogo className="h-28 w-auto self-start lg:hidden" />
        <div className="m-auto w-full max-w-sm py-12">
          <h1 className="display text-4xl">{title}</h1>
          {text && <p className="mt-2 text-muted">{text}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="hidden place-items-center bg-brand p-12 lg:grid">
        <LargeLogo className="h-auto w-full max-w-md" />
      </div>
    </main>
  );
}
