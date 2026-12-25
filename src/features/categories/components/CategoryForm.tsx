import { StatusField, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ImageField } from '@/features/uploads/components/ImageField';
import type { Category, Status } from '@/types/api';
import { useCreateCategoryMutation, useUpdateCategoryMutation } from '../categoriesApi';

export function CategoryForm({ category, onClose }: { category?: Category; onClose: () => void }) {
  const [create] = useCreateCategoryMutation();
  const [update] = useUpdateCategoryMutation();

  const save = ({ catName = '', catImage, catStatus }: Record<string, string>) => {
    const body = { catName, catImage, catStatus: catStatus as Status };
    return category ? update({ slug: category.catSlug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={category ? 'Edit category' : 'Add category'} save={save} onClose={onClose}>
      <TextField label="Name" name="catName" defaultValue={category?.catName} maxLength={100} required />
      <ImageField label="Picture" name="catImage" defaultValue={category?.catImage} />
      <StatusField name="catStatus" defaultValue={category?.catStatus} />
    </FormModal>
  );
}
