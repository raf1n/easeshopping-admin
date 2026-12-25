import type { ReactNode } from 'react';
import { PanelLayout } from '@/components/layout/PanelLayout';

export default function SellerLayout({ children }: { children: ReactNode }) {
  return <PanelLayout role="seller">{children}</PanelLayout>;
}
