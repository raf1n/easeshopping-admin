import type { Metadata } from 'next';
import { BlogCategoriesScreen } from '@/features/blogs/components/BlogCategoriesScreen';

export const metadata: Metadata = { title: 'Blog categories' };

export default function BlogCategoriesPage() {
  return <BlogCategoriesScreen />;
}
