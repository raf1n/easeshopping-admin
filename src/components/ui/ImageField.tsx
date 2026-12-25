'use client';

import { useState } from 'react';
import { canUploadImages } from '@/lib/uploadImage';
import { TextField } from './Field';
import { Picture } from './Picture';
import { UploadButton } from './UploadButton';

interface ImageFieldProps {
  label: string;
  name: string;
  defaultValue?: string | null;
}

/** The address of a picture, typed in or filled in by an upload. */
export function ImageField({ label, name, defaultValue }: ImageFieldProps) {
  const [url, setUrl] = useState(defaultValue ?? '');
  return (
    <div className="flex items-end gap-3">
      <span className="relative block size-16 shrink-0 overflow-hidden rounded border border-line bg-white">
        <Picture src={url} alt="" fill sizes="64px" className="object-contain" />
      </span>
      <TextField
        label={label}
        name={name}
        inputMode="url"
        placeholder="https://"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
      />
      {canUploadImages && <UploadButton label={`Upload ${label.toLowerCase()}`} onUploaded={setUrl} />}
    </div>
  );
}
