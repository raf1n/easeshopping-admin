import type { Metadata } from 'next';
import { AdminsScreen } from '@/features/users/components/AdminsScreen';

export const metadata: Metadata = { title: 'Admins' };

export default function AdminsPage() {
  return <AdminsScreen />;
}
