import Link from 'next/link';

export interface Figure {
  label: string;
  value: string | number;
  detail?: string;
  /** The page behind the number. */
  href?: string;
}

/** A row of numbers with their names, divided by lines. */
export function Figures({ figures }: { figures: Figure[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl shadow-card sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
      {figures.map(({ label, value, detail, href }) => {
        const content = (
          <>
            <span className="block text-muted">{label}</span>
            <span className="display block pt-1.5 text-2xl tabular-nums">{value}</span>
            {detail && <span className="block pt-1 text-sm text-muted">{detail}</span>}
          </>
        );
        return (
          <li key={label} className="shadow-card">
            {href ? (
              <Link href={href} className="block h-full px-5 py-4 transition-colors hover:bg-surface">
                {content}
              </Link>
            ) : (
              <div className="px-5 py-4">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
