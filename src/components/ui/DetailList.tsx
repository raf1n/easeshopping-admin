import type { ReactNode } from 'react';

/** Names and values below each other. Empty values are left out. */
export function DetailList({ details }: { details: Record<string, ReactNode> }) {
  return (
    <dl className="space-y-3">
      {Object.entries(details).map(
        ([name, value]) =>
          value && (
            <div key={name} className="sm:flex sm:gap-4">
              <dt className="w-36 shrink-0 font-bold">{name}</dt>
              <dd className="min-w-0 break-words whitespace-pre-line">{value}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
