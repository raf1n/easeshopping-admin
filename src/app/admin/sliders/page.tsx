import type { Metadata } from 'next';
import { SlidersScreen } from '@/features/site-content/components/SlidersScreen';

export const metadata: Metadata = { title: 'Sliders' };

export default function SlidersPage() {
  return <SlidersScreen />;
}
