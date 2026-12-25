'use client';

import Link from 'next/link';
import { Badge, type Tone } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { useListState } from '@/hooks/useListState';
import { formatDate, formatMoney } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { Payment } from '@/types/api';
import { useDecidePaymentMutation, useGetPaymentsQuery } from '../paymentsApi';

const STATUSES = { needs_review: 'Needs review', paid: 'Paid', refunded: 'Refunded', resolved: 'Resolved' };
const TONES: Record<Payment['status'], Tone> = { needs_review: 'bad', paid: 'good', refunded: 'plain', resolved: 'plain' };

const columns: Column<Payment>[] = [
  { title: 'Transaction', cell: ({ transactionId }) => <span className="break-all">{transactionId}</span> },
  {
    title: 'Order',
    cell: ({ orderSlug }) => (
      <Link href={`/admin/orders/${orderSlug}`} className="break-all link">
        {orderSlug}
      </Link>
    ),
  },
  { title: 'Date', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
  { title: 'Amount', isNumber: true, sortKey: 'amount', cell: ({ amount }) => formatMoney(amount) },
  {
    title: 'Status',
    sortKey: 'status',
    cell: ({ status }) => <Badge tone={TONES[status]}>{STATUSES[status]}</Badge>,
  },
];

/** Online payments. One needs review when money came in for an order that was already closed. */
export function PaymentsScreen() {
  const list = useListState();
  const [decide, { isLoading }] = useDecidePaymentMutation();
  const mark = (id: string, status: 'refunded' | 'resolved') => notify(decide({ id, status }).unwrap(), 'Saved');

  return (
    <ListPage
      title="Payments"
      list={list}
      result={useGetPaymentsQuery({ ...list.pageQuery, status: list.filter })}
      columns={columns}
      nameOf={({ transactionId }) => transactionId}
      searchLabel="transaction"
      filter={{ label: 'Status', options: STATUSES }}
      rowActions={({ id, status }) =>
        status === 'needs_review' && (
          <>
            <Button variant="outline" size="small" disabled={isLoading} onClick={() => mark(id, 'refunded')}>
              Refunded
            </Button>
            <Button variant="outline" size="small" disabled={isLoading} onClick={() => mark(id, 'resolved')}>
              Resolved
            </Button>
          </>
        )
      }
    />
  );
}
