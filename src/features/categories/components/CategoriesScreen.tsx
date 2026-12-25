'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { PictureName } from '@/components/ui/PictureName';
import { useListState } from '@/hooks/useListState';
import type { Category } from '@/types/api';
import { useDeleteCategoryMutation, useGetCategoriesQuery, useUpdateCategoryMutation } from '../categoriesApi';
import { CategoryForm } from './CategoryForm';

export function CategoriesScreen() {
  const list = useListState();
  const [update] = useUpdateCategoryMutation();
  const [remove] = useDeleteCategoryMutation();

  const columns: Column<Category>[] = [
    { title: 'Name', sortKey: 'catName', cell: ({ catName, catImage }) => <PictureName src={catImage}>{catName}</PictureName> },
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
