import type { Metadata } from 'next';
import { BrandsScreen } from '@/features/brands/components/BrandsScreen';

export const metadata: Metadata = { title: 'Brands' };

export default function BrandsPage() {
  return <BrandsScreen />;
}
