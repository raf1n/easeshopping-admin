'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { LuX } from 'react-icons/lu';
import { IconButton } from './Button';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Shown while it is rendered. The browser keeps the keyboard inside and closes it with Escape. */
export function Modal({ title, onClose, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={(event) => event.target === dialog.current && onClose()}
      className="m-auto w-[min(94vw,600px)] rounded-2xl bg-white p-0 text-ink shadow-menu backdrop:bg-ink/40"
    >
      <div className="p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="display text-2xl">{title}</h2>
          <IconButton label="Close" onClick={onClose}>
            <LuX aria-hidden size={20} />
          </IconButton>
        </div>
        {children}
      </div>
    </dialog>
  );
}
