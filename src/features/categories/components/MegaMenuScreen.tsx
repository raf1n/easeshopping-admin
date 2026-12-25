'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import type { MegaCategory } from '@/types/api';
import {
  useDeleteMegaCategoryMutation,
  useGetMegaCategoriesQuery,
  useUpdateMegaCategoryMutation,
} from '../megaMenuApi';
import { MegaMenuForm } from './MegaMenuForm';

/** The columns of the shop's category menu, which shows the first three active ones. */
export function MegaMenuScreen() {
  const list = useListState();
  const [update] = useUpdateMegaCategoryMutation();
  const [remove] = useDeleteMegaCategoryMutation();

  const columns: Column<MegaCategory>[] = [
    { title: 'Position', sortKey: 'serial', cell: ({ serial }) => serial },
    { title: 'Category', sortKey: 'catName', cell: ({ catName }) => catName },
    { title: 'Subcategories', cell: ({ subCatList }) => subCatList.map(({ label }) => label).join(', ') },
    {
      title: 'Status',
      sortKey: 'status',
      cell: ({ slug, catName, status }) => (
        <StatusToggle name={catName} status={status} onChange={(next) => update({ slug, body: { status: next } }).unwrap()} />
      ),
    },
  ];

  return (
    <ListPage
      title="Menu columns"
      list={list}
      result={useGetMegaCategoriesQuery(list.query)}
      columns={columns}
      nameOf={({ catName }) => catName}
      searchLabel="category"
      form={{ addLabel: 'Add column', render: (column, onClose) => <MegaMenuForm column={column} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
