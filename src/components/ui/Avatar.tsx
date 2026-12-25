import { Picture } from './Picture';

interface AvatarProps {
  src: string | null | undefined;
  name: string;
  className?: string;
}

/** The picture of a person or a shop, or the first letter of the name when there is none. */
export function Avatar({ src, name, className = 'size-10 rounded-full' }: AvatarProps) {
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden bg-line ${className}`}>
      {src ? (
        <Picture src={src} alt="" fill sizes="48px" className="object-cover" />
      ) : (
        <span aria-hidden className="display text-lg uppercase">
          {name.trim().charAt(0)}
        </span>
      )}
    </span>
  );
}
