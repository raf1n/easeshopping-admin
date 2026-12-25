'use client';

import { LuEye } from 'react-icons/lu';
import { IconLink } from '@/components/ui/Button';
import { ListPage } from '@/components/ui/ListPage';
import { useListState } from '@/hooks/useListState';
import { ORDER_STATUSES } from '../orderLabels';
import { canDeleteOrder } from '../orderRules';
import { useDeleteOrderMutation, useGetOrdersQuery } from '../ordersApi';
import { orderColumns } from './orderColumns';

export function AdminOrdersScreen() {
  const list = useListState();
  const [remove] = useDeleteOrderMutation();
  return (
    <ListPage
      title="Orders"
      list={list}
      result={useGetOrdersQuery({ ...list.pageQuery, orderStatus: list.filter })}
      columns={orderColumns}
      nameOf={({ slug }) => slug}
      searchLabel="order number"
      filter={{ label: 'Status', options: ORDER_STATUSES }}
      rowActions={({ slug }) => (
        <IconLink label={`Open ${slug}`} href={`/admin/orders/${slug}`}>
          <LuEye aria-hidden />
        </IconLink>
      )}
      onDelete={({ slug }) => remove(slug).unwrap()}
      canDelete={canDeleteOrder}
    />
  );
}
