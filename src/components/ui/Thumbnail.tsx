import { Picture } from './Picture';

export function Thumbnail({ src }: { src: string | null | undefined }) {
  return (
    <span className="relative block size-11 shrink-0 overflow-hidden rounded-lg bg-surface">
      <Picture src={src} alt="" fill sizes="44px" className="object-contain" />
    </span>
  );
}
