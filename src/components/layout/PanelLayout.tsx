'use client';

import Link from 'next/link';
import { Suspense, useState, type ReactNode } from 'react';
import { LuMenu } from 'react-icons/lu';
import { Loading } from '@/components/ui/Status';
import { RequireRole } from '@/features/auth/components/RequireRole';
import { usePanel } from '@/features/auth/PanelContext';
import type { StaffRole } from '@/features/auth/panelPath';
import { Logo } from './Logo';
import { MenuDrawer } from './MenuDrawer';
import { Sidebar } from './Sidebar';

export function PanelLayout({ role, children }: { role: StaffRole; children: ReactNode }) {
  return (
    <RequireRole role={role}>
      <Frame>{children}</Frame>
    </RequireRole>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="lg:pl-62 print:pl-0">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-62 border-r border-line bg-surface lg:block print:hidden">
        <Sidebar />
      </aside>
      <MobileBar />
      <main className="mx-auto max-w-[1440px] px-4 pt-6 pb-16 sm:px-8 lg:px-10 lg:pt-8 print:p-0">
        <Suspense fallback={<Loading />}>{children}</Suspense>
      </main>
    </div>
  );
}

/** Small screens have no room for the sidebar, so it opens from here. */
function MobileBar() {
  const { base } = usePanel();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b border-line bg-white px-2 sm:px-6 lg:hidden print:hidden">
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(true)}
        className="grid size-10 place-items-center rounded-lg hover:bg-surface"
      >
        <LuMenu aria-hidden size={20} />
      </button>
      <Link href={base} aria-label="Dashboard" className="flex">
        <Logo />
      </Link>
      {isMenuOpen && <MenuDrawer onClose={() => setIsMenuOpen(false)} />}
    </header>
  );
}
