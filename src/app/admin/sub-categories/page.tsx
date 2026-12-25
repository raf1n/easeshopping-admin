import type { Metadata } from 'next';
import { SubCategoriesScreen } from '@/features/categories/components/SubCategoriesScreen';

export const metadata: Metadata = { title: 'Subcategories' };

export default function SubCategoriesPage() {
  return <SubCategoriesScreen />;
}
