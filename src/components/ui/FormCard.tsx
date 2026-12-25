'use client';

import type { ReactNode } from 'react';
import { useSaveForm, type SaveFormOptions } from '@/hooks/useSaveForm';
import { Button } from './Button';

interface FormCardProps extends SaveFormOptions {
  title?: string;
  saveLabel?: string;
  children: ReactNode;
}

/** A short form that is part of a page. */
export function FormCard({ title, saveLabel = 'Save', children, ...options }: FormCardProps) {
  const { submit, isSaving } = useSaveForm(options);
  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl p-5 shadow-card sm:p-6">
      {title && <h2 className="display text-xl">{title}</h2>}
      {children}
      <Button type="submit" disabled={isSaving}>
        {saveLabel}
      </Button>
    </form>
  );
}
