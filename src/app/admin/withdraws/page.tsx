import type { Metadata } from 'next';
import { AdminWithdrawsScreen } from '@/features/withdraws/components/AdminWithdrawsScreen';

export const metadata: Metadata = { title: 'Withdrawals' };

export default function AdminWithdrawsPage() {
  return <AdminWithdrawsScreen />;
}
