'use client';

import { TextField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { ImageField } from '@/features/uploads/components/ImageField';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { ChangePasswordForm } from '@/features/auth/components/ChangePasswordForm';
import { usePanel } from '@/features/auth/PanelContext';
import { sessionUserChanged } from '@/features/auth/sessionSlice';
import { useAppDispatch } from '@/store/hooks';
import { useGetUserQuery, useUpdateProfileMutation } from '../usersApi';

export function ProfileScreen() {
  const { user } = usePanel();
  const dispatch = useAppDispatch();
  const [update] = useUpdateProfileMutation();

  const save = async (body: Record<string, string>) => {
    const { fullName, avatar } = await update({ email: user.email, body }).unwrap();
    dispatch(sessionUserChanged({ fullName, avatar }));
  };

  return (
    <>
      <PageTitle title="Your profile" />
      <div className="grid items-start gap-6 xl:max-w-5xl xl:grid-cols-2">
        <Query of={useGetUserQuery(user.slug)}>
          {({ email, fullName, phone, avatar }) => (
            <FormCard title="Personal details" save={save}>
              <TextField label="Email" type="email" value={email} disabled />
              <TextField label="Name" name="fullName" defaultValue={fullName ?? ''} maxLength={100} required />
              <TextField label="Phone" name="phone" type="tel" defaultValue={phone ?? ''} maxLength={30} />
              <ImageField label="Picture" name="avatar" defaultValue={avatar} />
            </FormCard>
          )}
        </Query>
        <ChangePasswordForm />
      </div>
    </>
  );
}
