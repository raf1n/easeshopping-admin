import type { Metadata } from 'next';
import { CustomerScreen } from '@/features/users/components/CustomerScreen';

export const metadata: Metadata = { title: 'Customer' };

export default async function CustomerPage({ params }: PageProps<'/admin/customers/[slug]'>) {
  return <CustomerScreen slug={(await params).slug} />;
}
