'use client';

import { LuUpload } from 'react-icons/lu';
import { notify } from '@/lib/notify';
import { ACCEPTED_IMAGES, useUploadImageMutation } from '../uploadsApi';

export function UploadButton({ label, onUploaded }: { label: string; onUploaded: (url: string) => void }) {
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();

  const upload = async (file?: File) => {
    if (!file) return;
    await notify(uploadImage(file).unwrap().then(onUploaded));
  };

  return (
    <label
      title={label}
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg border border-line text-[17px] transition-colors hover:border-ink has-disabled:opacity-50 has-focus-visible:outline-2"
    >
      <LuUpload aria-hidden />
      <input
        type="file"
        accept={ACCEPTED_IMAGES}
        aria-label={label}
        disabled={isUploading}
        onChange={(event) => upload(event.target.files?.[0])}
        className="sr-only"
      />
    </label>
  );
}
