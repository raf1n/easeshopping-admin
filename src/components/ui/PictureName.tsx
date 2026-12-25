import { Avatar } from './Avatar';
import { Thumbnail } from './Thumbnail';

/** The first cell of most tables: the name of the record, with its picture or its first letter. */
export function PictureName({ src, children: name }: { src: string | null | undefined; children: string }) {
  return (
    <span className="flex min-w-52 items-center gap-3 font-medium">
      {src ? <Thumbnail src={src} /> : <Avatar src={null} name={name} className="size-11 rounded-lg" />}
      <span className="line-clamp-2">{name}</span>
    </span>
  );
}
