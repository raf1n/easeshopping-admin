'use client';

import { SelectField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { Query } from '@/components/ui/Query';
import { useGetUserQuery } from '@/features/users/usersApi';
import { skipToken } from '@reduxjs/toolkit/query';
import type { OrderChanges, OrderDetails } from '@/types/api';
import { ORDER_STATUSES, PAYMENT_STATUSES } from '../orderLabels';
import { canChangeStatus } from '../orderRules';
import { useGetOrderQuery, useUpdateOrderMutation } from '../ordersApi';
import { Invoice } from './Invoice';
import { OrderHeader } from './OrderHeader';

export function AdminOrderScreen({ slug }: { slug: string }) {
  const result = useGetOrderQuery(slug);
  const { data: customer } = useGetUserQuery(result.data?.userSlug ?? skipToken);
  return (
    <>
      <OrderHeader backTo="/admin/orders" />
      <Query of={result}>
        {(order) => (
          <div className="grid items-start gap-6 xl:grid-cols-[1fr_300px]">
            <Invoice
              order={order}
              customer={customer}
              sums={[
                { label: 'Products', amount: order.subTotal },
                { label: 'Discount', amount: -order.discount },
                { label: 'Shipping', amount: order.shippingCost },
              ]}
            />
            <OrderStatusForm key={order.updatedAt} order={order} />
          </div>
        )}
      </Query>
    </>
  );
}

function OrderStatusForm({ order }: { order: OrderDetails }) {
  const [update] = useUpdateOrderMutation();
  const isOpen = canChangeStatus(order);
  return (
    <div className="print:hidden">
      <FormCard
        title="Status"
        save={(values) => update({ slug: order.slug, body: values as OrderChanges }).unwrap()}
      >
        <SelectField
          label="Payment"
          name="paymentStatus"
          options={PAYMENT_STATUSES}
          defaultValue={order.paymentStatus}
        />
        <SelectField
          label="Order"
          name="orderStatus"
          options={ORDER_STATUSES}
          defaultValue={order.orderStatus}
          disabled={!isOpen}
          hint={
            isOpen
              ? 'Declining or cancelling puts the products back in stock, and cannot be undone.'
              : 'This order is closed. Its products are back in stock.'
          }
        />
      </FormCard>
    </div>
  );
}
