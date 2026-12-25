'use client';

import { LuEye } from 'react-icons/lu';
import { IconLink } from '@/components/ui/Button';
import { ListPage } from '@/components/ui/ListPage';
import { usePanel } from '@/features/auth/PanelContext';
import { useListState } from '@/hooks/useListState';
import { ORDER_STATUSES } from '../orderLabels';
import { useGetSellerOrdersQuery } from '../ordersApi';
import { orderColumns } from './orderColumns';

export function SellerOrdersScreen() {
  const { user } = usePanel();
  const list = useListState();
  return (
    <ListPage
      title="Orders"
      list={list}
      result={useGetSellerOrdersQuery({ ...list.pageQuery, orderStatus: list.filter, sellerSlug: user.slug })}
      columns={orderColumns}
      nameOf={({ slug }) => slug}
      searchLabel="order number"
      filter={{ label: 'Status', options: ORDER_STATUSES }}
      rowActions={({ slug }) => (
        <IconLink label={`Open ${slug}`} href={`/seller/orders/${slug}`}>
          <LuEye aria-hidden />
        </IconLink>
      )}
    />
  );
}
