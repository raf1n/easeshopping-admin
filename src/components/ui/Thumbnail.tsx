import { Picture } from './Picture';

export function Thumbnail({ src }: { src: string | null | undefined }) {
  return (
    <span className="relative block size-12 shrink-0 overflow-hidden rounded border border-line bg-white">
      <Picture src={src} alt="" fill sizes="48px" className="object-contain" />
    </span>
  );
}
