'use client';

import { FormCard } from '@/components/ui/FormCard';
import { TextField } from '@/components/ui/Field';
import { useChangePasswordMutation } from '../authApi';
import { NewPasswordField } from './NewPasswordField';

export function ChangePasswordForm() {
  const [changePassword] = useChangePasswordMutation();
  return (
    <FormCard
      title="Password"
      saveLabel="Change password"
      savedMessage="Your password is changed. Other devices are logged out"
      save={({ currentPassword = '', newPassword = '' }) => changePassword({ currentPassword, newPassword }).unwrap()}
      onSaved={(form) => form.reset()}
    >
      <TextField label="Current password" name="currentPassword" type="password" autoComplete="current-password" required />
      <NewPasswordField name="newPassword" label="New password" />
    </FormCard>
  );
}
