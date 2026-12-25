import type { Metadata } from 'next';
import { AdminOrderScreen } from '@/features/orders/components/AdminOrderScreen';

export const metadata: Metadata = { title: 'Order' };

export default async function AdminOrderPage({ params }: PageProps<'/admin/orders/[slug]'>) {
  return <AdminOrderScreen slug={(await params).slug} />;
}
