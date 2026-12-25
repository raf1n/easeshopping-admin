import type { Metadata } from 'next';
import { ShopScreen } from '@/features/shop/components/ShopScreen';

export const metadata: Metadata = { title: 'Shop profile' };

export default function ShopPage() {
  return <ShopScreen />;
}
