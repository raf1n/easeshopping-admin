import Image from 'next/image';

const PICTURE = { src: '/logo.png', width: 411, height: 344 };

/** The cart beside the name. The words in the picture are too small to read at this size. */
export function Logo() {
  return (
    <span className="display inline-flex shrink-0 items-center gap-2 text-[22px] font-bold">
      <Image {...PICTURE} alt="" loading="eager" className="h-10 w-auto" />
      EaseShopping
    </span>
  );
}

/** The whole logo, large enough to read. */
export function LargeLogo({ className }: { className: string }) {
  return <Image {...PICTURE} alt="EaseShopping" loading="eager" className={className} />;
}
