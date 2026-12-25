import { TextField } from '@/components/ui/Field';

export const MIN_PASSWORD_LENGTH = 8;

export function NewPasswordField({ name = 'password', label = 'Password' }: { name?: string; label?: string }) {
  return (
    <TextField
      label={label}
      name={name}
      type="password"
      autoComplete="new-password"
      minLength={MIN_PASSWORD_LENGTH}
      maxLength={128}
      hint={`At least ${MIN_PASSWORD_LENGTH} characters`}
      required
    />
  );
}
