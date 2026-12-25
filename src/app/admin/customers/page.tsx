import type { Metadata } from 'next';
import { CustomersScreen } from '@/features/users/components/CustomersScreen';

export const metadata: Metadata = { title: 'Customers' };

export default function CustomersPage() {
  return <CustomersScreen />;
}
