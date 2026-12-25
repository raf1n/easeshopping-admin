'use client';

import { NumberField, StatusField, TextField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { ImageField } from '@/features/uploads/components/ImageField';
import { Query } from '@/components/ui/Query';
import { useGetFlashSaleBannerQuery, useSaveFlashSaleBannerMutation } from '../flashSaleApi';

export function FlashSaleBannerForm() {
  const [save] = useSaveFlashSaleBannerMutation();
  return (
    <Query of={useGetFlashSaleBannerQuery()}>
      {(banner) => (
        <FormCard title="Banner" save={(values) => save(values).unwrap()}>
          <div className="grid gap-4 md:grid-cols-2">
            <TextField label="Title" name="title" defaultValue={banner.title ?? ''} maxLength={200} />
            <NumberField label="Largest discount (%)" name="offer" max={100} defaultValue={banner.offer ?? ''} />
            <TextField label="Last day" name="time" type="date" defaultValue={banner.time?.slice(0, 10) ?? ''} />
            <StatusField defaultValue={banner.status} />
            <ImageField label="Picture on the home page" name="imageHome" defaultValue={banner.imageHome} />
            <ImageField label="Picture on the flash sale page" name="imageFlash" defaultValue={banner.imageFlash} />
          </div>
        </FormCard>
      )}
    </Query>
  );
}
