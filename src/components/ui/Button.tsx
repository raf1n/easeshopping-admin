import Link from 'next/link';
import type { ComponentProps } from 'react';

const VARIANTS = {
  brand: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border border-line bg-white text-ink hover:border-brand hover:text-brand',
  danger: 'bg-danger text-white hover:bg-ink',
};

interface Look {
  variant?: keyof typeof VARIANTS;
}

const look = (variant: keyof typeof VARIANTS, className = '') =>
  `inline-flex min-h-10 items-center justify-center gap-2 rounded px-4 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`;

export function Button({ variant = 'brand', className, type = 'button', ...props }: ComponentProps<'button'> & Look) {
  return <button type={type} className={look(variant, className)} {...props} />;
}

export function ButtonLink({ variant = 'brand', className, ...props }: ComponentProps<typeof Link> & Look) {
  return <Link className={look(variant, className)} {...props} />;
}

const ICON = 'grid size-9 shrink-0 place-items-center rounded text-white disabled:opacity-40';

/** A small square button with only an icon. The label is read aloud and shown on hover. */
export function IconButton({ label, tone = 'brand', ...props }: ComponentProps<'button'> & { label: string; tone?: 'brand' | 'danger' }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`${ICON} ${tone === 'danger' ? 'bg-danger' : 'bg-brand'}`}
      {...props}
    />
  );
}

export function IconLink({ label, ...props }: ComponentProps<typeof Link> & { label: string }) {
  return <Link aria-label={label} title={label} className={`${ICON} bg-brand`} {...props} />;
}
