'use client';

import type { ReactNode } from 'react';
import { useSaveForm, type SaveFormOptions } from '@/hooks/useSaveForm';
import { Button } from './Button';

/** A long form that fills a page. It is made of sections, and its button stays in view. */
export function FormPage({ children, ...options }: SaveFormOptions & { children: ReactNode }) {
  const { submit, isSaving } = useSaveForm(options);
  return (
    <form onSubmit={submit} className="max-w-5xl">
      <div className="divide-y divide-line border-t border-line">{children}</div>
      <div className="sticky bottom-0 z-10 flex justify-end border-t border-line bg-white py-4">
        <Button type="submit" disabled={isSaving} className="min-w-28">
          Save
        </Button>
      </div>
    </form>
  );
}

export function FormSection({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-4 py-8 lg:grid-cols-[220px_1fr]">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  );
}
