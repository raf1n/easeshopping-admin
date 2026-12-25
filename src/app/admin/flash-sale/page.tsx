import type { Metadata } from 'next';
import { FlashSaleScreen } from '@/features/flash-sale/components/FlashSaleScreen';

export const metadata: Metadata = { title: 'Flash sale' };

export default function FlashSalePage() {
  return <FlashSaleScreen />;
}
