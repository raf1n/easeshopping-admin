'use client';

import { Query } from '@/components/ui/Query';
import { usePanel } from '@/features/auth/PanelContext';
import { useGetSellerOrderQuery } from '../ordersApi';
import { Invoice } from './Invoice';
import { OrderHeader } from './OrderHeader';

/** Shows only the seller's own products of the order. An admin changes its status. */
export function SellerOrderScreen({ slug }: { slug: string }) {
  const { user } = usePanel();
  return (
    <>
      <OrderHeader backTo="/seller/orders" />
      <Query of={useGetSellerOrderQuery({ sellerSlug: user.slug, orderSlug: slug })}>
        {(order) => <Invoice order={order} customer={order.userData} sums={[]} />}
      </Query>
    </>
  );
}
