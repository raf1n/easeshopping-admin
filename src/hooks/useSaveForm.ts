import { useState, type FormEvent } from 'react';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';

export interface SaveFormOptions {
  savedMessage?: string;
  /** Sends the form. Everything stays in it when this fails. */
  save: (values: Record<string, string>) => Promise<unknown>;
  onSaved?: (form: HTMLFormElement) => void;
}

/** Saves a form and tells the person how it went. */
export function useSaveForm({ savedMessage = 'Saved', save, onSaved }: SaveFormOptions) {
  const [isSaving, setIsSaving] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSaving(true);
    const isSaved = await notify(save(formValues(form)), savedMessage);
    setIsSaving(false);
    if (isSaved) onSaved?.(form);
  };

  return { submit, isSaving };
}
