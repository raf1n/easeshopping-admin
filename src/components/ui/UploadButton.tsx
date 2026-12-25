'use client';

import { useState } from 'react';
import { LuUpload } from 'react-icons/lu';
import toast from 'react-hot-toast';
import { uploadImage } from '@/lib/uploadImage';

export function UploadButton({ label, onUploaded }: { label: string; onUploaded: (url: string) => void }) {
  const [isUploading, setIsUploading] = useState(false);

  const upload = async (file?: File) => {
    if (!file) return;
    setIsUploading(true);
    try {
      onUploaded(await uploadImage(file));
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <label
      title={label}
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg border border-line text-[17px] transition-colors hover:border-ink has-disabled:opacity-50 has-focus-visible:outline-2"
    >
      <LuUpload aria-hidden />
      <input
        type="file"
        accept="image/*"
        aria-label={label}
        disabled={isUploading}
        onChange={(event) => upload(event.target.files?.[0])}
        className="sr-only"
      />
    </label>
  );
}
