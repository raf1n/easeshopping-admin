import type { Metadata } from 'next';
import { ProductScreen } from '@/features/products/components/ProductScreen';

export const metadata: Metadata = { title: 'Add product' };

export default function ProductPage() {
  return <ProductScreen />;
}
