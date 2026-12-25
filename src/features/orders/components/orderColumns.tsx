import { Badge } from '@/components/ui/Badge';
import type { Column } from '@/components/ui/DataTable';
import { formatDate, formatMoney } from '@/lib/format';
import type { SellerOrder } from '@/types/api';
import { ORDER_STATUSES, ORDER_TONES, PAYMENT_METHODS, PAYMENT_STATUSES } from '../orderLabels';

/** The fields that orders have in both panels. */
export type OrderRow = Pick<
  SellerOrder,
  'id' | 'slug' | 'createdAt' | 'total' | 'paymentMethod' | 'paymentStatus' | 'orderStatus' | 'productList' | 'userData'
>;

export const orderColumns: Column<OrderRow>[] = [
  { title: 'Order', sortKey: 'slug', cell: ({ slug }) => <span className="break-all">{slug}</span> },
  { title: 'Customer', sortKey: 'fullName', cell: ({ userData }) => userData?.fullName },
  { title: 'Date', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
  { title: 'Items', isNumber: true, cell: ({ productList }) => productList.reduce((sum, { quantity }) => sum + quantity, 0) },
  { title: 'Total', isNumber: true, sortKey: 'total', cell: ({ total }) => formatMoney(total) },
  {
    title: 'Payment',
    sortKey: 'paymentStatus',
    cell: ({ paymentStatus, paymentMethod }) => (
      <span>
        <Badge tone={paymentStatus === 'success' ? 'good' : 'wait'}>{PAYMENT_STATUSES[paymentStatus]}</Badge>
        <span className="block text-sm text-muted">{PAYMENT_METHODS[paymentMethod]}</span>
      </span>
    ),
  },
  {
    title: 'Status',
    sortKey: 'orderStatus',
    cell: ({ orderStatus }) => <Badge tone={ORDER_TONES[orderStatus]}>{ORDER_STATUSES[orderStatus]}</Badge>,
  },
];
