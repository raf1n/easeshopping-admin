import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { LoginForm } from '@/features/auth/components/LoginForm';

export const metadata: Metadata = { title: 'Log in' };

export default function LoginPage() {
  return (
    <AuthCard title="Log in" text="For admins and sellers">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
