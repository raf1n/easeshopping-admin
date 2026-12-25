import { Badge } from '@/components/ui/Badge';
import type { Column } from '@/components/ui/DataTable';
import { formatDate, formatMoney } from '@/lib/format';
import type { Withdraw } from '@/types/api';
import { WITHDRAW_STATUSES, WITHDRAW_TONES } from '../withdrawLabels';

export const withdrawColumns: Column<Withdraw>[] = [
  { title: 'Date', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
  { title: 'Method', sortKey: 'methodName', cell: ({ method }) => method.name },
  { title: 'Amount', isNumber: true, sortKey: 'amount', cell: ({ amount }) => formatMoney(amount) },
  { title: 'Charge', isNumber: true, sortKey: 'charge', cell: ({ charge }) => formatMoney(charge) },
  { title: 'To pay out', isNumber: true, cell: ({ amount, charge }) => <strong>{formatMoney(amount - charge)}</strong> },
  {
    title: 'Send to',
    cell: ({ information }) => <span className="block max-w-60 break-words whitespace-pre-line">{information}</span>,
  },
  {
    title: 'Status',
    sortKey: 'status',
    cell: ({ status }) => <Badge tone={WITHDRAW_TONES[status]}>{WITHDRAW_STATUSES[status]}</Badge>,
  },
];
