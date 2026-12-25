import type { Metadata } from 'next';
import { SellerApplicationsScreen } from '@/features/seller-applications/components/SellerApplicationsScreen';

export const metadata: Metadata = { title: 'Seller applications' };

export default function SellerApplicationsPage() {
  return <SellerApplicationsScreen />;
}
