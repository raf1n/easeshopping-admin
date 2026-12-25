'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { Button } from './Button';

interface FormCardProps {
  title?: string;
  saveLabel?: string;
  savedMessage?: string;
  save: (values: Record<string, string>) => Promise<unknown>;
  onSaved?: (form: HTMLFormElement) => void;
  children: ReactNode;
}

/** A form that is part of a page. */
export function FormCard({ title, saveLabel = 'Save', savedMessage = 'Saved', save, onSaved, children }: FormCardProps) {
  const [isSaving, setIsSaving] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSaving(true);
    const isSaved = await notify(save(formValues(form)), savedMessage);
    setIsSaving(false);
    if (isSaved) onSaved?.(form);
  };

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      {title && <h2 className="text-base font-bold">{title}</h2>}
      {children}
      <Button type="submit" disabled={isSaving}>
        {saveLabel}
      </Button>
    </form>
  );
}
