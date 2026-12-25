import type { Metadata } from 'next';
import { CouponsScreen } from '@/features/coupons/components/CouponsScreen';

export const metadata: Metadata = { title: 'Coupons' };

export default function CouponsPage() {
  return <CouponsScreen />;
}
