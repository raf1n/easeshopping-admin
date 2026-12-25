'use client';

import { Badge } from '@/components/ui/Badge';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import { formatDate, formatMoney } from '@/lib/format';
import { endOfShopDay } from '@/lib/shopDay';
import type { Coupon } from '@/types/api';
import { useDeleteCouponMutation, useGetCouponsQuery, useUpdateCouponMutation } from '../couponsApi';
import { CouponForm } from './CouponForm';

const isOver = ({ expiredDate }: Coupon) => endOfShopDay(expiredDate) <= Date.now();

export function CouponsScreen() {
  const list = useListState();
  const [update] = useUpdateCouponMutation();
  const [remove] = useDeleteCouponMutation();

  const columns: Column<Coupon>[] = [
    { title: 'Name', sortKey: 'name', cell: ({ name }) => name },
    { title: 'Code', sortKey: 'code', cell: ({ code }) => <code className="font-sans font-semibold">{code}</code> },
    { title: 'Discount', isNumber: true, cell: ({ discount: { role, value } }) => (role === 'percent' ? `${value}%` : formatMoney(value)) },
    { title: 'Smallest order', isNumber: true, sortKey: 'minimumPurchase', cell: ({ minimumPurchase }) => formatMoney(minimumPurchase ?? 0) },
    { title: 'Used', sortKey: 'applyQty', cell: ({ applyQty, itemsNumber }) => `${applyQty} of ${itemsNumber}` },
    {
      title: 'Last day',
      sortKey: 'expiredDate',
      cell: (coupon) => (isOver(coupon) ? <Badge tone="bad">Expired</Badge> : formatDate(coupon.expiredDate)),
    },
    {
      title: 'Status',
      sortKey: 'status',
      cell: ({ slug, name, status }) => (
        <StatusToggle name={name} status={status} onChange={(next) => update({ slug, body: { status: next } }).unwrap()} />
      ),
    },
  ];

  return (
    <ListPage
      title="Coupons"
      list={list}
      result={useGetCouponsQuery(list.query)}
      columns={columns}
      nameOf={({ name }) => name}
      searchLabel="name"
      form={{ addLabel: 'Add coupon', render: (coupon, onClose) => <CouponForm coupon={coupon} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
