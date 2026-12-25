import type { ReactNode } from 'react';

/** Names and values below each other. Empty values are left out. */
export function DetailList({ details }: { details: Record<string, ReactNode> }) {
  return (
    <dl className="divide-y divide-line">
      {Object.entries(details).map(
        ([name, value]) =>
          value && (
            <div key={name} className="py-3 first:pt-0 last:pb-0 sm:flex sm:gap-4">
              <dt className="w-36 shrink-0 text-muted">{name}</dt>
              <dd className="min-w-0 break-words whitespace-pre-line">{value}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
