import { useEffect, useRef } from 'react';
import { Sidebar } from './Sidebar';

/** The sidebar over the page. The browser keeps the keyboard inside and closes it with Escape. */
export function MenuDrawer({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      onCancel={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
      className="m-0 h-dvh max-h-none w-72 bg-surface text-ink backdrop:bg-ink/40"
    >
      <Sidebar onNavigate={onClose} />
    </dialog>
  );
}
