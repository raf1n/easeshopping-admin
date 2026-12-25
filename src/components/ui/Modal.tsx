'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { MdClose } from 'react-icons/md';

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
      className="m-auto w-[min(94vw,600px)] rounded bg-white p-0 text-ink backdrop:bg-black/50"
    >
      <div className="p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="p-2">
            <MdClose size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
