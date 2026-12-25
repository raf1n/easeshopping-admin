'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { Button } from './Button';
import { Modal } from './Modal';

interface FormModalProps {
  title: string;
  saveLabel?: string;
  savedMessage?: string;
  /** Sends the form. It stays open, with everything in it, when this fails. */
  save: (values: Record<string, string>) => Promise<unknown>;
  onClose: () => void;
  children: ReactNode;
}

export function FormModal({ title, saveLabel = 'Save', savedMessage = 'Saved', save, onClose, children }: FormModalProps) {
  const [isSaving, setIsSaving] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    const isSaved = await notify(save(formValues(event.currentTarget)), savedMessage);
    setIsSaving(false);
    if (isSaved) onClose();
  };

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        {children}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {saveLabel}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
