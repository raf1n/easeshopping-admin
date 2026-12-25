import type { Metadata } from 'next';
import { MegaMenuScreen } from '@/features/categories/components/MegaMenuScreen';

export const metadata: Metadata = { title: 'Menu columns' };

export default function MegaMenuPage() {
  return <MegaMenuScreen />;
}
