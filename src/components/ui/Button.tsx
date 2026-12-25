import Link from 'next/link';
import type { ComponentProps } from 'react';

const VARIANTS = {
  brand: 'bg-brand text-ink hover:bg-[#f5a911]',
  outline: 'border border-line bg-white text-ink hover:border-ink',
  danger: 'bg-danger text-white hover:bg-[#a31f15]',
};

const SIZES = {
  small: 'min-h-8 px-3 text-sm',
  normal: 'min-h-10 px-4',
};

interface Look {
  variant?: keyof typeof VARIANTS;
  /** "small" is for buttons in a table. */
  size?: keyof typeof SIZES;
}

const look = ({ variant = 'brand', size = 'normal' }: Look, className = '') =>
  `inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

export function Button({ variant, size, className, type = 'button', ...props }: ComponentProps<'button'> & Look) {
  return <button type={type} className={look({ variant, size }, className)} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: ComponentProps<typeof Link> & Look) {
  return <Link className={look({ variant, size }, className)} {...props} />;
}

const ICON =
  'grid size-9 shrink-0 place-items-center rounded-lg text-[17px] text-muted transition-colors disabled:opacity-40';
const ICON_TONES = {
  plain: 'hover:bg-line/60 hover:text-ink',
  danger: 'hover:bg-danger/10 hover:text-danger',
};

/** A small square button with only an icon. The label is read aloud and shown on hover. */
export function IconButton({
  label,
  tone = 'plain',
  ...props
}: ComponentProps<'button'> & { label: string; tone?: keyof typeof ICON_TONES }) {
  return <button type="button" aria-label={label} title={label} className={`${ICON} ${ICON_TONES[tone]}`} {...props} />;
}

export function IconLink({ label, ...props }: ComponentProps<typeof Link> & { label: string }) {
  return <Link aria-label={label} title={label} className={`${ICON} ${ICON_TONES.plain}`} {...props} />;
}
