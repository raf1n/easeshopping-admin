import Link from 'next/link';
import { ButtonLink } from '@/components/ui/Button';

interface Counts {
  allOrdersCount: number;
  pendingOrdersCount: number;
  completedOrdersCount: number;
  declinedOrdersCount: number;
}

/** What is waiting, and how all orders are divided over their states. */
export function OrdersOverview({ counts, href }: { counts: Counts; href: string }) {
  const { allOrdersCount: all, pendingOrdersCount: pending, completedOrdersCount: completed } = counts;
  const declined = counts.declinedOrdersCount;
  const parts = [
    { label: 'Pending', count: pending, color: 'bg-brand', href: `${href}?filter=pending` },
    { label: 'Completed', count: completed, color: 'bg-good', href: `${href}?filter=completed` },
    { label: 'Declined', count: declined, color: 'bg-danger', href: `${href}?filter=declined` },
    { label: 'In progress, delivered or cancelled', count: all - pending - completed - declined, color: 'bg-muted/50', href },
  ];

  return (
    <section className="grid gap-px overflow-hidden rounded-xl shadow-card lg:grid-cols-[minmax(260px,1fr)_2fr]">
      <div className="flex flex-col items-start gap-5 bg-surface p-6">
        <p>
          <span className="display block text-6xl tabular-nums">{pending}</span>
          <span className="mt-1 block text-lg">{pending === 1 ? 'order is waiting' : 'orders are waiting'}</span>
        </p>
        {pending > 0 && (
          <ButtonLink href={`${href}?filter=pending`} className="mt-auto">
            Open pending orders
          </ButtonLink>
        )}
      </div>
      <div className="p-6">
        <h2 className="flex items-baseline justify-between gap-4">
          <span className="text-lg font-semibold">All orders</span>
          <span className="display text-2xl tabular-nums">{all}</span>
        </h2>
        <div aria-hidden className="mt-4 mb-3 flex h-4 gap-0.5 overflow-hidden rounded bg-surface">
          {parts.map(
            ({ label, count, color }) =>
              count > 0 && <span key={label} title={`${label}: ${count}`} className={`min-w-1 ${color}`} style={{ flexGrow: count }} />,
          )}
        </div>
        <ul className="divide-y divide-line">
          {parts.map(({ label, count, color, href: to }) => (
            <li key={label}>
              <Link href={to} className="flex items-center gap-2.5 py-2 hover:underline">
                <span aria-hidden className={`size-2 shrink-0 rounded-full ${color}`} />
                {label}
                <span className="ml-auto tabular-nums">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
