'use client';

import { useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { FormPage, FormSection } from '@/components/ui/FormPage';
import { ImageField } from '@/features/uploads/components/ImageField';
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
    <FormPage save={save}>
      <FormSection title="Shop" text="Customers see this at the top of your page.">
        <TextField label="Shop name" name="shopName" defaultValue={shop.shopName} maxLength={100} required />
        <TextArea label="Greeting" name="greetingsMessage" defaultValue={shop.greetingsMessage} />
        <ImageField label="Logo" name="shopLogo" defaultValue={shop.shopLogo} />
        <ImageField label="Cover picture" name="shopCover" defaultValue={shop.shopCover} />
      </FormSection>
      <FormSection title="Address and hours">
        <TextField label="Address" name="shopAddress" defaultValue={shop.shopAddress} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Opens at" name="opensAt" type="time" defaultValue={shop.opensAt} />
          <TextField label="Closes at" name="closeAt" type="time" defaultValue={shop.closeAt} />
        </div>
      </FormSection>
      <FormSection title="Your other pages">
        <SocialLinksField links={links} onChange={setLinks} />
      </FormSection>
      <FormSection title="Search engines">
        <TextField label="Title" name="seoTitle" defaultValue={shop.seoTitle} />
        <TextField label="Description" name="seoDes" defaultValue={shop.seoDes} />
      </FormSection>
    </FormPage>
  );
}
