import type { Metadata } from 'next';
import { SellerOrderScreen } from '@/features/orders/components/SellerOrderScreen';

export const metadata: Metadata = { title: 'Order' };

export default async function SellerOrderPage({ params }: PageProps<'/seller/orders/[slug]'>) {
  return <SellerOrderScreen slug={(await params).slug} />;
}
