import type { ReactNode } from 'react';
import { PanelLayout } from '@/components/layout/PanelLayout';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <PanelLayout role="admin">{children}</PanelLayout>;
}
