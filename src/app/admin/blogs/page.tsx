import type { Metadata } from 'next';
import { BlogsScreen } from '@/features/blogs/components/BlogsScreen';

export const metadata: Metadata = { title: 'Posts' };

export default function BlogsPage() {
  return <BlogsScreen />;
}
