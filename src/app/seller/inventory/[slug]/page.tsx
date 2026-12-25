import type { Metadata } from 'next';
import { StockScreen } from '@/features/inventory/components/StockScreen';

export const metadata: Metadata = { title: 'Stock' };

export default async function StockPage({ params }: PageProps<'/seller/inventory/[slug]'>) {
  return <StockScreen slug={(await params).slug} />;
}
