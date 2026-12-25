'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, type ReactNode } from 'react';
import { Loading } from '@/components/ui/Status';
import { useAppSelector } from '@/store/hooks';
import { PanelContext, type Panel } from '../PanelContext';
import { panelPath, type StaffRole } from '../panelPath';
import { selectIsSessionReady } from '../sessionSlice';
import { useUser } from '../useUser';

/** Shows a panel to people with its role. Everyone else goes to the login page, which knows where they belong. */
export function RequireRole({ role, children }: { role: StaffRole; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useUser();
  const isReady = useAppSelector(selectIsSessionReady);
  const isAllowed = user?.role === role;

  useEffect(() => {
    if (isReady && !isAllowed) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [isReady, isAllowed, router, pathname]);

  const panel = useMemo<Panel | null>(
    () => (user && isAllowed ? { user, role, isAdmin: role === 'admin', base: panelPath(role) } : null),
    [user, role, isAllowed],
  );

  return panel ? <PanelContext value={panel}>{children}</PanelContext> : <Loading />;
}
