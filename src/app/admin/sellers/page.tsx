import type { Metadata } from 'next';
import { SellersScreen } from '@/features/users/components/SellersScreen';

export const metadata: Metadata = { title: 'Sellers' };

export default function SellersPage() {
  return <SellersScreen />;
}
