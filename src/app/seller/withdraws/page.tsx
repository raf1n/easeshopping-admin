import type { Metadata } from 'next';
import { SellerWithdrawsScreen } from '@/features/withdraws/components/SellerWithdrawsScreen';

export const metadata: Metadata = { title: 'Withdrawals' };

export default function SellerWithdrawsPage() {
  return <SellerWithdrawsScreen />;
}
