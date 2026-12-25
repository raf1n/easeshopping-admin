import Link from 'next/link';
import type { ReactNode } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

interface PageTitleProps {
  title: string;
  /** The list that this page belongs to. */
  back?: { label: string; href: string };
  /** 2 for a second table on the same page. */
  level?: 1 | 2;
  children?: ReactNode;
}

/** The heading of a page, with its buttons on the right. */
export function PageTitle({ title, back, level = 1, children }: PageTitleProps) {
  const Heading = `h${level}` as const;
  return (
    <div className={level === 1 ? 'mb-6' : 'mb-3'}>
      {back && (
        <Link
          href={back.href}
          className="mb-2 inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink print:hidden"
        >
          <LuArrowLeft aria-hidden /> {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Heading className={`display ${level === 1 ? 'text-3xl' : 'text-xl'}`}>{title}</Heading>
        {children && <div className="flex flex-wrap gap-2 print:hidden">{children}</div>}
      </div>
    </div>
  );
}
