import type { Metadata } from 'next';
import { SellerOrdersScreen } from '@/features/orders/components/SellerOrdersScreen';

export const metadata: Metadata = { title: 'Orders' };

export default function SellerOrdersPage() {
  return <SellerOrdersScreen />;
}
