'use client';

import type { Column } from '@/components/ui/DataTable';
import { StatusField, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import type { BlogCategory, Status } from '@/types/api';
import {
  useCreateBlogCategoryMutation,
  useDeleteBlogCategoryMutation,
  useGetBlogCategoriesQuery,
  useUpdateBlogCategoryMutation,
} from '../blogCategoriesApi';

export function BlogCategoriesScreen() {
  const [update] = useUpdateBlogCategoryMutation();
  const [remove] = useDeleteBlogCategoryMutation();

  const columns: Column<BlogCategory>[] = [
    { title: 'Name', cell: ({ name }) => name },
    {
      title: 'Status',
      cell: ({ slug, name, status }) => (
        <StatusToggle name={name} status={status} onChange={(next) => update({ slug, body: { status: next } }).unwrap()} />
      ),
    },
  ];

  return (
    <ListPage
      title="Blog categories"
      list={useListState()}
      result={useGetBlogCategoriesQuery()}
      columns={columns}
      nameOf={({ name }) => name}
      form={{ addLabel: 'Add category', render: (row, onClose) => <BlogCategoryForm category={row} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}

function BlogCategoryForm({ category, onClose }: { category?: BlogCategory; onClose: () => void }) {
  const [create] = useCreateBlogCategoryMutation();
  const [update] = useUpdateBlogCategoryMutation();

  const save = ({ name = '', status }: Record<string, string>) => {
    const body = { name, status: status as Status };
    return category ? update({ slug: category.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={category ? 'Edit blog category' : 'Add blog category'} save={save} onClose={onClose}>
      <TextField label="Name" name="name" defaultValue={category?.name} maxLength={100} required />
      <StatusField defaultValue={category?.status} />
    </FormModal>
  );
}
