import type { ReactNode } from 'react';

/** The heading of a page, with its buttons on the right. */
export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-xl font-bold">{title}</h1>
      <div className="flex flex-wrap gap-2 print:hidden">{children}</div>
    </div>
  );
}
