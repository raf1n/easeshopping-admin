'use client';

import Link from 'next/link';
import { Suspense, useState, type ReactNode } from 'react';
import { FaBars, FaExternalLinkAlt, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';
import { Loading } from '@/components/ui/Status';
import { RequireRole } from '@/features/auth/components/RequireRole';
import { usePanel } from '@/features/auth/PanelContext';
import type { StaffRole } from '@/features/auth/panelPath';
import { useLogOut } from '@/features/auth/useLogOut';
import { SHOP_URL } from '@/lib/config';
import { Sidebar } from './Sidebar';

export function PanelLayout({ role, children }: { role: StaffRole; children: ReactNode }) {
  return (
    <RequireRole role={role}>
      <Frame>{children}</Frame>
    </RequireRole>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="lg:pl-60 print:pl-0">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 overflow-y-auto bg-white shadow-md lg:block print:hidden">
        <Sidebar />
      </aside>
      {isMenuOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setIsMenuOpen(false)}>
          <div className="h-full w-64 overflow-y-auto bg-white" onClick={(event) => event.stopPropagation()}>
            <Sidebar onNavigate={() => setIsMenuOpen(false)} />
          </div>
        </div>
      )}
      <TopBar isMenuOpen={isMenuOpen} onMenu={() => setIsMenuOpen(!isMenuOpen)} />
      <main className="p-4 sm:p-6 print:p-0">
        <Suspense fallback={<Loading />}>{children}</Suspense>
      </main>
    </div>
  );
}

function TopBar({ isMenuOpen, onMenu }: { isMenuOpen: boolean; onMenu: () => void }) {
  const { user, base } = usePanel();
  const logOut = useLogOut();
  return (
    <header className="flex h-16 items-center gap-5 bg-brand px-4 text-white sm:px-6 print:hidden">
      <button type="button" aria-label="Menu" aria-expanded={isMenuOpen} onClick={onMenu} className="p-2 lg:hidden">
        <FaBars size={18} />
      </button>
      <a href={SHOP_URL} target="_blank" rel="noopener" className="flex items-center gap-2 hover:underline">
        <FaExternalLinkAlt aria-hidden size={12} /> Visit the shop
      </a>
      <Link href={`${base}/profile`} className="ml-auto flex min-w-0 items-center gap-2 hover:underline">
        <FaUserCircle aria-hidden size={20} className="shrink-0" />
        <span className="truncate">{user.fullName || user.email}</span>
      </Link>
      <button type="button" onClick={logOut} className="flex shrink-0 items-center gap-2 hover:underline">
        <FaSignOutAlt aria-hidden /> Log out
      </button>
    </header>
  );
}
