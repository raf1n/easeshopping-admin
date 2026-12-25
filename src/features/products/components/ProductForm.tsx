'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CheckField, NumberField, SelectField, StatusField, TextArea, TextField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { usePanel } from '@/features/auth/PanelContext';
import type { Choices } from '@/features/categories/choicesApi';
import { InputError } from '@/lib/errorMessage';
import { optionsFrom, withCurrent } from '@/lib/options';
import type { Product } from '@/types/api';
import { HIGHLIGHT_NAMES, HIGHLIGHTS } from '../highlights';
import { toProductInput } from '../productInput';
import { useCreateProductMutation, useUpdateProductMutation } from '../productsApi';
import { ImagesField } from './ImagesField';

export function ProductForm({ product, choices }: { product?: Product; choices: Choices }) {
  const router = useRouter();
  const { base, isAdmin } = usePanel();
  const [create] = useCreateProductMutation();
  const [update] = useUpdateProductMutation();
  const [images, setImages] = useState(product?.imageURL ?? []);
  const [catSlug, setCatSlug] = useState(product?.catSlug ?? '');
  const subCategories = choices.subCategories.filter((subCategory) => subCategory.catSlug === catSlug);
  const savedSubCategory = catSlug === product?.catSlug ? product.subCatSlug : null;

  const save = async (values: Record<string, string>) => {
    if (!images.length) throw new InputError('Add at least one picture');
    const body = toProductInput(values, images);
    await (product ? update({ slug: product.slug, body }).unwrap() : create(body).unwrap());
  };

  return (
    <FormCard save={save} onSaved={() => router.push(`${base}/products`)}>
      <ImagesField urls={images} onChange={setImages} />
      <TextField label="Name" name="productName" defaultValue={product?.productName} maxLength={200} required />
      <div className="grid gap-4 md:grid-cols-3">
        <SelectField
          label="Category"
          name="catSlug"
          emptyLabel="Choose a category"
          options={withCurrent(
            optionsFrom(choices.categories, (row) => row.catSlug, (row) => row.catName),
            product?.catSlug,
          )}
          value={catSlug}
          onChange={(event) => setCatSlug(event.target.value)}
          required
        />
        <SelectField
          key={catSlug}
          label="Subcategory"
          name="subCatSlug"
          emptyLabel="None"
          options={withCurrent(
            optionsFrom(subCategories, (row) => row.slug, (row) => row.subcatName),
            savedSubCategory,
          )}
          defaultValue={savedSubCategory ?? ''}
        />
        <SelectField
          label="Brand"
          name="brandSlug"
          emptyLabel="None"
          options={withCurrent(
            optionsFrom(choices.brands, (row) => row.slug, (row) => row.name),
            product?.brandSlug,
          )}
          defaultValue={product?.brandSlug ?? ''}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <NumberField label="Price (৳)" name="price" step={0.01} defaultValue={product?.price} required />
        <NumberField
          label="Offer price (৳)"
          name="offerPrice"
          step={0.01}
          defaultValue={product?.offerPrice || ''}
          hint="Empty means no offer"
        />
        {!product && <NumberField label="Stock" name="stock" step={1} defaultValue={0} required />}
        <NumberField label="Weight (kg)" name="weight" defaultValue={product?.weight ?? ''} />
      </div>
      <TextArea label="Description" name="description" rows={7} defaultValue={product?.description} required />
      <div className="grid gap-4 md:grid-cols-2">
        <TextField label="Title for search engines" name="seoTitle" defaultValue={product?.seoTitle ?? ''} />
        <TextField
          label="Description for search engines"
          name="seoDescription"
          defaultValue={product?.seoDescription ?? ''}
        />
      </div>
      {isAdmin && (
        <fieldset className="flex flex-wrap gap-x-6 gap-y-2">
          <legend className="mb-1.5 font-semibold">Shown in the shop as</legend>
          {HIGHLIGHT_NAMES.map((name) => (
            <CheckField key={name} label={HIGHLIGHTS[name]} name={name} defaultChecked={product?.[name]} />
          ))}
        </fieldset>
      )}
      <StatusField defaultValue={product?.status} />
      {!isAdmin && (
        <p className="text-muted">
          An admin approves new products, and changes to the name, description, pictures or category, before customers
          see them.
        </p>
      )}
    </FormCard>
  );
}
