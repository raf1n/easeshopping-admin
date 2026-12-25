import { StatusField, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import type { Status, SubCategory } from '@/types/api';
import { useCreateSubCategoryMutation, useUpdateSubCategoryMutation } from '../subCategoriesApi';
import { CategorySelect } from './CategorySelect';

export function SubCategoryForm({ subCategory, onClose }: { subCategory?: SubCategory; onClose: () => void }) {
  const [create] = useCreateSubCategoryMutation();
  const [update] = useUpdateSubCategoryMutation();

  const save = ({ catSlug = '', subcatName = '', subcatStatus }: Record<string, string>) => {
    const body = { catSlug, subcatName, subcatStatus: subcatStatus as Status };
    return subCategory ? update({ slug: subCategory.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={subCategory ? 'Edit subcategory' : 'Add subcategory'} save={save} onClose={onClose}>
      <CategorySelect defaultValue={subCategory?.catSlug} />
      <TextField label="Name" name="subcatName" defaultValue={subCategory?.subcatName} maxLength={100} required />
      <StatusField name="subcatStatus" defaultValue={subCategory?.subcatStatus} />
    </FormModal>
  );
}
