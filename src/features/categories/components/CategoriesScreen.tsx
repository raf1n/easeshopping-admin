'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { Thumbnail } from '@/components/ui/Thumbnail';
import { useListState } from '@/hooks/useListState';
import type { Category } from '@/types/api';
import { useDeleteCategoryMutation, useGetCategoriesQuery, useUpdateCategoryMutation } from '../categoriesApi';
import { CategoryForm } from './CategoryForm';

export function CategoriesScreen() {
  const list = useListState();
  const [update] = useUpdateCategoryMutation();
  const [remove] = useDeleteCategoryMutation();

  const columns: Column<Category>[] = [
    { title: 'Picture', cell: ({ catImage }) => <Thumbnail src={catImage} /> },
    { title: 'Name', sortKey: 'catName', cell: ({ catName }) => catName },
    {
      title: 'Status',
      sortKey: 'catStatus',
      cell: ({ catSlug, catName, catStatus }) => (
        <StatusToggle
          name={catName}
          status={catStatus}
          onChange={(next) => update({ slug: catSlug, body: { catStatus: next } }).unwrap()}
        />
      ),
    },
  ];

  return (
    <ListPage
      title="Categories"
      list={list}
      result={useGetCategoriesQuery(list.query)}
      columns={columns}
      nameOf={({ catName }) => catName}
      searchLabel="name"
      form={{
        addLabel: 'Add category',
        render: (category, onClose) => <CategoryForm category={category} onClose={onClose} />,
      }}
      onDelete={({ catSlug }) => remove(catSlug).unwrap()}
    />
  );
}
