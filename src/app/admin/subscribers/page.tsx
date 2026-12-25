import type { Metadata } from 'next';
import { SubscribersScreen } from '@/features/subscribers/components/SubscribersScreen';

export const metadata: Metadata = { title: 'Subscribers' };

export default function SubscribersPage() {
  return <SubscribersScreen />;
}
