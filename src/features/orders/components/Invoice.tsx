import type { ReactNode } from 'react';
import { DataTable, type Column } from '@/components/ui/DataTable';
import { PictureName } from '@/components/ui/PictureName';
import { formatDate, formatMoney } from '@/lib/format';
import type { OrderDetails, OrderedProduct } from '@/types/api';
import { ORDER_STATUSES, PAYMENT_METHODS, PAYMENT_STATUSES } from '../orderLabels';

const priceOf = ({ offerPrice, price }: OrderedProduct) => offerPrice || price;

const columns: Column<OrderedProduct>[] = [
  {
    title: 'Product',
    cell: ({ productName, imageURL }) => <PictureName src={imageURL?.[0]}>{productName}</PictureName>,
  },
  { title: 'Price', isNumber: true, cell: (product) => formatMoney(priceOf(product)) },
  { title: 'Quantity', isNumber: true, cell: ({ quantity }) => quantity },
  { title: 'Total', isNumber: true, cell: (product) => formatMoney(priceOf(product) * product.quantity) },
];

type InvoiceOrder = Pick<
  OrderDetails,
  'slug' | 'createdAt' | 'address' | 'paymentMethod' | 'paymentStatus' | 'orderStatus' | 'productList' | 'total'
>;

interface InvoiceProps {
  order: InvoiceOrder;
  customer?: { fullName?: string; email?: string; phone?: string };
  /** The lines above the total, such as the discount. */
  sums: { label: string; amount: number }[];
}

export function Invoice({ order, customer, sums }: InvoiceProps) {
  const { address = {} } = order;
  const place = [address?.address, address?.city, address?.state, address?.country].filter(Boolean).join(', ');
  return (
    <article className="space-y-6 rounded-xl p-5 shadow-card sm:p-6 print:p-0 print:shadow-none">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <h2 className="display text-2xl">Invoice</h2>
        <p className="break-all">{order.slug}</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Block title="Deliver to">
          {[customer?.fullName, customer?.email, customer?.phone, place].filter(Boolean).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </Block>
        <Block title="Order">
          <p>{formatDate(order.createdAt)}</p>
          <p>
            {PAYMENT_METHODS[order.paymentMethod]}, {PAYMENT_STATUSES[order.paymentStatus].toLowerCase()}
          </p>
          <p>{ORDER_STATUSES[order.orderStatus]}</p>
        </Block>
      </div>
      <DataTable label="Products" columns={columns} rows={order.productList} />
      <dl className="ml-auto max-w-xs space-y-2 tabular-nums">
        {sums.map(({ label, amount }) => (
          <div key={label} className="flex justify-between">
            <dt className="text-muted">{label}</dt>
            <dd>{formatMoney(amount)}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t border-line pt-2 text-lg font-semibold">
          <dt>Total</dt>
          <dd>{formatMoney(order.total)}</dd>
        </div>
      </dl>
    </article>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-1">
      <h3 className="text-muted">{title}</h3>
      {children}
    </section>
  );
}
