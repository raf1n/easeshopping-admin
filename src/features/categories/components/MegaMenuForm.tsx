import { useState } from 'react';
import { CheckField, NumberField, StatusField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import type { MegaCategory, Status } from '@/types/api';
import { useGetChoicesQuery } from '../choicesApi';
import { useCreateMegaCategoryMutation, useUpdateMegaCategoryMutation } from '../megaMenuApi';
import { CategorySelect } from './CategorySelect';

const CHOSEN = 'subCategory:';

export function MegaMenuForm({ column, onClose }: { column?: MegaCategory; onClose: () => void }) {
  const { data: choices } = useGetChoicesQuery();
  const [create] = useCreateMegaCategoryMutation();
  const [update] = useUpdateMegaCategoryMutation();
  const [catSlug, setCatSlug] = useState(column?.catSlug ?? '');
  const subCategories = choices?.subCategories.filter((subCategory) => subCategory.catSlug === catSlug) ?? [];
  const isChosen = (slug: string) => column?.subCatList.some(({ value }) => value === slug);

  const save = (values: Record<string, string>) => {
    const body = {
      catSlug,
      catName: choices?.categories.find((category) => category.catSlug === catSlug)?.catName ?? column?.catName ?? '',
      serial: Number(values.serial),
      status: values.status as Status,
      subCatList: subCategories
        .filter(({ slug }) => values[CHOSEN + slug])
        .map(({ slug, subcatName }) => ({ value: slug, label: subcatName })),
    };
    return column ? update({ slug: column.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={column ? 'Edit menu column' : 'Add menu column'} save={save} onClose={onClose}>
      <CategorySelect defaultValue={column?.catSlug} onChange={(event) => setCatSlug(event.target.value)} />
      <fieldset key={catSlug} className="space-y-2">
        <legend className="mb-1.5 font-semibold">Subcategories in this column</legend>
        {subCategories.map(({ slug, subcatName }) => (
          <CheckField key={slug} label={subcatName} name={CHOSEN + slug} defaultChecked={isChosen(slug)} />
        ))}
        {!subCategories.length && (
          <p className="text-muted">{catSlug ? 'This category has no subcategories.' : 'Choose a category first.'}</p>
        )}
      </fieldset>
      <NumberField label="Position" name="serial" step={1} defaultValue={column?.serial ?? 1} required />
      <StatusField defaultValue={column?.status} />
    </FormModal>
  );
}
