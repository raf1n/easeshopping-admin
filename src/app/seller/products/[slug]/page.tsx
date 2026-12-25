import type { Metadata } from 'next';
import { ProductScreen } from '@/features/products/components/ProductScreen';

export const metadata: Metadata = { title: 'Edit product' };

export default async function ProductPage({ params }: PageProps<'/seller/products/[slug]'>) {
  return <ProductScreen slug={(await params).slug} />;
}
