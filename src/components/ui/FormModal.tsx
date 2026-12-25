'use client';

import type { ReactNode } from 'react';
import { useSaveForm, type SaveFormOptions } from '@/hooks/useSaveForm';
import { Button } from './Button';
import { Modal } from './Modal';

interface FormModalProps extends Omit<SaveFormOptions, 'onSaved'> {
  title: string;
  saveLabel?: string;
  onClose: () => void;
  children: ReactNode;
}

export function FormModal({ title, saveLabel = 'Save', onClose, children, ...options }: FormModalProps) {
  const { submit, isSaving } = useSaveForm({ ...options, onSaved: onClose });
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
