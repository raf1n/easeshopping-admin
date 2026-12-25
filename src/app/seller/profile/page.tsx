import type { Metadata } from 'next';
import { ProfileScreen } from '@/features/users/components/ProfileScreen';

export const metadata: Metadata = { title: 'Your profile' };

export default function ProfilePage() {
  return <ProfileScreen />;
}
