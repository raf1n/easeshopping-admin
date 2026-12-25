import type { Metadata } from 'next';
import { PopularCategoriesScreen } from '@/features/categories/components/PopularCategoriesScreen';

export const metadata: Metadata = { title: 'Popular categories' };

export default function PopularCategoriesPage() {
  return <PopularCategoriesScreen />;
}
