import type { Metadata } from 'next';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm';

export const metadata: Metadata = { title: 'Forgot your password?' };

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Forgot your password?" text="We send you a link to choose a new one.">
      <ForgotPasswordForm />
    </AuthCard>
  );
}
