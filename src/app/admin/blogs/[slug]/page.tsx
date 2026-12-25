import type { Metadata } from 'next';
import { BlogScreen } from '@/features/blogs/components/BlogScreen';

export const metadata: Metadata = { title: 'Edit post' };

export default async function BlogPage({ params }: PageProps<'/admin/blogs/[slug]'>) {
  return <BlogScreen slug={(await params).slug} />;
}
