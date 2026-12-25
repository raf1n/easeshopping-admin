'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { useForgotPasswordMutation } from '../authApi';

export function ForgotPasswordForm() {
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const [isSent, setIsSent] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { email = '' } = formValues(event.currentTarget);
    if (await notify(forgotPassword({ email }).unwrap())) setIsSent(true);
  };

  return (
    <div className="space-y-4">
      {isSent ? (
        <p role="status" className="text-center leading-6">
          If there is an account with this email address, we sent it a link. The link works for one hour, and opens a
          page of the shop. Come back here to log in.
        </p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <TextField label="Email" name="email" type="email" autoComplete="email" required />
          <Button type="submit" disabled={isLoading} className="w-full">
            Send the link
          </Button>
        </form>
      )}
      <Link href="/login" className="block text-center text-brand hover:underline">
        Back to the login page
      </Link>
    </div>
  );
}
