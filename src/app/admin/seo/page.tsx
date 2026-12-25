import type { Metadata } from 'next';
import { SeoScreen } from '@/features/site-content/components/SeoScreen';

export const metadata: Metadata = { title: 'Search engines' };

export default function SeoPage() {
  return <SeoScreen />;
}
