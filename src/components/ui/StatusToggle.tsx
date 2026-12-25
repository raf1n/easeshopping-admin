'use client';

import { useState } from 'react';
import { notify } from '@/lib/notify';
import type { Status } from '@/types/api';

interface StatusToggleProps {
  /** Whose status it is. Read aloud. */
  name: string;
  status: Status;
  onChange: (status: Status) => Promise<unknown>;
}

export function StatusToggle({ name, status, onChange }: StatusToggleProps) {
  const [isSaving, setIsSaving] = useState(false);
  const isActive = status === 'active';

  const toggle = async () => {
    setIsSaving(true);
    await notify(onChange(isActive ? 'inactive' : 'active'));
    setIsSaving(false);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isActive}
      aria-label={`${name} is active`}
      disabled={isSaving}
      onClick={toggle}
      className={`inline-flex h-7 w-24 items-center rounded-full px-1 text-xs font-bold text-white transition-colors disabled:opacity-60 ${
        isActive ? 'flex-row-reverse bg-good' : 'bg-muted'
      }`}
    >
      <span className="size-5 rounded-full bg-white" />
      <span className="flex-1 text-center">{isActive ? 'Active' : 'Inactive'}</span>
    </button>
  );
}
