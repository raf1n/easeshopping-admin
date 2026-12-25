import type { Metadata } from 'next';
import { WithdrawMethodsScreen } from '@/features/withdraws/components/WithdrawMethodsScreen';

export const metadata: Metadata = { title: 'Withdraw methods' };

export default function WithdrawMethodsPage() {
  return <WithdrawMethodsScreen />;
}
