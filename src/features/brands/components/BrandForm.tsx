import { StatusField, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ImageField } from '@/features/uploads/components/ImageField';
import type { Brand, Status } from '@/types/api';
import { useCreateBrandMutation, useUpdateBrandMutation } from '../brandsApi';

export function BrandForm({ brand, onClose }: { brand?: Brand; onClose: () => void }) {
  const [create] = useCreateBrandMutation();
  const [update] = useUpdateBrandMutation();

  const save = ({ name = '', logo, status }: Record<string, string>) => {
    const body = { name, logo, status: status as Status };
    return brand ? update({ slug: brand.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={brand ? 'Edit brand' : 'Add brand'} save={save} onClose={onClose}>
      <TextField label="Name" name="name" defaultValue={brand?.name} maxLength={100} required />
      <ImageField label="Logo" name="logo" defaultValue={brand?.logo} />
      <StatusField defaultValue={brand?.status} />
    </FormModal>
  );
}
