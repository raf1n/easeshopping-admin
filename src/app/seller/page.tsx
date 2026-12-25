import type { Metadata } from 'next';
import { SellerDashboard } from '@/features/dashboard/components/SellerDashboard';

export const metadata: Metadata = { title: 'Dashboard' };

export default function SellerDashboardPage() {
  return <SellerDashboard />;
}
