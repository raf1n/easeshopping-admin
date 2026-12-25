'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import type { SubCategory } from '@/types/api';
import {
  useDeleteSubCategoryMutation,
  useGetSubCategoriesQuery,
  useUpdateSubCategoryMutation,
} from '../subCategoriesApi';
import { SubCategoryForm } from './SubCategoryForm';

export function SubCategoriesScreen() {
  const list = useListState();
  const [update] = useUpdateSubCategoryMutation();
  const [remove] = useDeleteSubCategoryMutation();

  const columns: Column<SubCategory>[] = [
    { title: 'Name', sortKey: 'subcatName', cell: ({ subcatName }) => subcatName },
    { title: 'Category', sortKey: 'catName', cell: ({ catName }) => catName },
    {
      title: 'Status',
      sortKey: 'subcatStatus',
      cell: ({ slug, subcatName, subcatStatus }) => (
        <StatusToggle
          name={subcatName}
          status={subcatStatus}
          onChange={(next) => update({ slug, body: { subcatStatus: next } }).unwrap()}
        />
      ),
    },
  ];

  return (
    <ListPage
      title="Subcategories"
      list={list}
      result={useGetSubCategoriesQuery(list.query)}
      columns={columns}
      nameOf={({ subcatName }) => subcatName}
      searchLabel="name"
      form={{
        addLabel: 'Add subcategory',
        render: (subCategory, onClose) => <SubCategoryForm subCategory={subCategory} onClose={onClose} />,
      }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
