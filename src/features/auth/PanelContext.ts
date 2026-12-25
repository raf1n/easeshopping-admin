import { createContext, useContext } from 'react';
import type { StaffRole } from './panelPath';
import type { SessionUser } from './sessionSlice';

export interface Panel {
  user: SessionUser;
  role: StaffRole;
  isAdmin: boolean;
  /** Where this panel's pages start: "/admin" or "/seller". */
  base: string;
}

export const PanelContext = createContext<Panel | null>(null);

/** Admins and sellers share many screens. This tells a screen whose panel it is in. */
export function usePanel(): Panel {
  const panel = useContext(PanelContext);
  if (!panel) throw new Error('usePanel works only inside a panel');
  return panel;
}
