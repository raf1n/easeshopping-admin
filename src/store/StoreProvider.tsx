'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { sessionLoaded } from '@/features/auth/sessionSlice';
import { readSession, SESSION_KEY } from '@/features/auth/sessionStorage';
import { makeStore } from './store';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);

  useEffect(() => {
    const loadSession = () => store.dispatch(sessionLoaded(readSession()));
    /** Another tab signed in, signed out or renewed the session. */
    const followOtherTabs = ({ key }: StorageEvent) => {
      if (key === SESSION_KEY || key === null) loadSession();
    };
    loadSession();
    window.addEventListener('storage', followOtherTabs);
    return () => window.removeEventListener('storage', followOtherTabs);
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
