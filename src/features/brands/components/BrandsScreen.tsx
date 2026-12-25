'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { Thumbnail } from '@/components/ui/Thumbnail';
import { useListState } from '@/hooks/useListState';
import type { Brand } from '@/types/api';
import { useDeleteBrandMutation, useGetBrandsQuery, useUpdateBrandMutation } from '../brandsApi';
import { BrandForm } from './BrandForm';

export function BrandsScreen() {
  const list = useListState();
  const [update] = useUpdateBrandMutation();
  const [remove] = useDeleteBrandMutation();

  const columns: Column<Brand>[] = [
    { title: 'Logo', cell: ({ logo }) => <Thumbnail src={logo} /> },
    { title: 'Name', sortKey: 'name', cell: ({ name }) => name },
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
      title="Brands"
      list={list}
      result={useGetBrandsQuery(list.query)}
      columns={columns}
      nameOf={({ name }) => name}
      searchLabel="name"
      form={{ addLabel: 'Add brand', render: (brand, onClose) => <BrandForm brand={brand} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
