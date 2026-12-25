'use client';

import type { Column } from '@/components/ui/DataTable';
import { FormModal } from '@/components/ui/FormModal';
import { ImageField } from '@/features/uploads/components/ImageField';
import { ListPage } from '@/components/ui/ListPage';
import { PictureName } from '@/components/ui/PictureName';
import { useListState } from '@/hooks/useListState';
import type { FeaturedCategory } from '@/types/api';
import { useGetChoicesQuery } from '../choicesApi';
import {
  useCreateFeaturedCategoryMutation,
  useDeleteFeaturedCategoryMutation,
  useGetFeaturedCategoriesQuery,
  useUpdateFeaturedCategoryMutation,
} from '../featuredCategoriesApi';
import { CategorySelect } from './CategorySelect';

const columns: Column<FeaturedCategory>[] = [
  {
    title: 'Category',
    cell: ({ catName, image, categoriesData }) => (
      <PictureName src={image || categoriesData?.catImage}>{catName}</PictureName>
    ),
  },
];

/** The categories that the home page features. */
export function FeaturedCategoriesScreen() {
  const [remove] = useDeleteFeaturedCategoryMutation();
  return (
    <ListPage
      title="Featured categories"
      list={useListState()}
      result={useGetFeaturedCategoriesQuery()}
      columns={columns}
      nameOf={({ catName }) => catName}
      form={{ addLabel: 'Add category', render: (row, onClose) => <FeaturedCategoryForm row={row} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}

function FeaturedCategoryForm({ row, onClose }: { row?: FeaturedCategory; onClose: () => void }) {
  const { data: choices } = useGetChoicesQuery();
  const [create] = useCreateFeaturedCategoryMutation();
  const [update] = useUpdateFeaturedCategoryMutation();

  const save = ({ catSlug = '', image }: Record<string, string>) => {
    const chosen = choices?.categories.find((category) => category.catSlug === catSlug);
    const body = { catSlug, catName: chosen?.catName ?? row?.catName ?? '', image };
    return row ? update({ slug: row.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={row ? 'Edit featured category' : 'Add featured category'} save={save} onClose={onClose}>
      <CategorySelect defaultValue={row?.catSlug} />
      <ImageField label="Picture" name="image" defaultValue={row?.image} />
    </FormModal>
  );
}
