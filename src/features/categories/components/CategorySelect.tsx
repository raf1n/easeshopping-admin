import type { ComponentProps } from 'react';
import { SelectField } from '@/components/ui/Field';
import { Loading } from '@/components/ui/Status';
import { optionsFrom, withCurrent } from '@/lib/options';
import { useGetChoicesQuery } from '../choicesApi';

type CategorySelectProps = Pick<ComponentProps<typeof SelectField>, 'onChange'> & { defaultValue?: string };

export function CategorySelect({ defaultValue, onChange }: CategorySelectProps) {
  const { data } = useGetChoicesQuery();
  if (!data) return <Loading />;
  const options = optionsFrom(data.categories, ({ catSlug }) => catSlug, ({ catName }) => catName);
  return (
    <SelectField
      label="Category"
      name="catSlug"
      emptyLabel="Choose a category"
      options={withCurrent(options, defaultValue)}
      defaultValue={defaultValue}
      onChange={onChange}
      required
    />
  );
}
