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
      className="group inline-flex min-h-6 items-center gap-2 disabled:opacity-60"
    >
      <span className="flex h-5 w-9 items-center rounded-full bg-muted/50 p-0.5 transition-colors group-aria-checked:bg-good">
        <span className="size-4 rounded-full bg-white transition-transform group-aria-checked:translate-x-4" />
      </span>
      {isActive ? 'Active' : 'Inactive'}
    </button>
  );
}
