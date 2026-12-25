import type { Metadata } from 'next';
import { FeaturedCategoriesScreen } from '@/features/categories/components/FeaturedCategoriesScreen';

export const metadata: Metadata = { title: 'Featured categories' };

export default function FeaturedCategoriesPage() {
  return <FeaturedCategoriesScreen />;
}
