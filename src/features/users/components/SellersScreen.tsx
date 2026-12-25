'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import { SHOP_URL } from '@/lib/config';
import type { Seller } from '@/types/api';
import { useDeleteUserMutation, useGetSellersQuery, useSetSellerStatusMutation } from '../usersApi';
import { nameOfPerson, PERSON_FILTER, personColumns } from './personColumns';

export function SellersScreen() {
  const list = useListState();
  const [setStatus] = useSetSellerStatusMutation();
  const [remove] = useDeleteUserMutation();

  const columns: Column<Seller>[] = [
    ...personColumns,
    {
      title: 'Shop',
      cell: ({ slug, shop }) => (
        <a href={`${SHOP_URL}/sellers/${slug}`} target="_blank" rel="noopener" className="text-brand hover:underline">
          {shop?.shopName || 'Open the shop'}
        </a>
      ),
    },
    {
      title: 'Status',
      sortKey: 'status',
      cell: (seller) => (
        <StatusToggle
          name={nameOfPerson(seller)}
          status={seller.status}
          onChange={(status) => setStatus({ slug: seller.slug, status }).unwrap()}
        />
      ),
    },
  ];

  return (
    <ListPage
      title="Sellers"
      list={list}
      result={useGetSellersQuery({ ...list.pageQuery, status: list.filter })}
      columns={columns}
      nameOf={nameOfPerson}
      searchLabel="name"
      filter={PERSON_FILTER}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
