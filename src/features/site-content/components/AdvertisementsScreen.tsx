'use client';

import { StatusField, TextField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { ImageField } from '@/features/uploads/components/ImageField';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import type { Advertisement } from '@/types/api';
import { useGetAdvertisementsQuery, useUpdateAdvertisementMutation } from '../siteContentApi';

/** The banners of the home page. Each one has a fixed place. */
export function AdvertisementsScreen() {
  return (
    <>
      <PageTitle title="Advertisements" />
      <Query of={useGetAdvertisementsQuery()}>
        {(advertisements) => (
          <div className="grid items-start gap-6 xl:grid-cols-2">
            {advertisements.map((advertisement) => (
              <AdvertisementForm key={advertisement.id} advertisement={advertisement} />
            ))}
          </div>
        )}
      </Query>
    </>
  );
}

function AdvertisementForm({ advertisement }: { advertisement: Advertisement }) {
  const { slug, adName, adImage, titleOne, titleTwo, badge, categoryLink, status } = advertisement;
  const [update] = useUpdateAdvertisementMutation();
  return (
    <FormCard title={adName} save={(body) => update({ slug, body }).unwrap()}>
      <ImageField label="Picture" name="adImage" defaultValue={adImage} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="First line" name="titleOne" defaultValue={titleOne ?? ''} />
        <TextField label="Second line" name="titleTwo" defaultValue={titleTwo ?? ''} />
        <TextField label="Label" name="badge" defaultValue={badge ?? ''} />
        <TextField label="Link" name="categoryLink" defaultValue={categoryLink ?? ''} />
      </div>
      <StatusField defaultValue={status} />
    </FormCard>
  );
}
