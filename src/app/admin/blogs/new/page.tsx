import type { Metadata } from 'next';
import { BlogScreen } from '@/features/blogs/components/BlogScreen';

export const metadata: Metadata = { title: 'Write a post' };

export default function BlogPage() {
  return <BlogScreen />;
}
