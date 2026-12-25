import { useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { SelectField, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { useGetProductsQuery } from '@/features/products/productsApi';
import { optionsFrom } from '@/lib/options';
import { useAddToFlashSaleMutation } from '../flashSaleApi';

const CHOICES = 20;

export function AddFlashSaleProduct() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        <LuPlus aria-hidden /> Add product
      </Button>
      {isOpen && <AddProductForm onClose={() => setIsOpen(false)} />}
    </>
  );
}

function AddProductForm({ onClose }: { onClose: () => void }) {
  const [search, setSearch] = useState('');
  const { data } = useGetProductsQuery({ search, limit: CHOICES, sortBy: 'productName', sortType: 'asc' });
  const [add] = useAddToFlashSaleMutation();
  return (
    <FormModal
      title="Add a product to the flash sale"
      saveLabel="Add"
      savedMessage="Added"
      save={({ productSlug = '' }) => add({ productSlug }).unwrap()}
      onClose={onClose}
    >
      <TextField
        label="Find a product"
        type="search"
        maxLength={100}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <SelectField
        label="Product"
        name="productSlug"
        size={8}
        className="h-auto py-1"
        options={optionsFrom(data?.items, ({ slug }) => slug, ({ productName }) => productName)}
        required
      />
    </FormModal>
  );
}
