'use client';

import type { Column } from '@/components/ui/DataTable';
import { FormModal } from '@/components/ui/FormModal';
import { ImageField } from '@/features/uploads/components/ImageField';
import { ListPage } from '@/components/ui/ListPage';
import { PictureName } from '@/components/ui/PictureName';
import { useListState } from '@/hooks/useListState';
import type { PopularCategory } from '@/types/api';
import {
  useCreatePopularCategoryMutation,
  useDeletePopularCategoryMutation,
  useGetPopularCategoriesQuery,
  useUpdatePopularCategoryMutation,
} from '../popularCategoriesApi';
import { CategorySelect } from './CategorySelect';

const nameOf = ({ categoriesData, catSlug }: PopularCategory) => categoriesData?.catName ?? catSlug;

const columns: Column<PopularCategory>[] = [
  {
    title: 'Category',
    cell: (row) => <PictureName src={row.catImage || row.categoriesData?.catImage}>{nameOf(row)}</PictureName>,
  },
];

/** The categories that the home page shows as popular. */
export function PopularCategoriesScreen() {
  const [remove] = useDeletePopularCategoryMutation();
  return (
    <ListPage
      title="Popular categories"
      list={useListState()}
      result={useGetPopularCategoriesQuery()}
      columns={columns}
      nameOf={nameOf}
      form={{ addLabel: 'Add category', render: (row, onClose) => <PopularCategoryForm row={row} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}

function PopularCategoryForm({ row, onClose }: { row?: PopularCategory; onClose: () => void }) {
  const [create] = useCreatePopularCategoryMutation();
  const [update] = useUpdatePopularCategoryMutation();

  const save = ({ catSlug = '', catImage }: Record<string, string>) => {
    const body = { catSlug, catImage };
    return row ? update({ slug: row.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={row ? 'Edit popular category' : 'Add popular category'} save={save} onClose={onClose}>
      <CategorySelect defaultValue={row?.catSlug} />
      <ImageField label="Picture" name="catImage" defaultValue={row?.catImage} />
    </FormModal>
  );
}
