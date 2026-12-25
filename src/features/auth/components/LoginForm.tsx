'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { errorMessage } from '@/lib/errorMessage';
import { formValues } from '@/lib/formValues';
import { useLoginMutation } from '../authApi';
import { pathAfterLogin } from '../panelPath';
import { useUser } from '../useUser';

export function LoginForm() {
  const router = useRouter();
  const nextPath = useSearchParams().get('next');
  const user = useUser();
  const [login, { isLoading, error }] = useLoginMutation();

  useEffect(() => {
    if (user && user.role !== 'buyer') router.replace(pathAfterLogin(user.role, nextPath));
  }, [user, router, nextPath]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { email = '', password = '' } = formValues(event.currentTarget);
    login({ email, password });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <TextField label="Password" name="password" type="password" autoComplete="current-password" required />
      {error && (
        <p role="alert" className="text-danger">
          {errorMessage(error)}
        </p>
      )}
      <Button type="submit" disabled={isLoading} className="w-full">
        Log in
      </Button>
      <Link href="/forgot-password" className="block text-center text-brand hover:underline">
        Forgot your password?
      </Link>
    </form>
  );
}
