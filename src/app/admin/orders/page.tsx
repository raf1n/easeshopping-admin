import type { Metadata } from 'next';
import { AdminOrdersScreen } from '@/features/orders/components/AdminOrdersScreen';

export const metadata: Metadata = { title: 'Orders' };

export default function AdminOrdersPage() {
  return <AdminOrdersScreen />;
}
