import type { Metadata } from 'next';
import { ProductsScreen } from '@/features/products/components/ProductsScreen';

export const metadata: Metadata = { title: 'Products' };

export default function ProductsPage() {
  return <ProductsScreen />;
}
