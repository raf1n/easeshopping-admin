import { safePath } from '@/lib/safePath';

export type StaffRole = 'admin' | 'seller';

export const panelPath = (role: StaffRole) => `/${role}`;

/** The page that asked for the login, when it belongs to the panel of this role. */
export function pathAfterLogin(role: StaffRole, nextPath: string | null): string {
  const panel = panelPath(role);
  const path = safePath(nextPath);
  return path === panel || path.startsWith(`${panel}/`) || path.startsWith(`${panel}?`) ? path : panel;
}
