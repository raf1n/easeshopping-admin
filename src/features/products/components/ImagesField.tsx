'use client';

import { useState } from 'react';
import { LuPlus, LuX } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { Picture } from '@/components/ui/Picture';
import { UploadButton } from '@/components/ui/UploadButton';
import { canUploadImages } from '@/lib/uploadImage';

/** The pictures of a product. The first one is shown in lists. */
export function ImagesField({ urls, onChange }: { urls: string[]; onChange: (urls: string[]) => void }) {
  const [address, setAddress] = useState('');

  const add = (url: string) => {
    if (url.trim()) onChange([...urls, url.trim()]);
    setAddress('');
  };

  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">Pictures</legend>
      {urls.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {urls.map((url, index) => (
            <li key={`${index}-${url}`} className="relative size-24 rounded-lg bg-surface">
              <Picture src={url} alt={`Picture ${index + 1}`} fill sizes="96px" className="rounded-lg object-contain" />
              <button
                type="button"
                aria-label={`Remove picture ${index + 1}`}
                onClick={() => onChange(urls.filter((_url, position) => position !== index))}
                className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-white shadow-card transition-colors hover:bg-danger hover:text-white"
              >
                <LuX aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-end gap-2">
        <TextField
          label="Picture address"
          inputMode="url"
          placeholder="https://"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            add(address);
          }}
        />
        <Button variant="outline" onClick={() => add(address)}>
          <LuPlus aria-hidden /> Add
        </Button>
        {canUploadImages && <UploadButton label="Upload a picture" onUploaded={add} />}
      </div>
    </fieldset>
  );
}
