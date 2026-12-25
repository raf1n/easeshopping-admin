import type { Metadata } from 'next';
import { InventoryScreen } from '@/features/inventory/components/InventoryScreen';

export const metadata: Metadata = { title: 'Inventory' };

export default function InventoryPage() {
  return <InventoryScreen />;
}
