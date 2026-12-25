import type { Metadata } from 'next';
import { BlogCommentsScreen } from '@/features/blogs/components/BlogCommentsScreen';

export const metadata: Metadata = { title: 'Comments' };

export default function BlogCommentsPage() {
  return <BlogCommentsScreen />;
}
