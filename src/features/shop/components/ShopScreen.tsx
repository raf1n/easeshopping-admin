'use client';

import { useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { ImageField } from '@/components/ui/ImageField';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { usePanel } from '@/features/auth/PanelContext';
import { useGetUserQuery, useUpdateShopMutation } from '@/features/users/usersApi';
import { SHOP_URL } from '@/lib/config';
import type { Shop } from '@/types/api';
import { linksToSave, type SocialLink } from '../socialLinks';
import { SocialLinksField } from './SocialLinksField';

/** What customers see on the seller's page in the shop. */
export function ShopScreen() {
  const { user } = usePanel();
  return (
    <>
      <PageTitle title="Shop profile">
        <ButtonLink variant="outline" href={`${SHOP_URL}/sellers/${user.slug}`} target="_blank">
          See it in the shop
        </ButtonLink>
      </PageTitle>
      <Query of={useGetUserQuery(user.slug)}>{({ email, shop }) => <ShopForm email={email} shop={shop ?? {}} />}</Query>
    </>
  );
}

function ShopForm({ email, shop }: { email: string; shop: Shop }) {
  const [update] = useUpdateShopMutation();
  const [links, setLinks] = useState<SocialLink[]>(
    (shop.social ?? []).map(({ name = '', url = '' }) => ({ name, url })),
  );

  const save = (values: Record<string, string>) =>
    update({ email, body: { shop: { ...values, social: linksToSave(links) } } }).unwrap();

  return (
    <FormCard save={save}>
      <div className="grid gap-4 md:grid-cols-2">
        <TextField label="Shop name" name="shopName" defaultValue={shop.shopName} maxLength={100} required />
        <TextField label="Address" name="shopAddress" defaultValue={shop.shopAddress} />
        <ImageField label="Logo" name="shopLogo" defaultValue={shop.shopLogo} />
        <ImageField label="Cover picture" name="shopCover" defaultValue={shop.shopCover} />
        <TextField label="Opens at" name="opensAt" type="time" defaultValue={shop.opensAt} />
        <TextField label="Closes at" name="closeAt" type="time" defaultValue={shop.closeAt} />
      </div>
      <TextArea label="Greeting" name="greetingsMessage" defaultValue={shop.greetingsMessage} />
      <SocialLinksField links={links} onChange={setLinks} />
      <div className="grid gap-4 md:grid-cols-2">
        <TextField label="Title for search engines" name="seoTitle" defaultValue={shop.seoTitle} />
        <TextField label="Description for search engines" name="seoDes" defaultValue={shop.seoDes} />
      </div>
    </FormCard>
  );
}
