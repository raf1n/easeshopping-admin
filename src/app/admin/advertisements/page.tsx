import type { Metadata } from 'next';
import { AdvertisementsScreen } from '@/features/site-content/components/AdvertisementsScreen';

export const metadata: Metadata = { title: 'Advertisements' };

export default function AdvertisementsPage() {
  return <AdvertisementsScreen />;
}
