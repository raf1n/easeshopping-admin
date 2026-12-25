import type { Metadata } from 'next';
import { ReviewsScreen } from '@/features/reviews/components/ReviewsScreen';

export const metadata: Metadata = { title: 'Reviews' };

export default function ReviewsPage() {
  return <ReviewsScreen />;
}
