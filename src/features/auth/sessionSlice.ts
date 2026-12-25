import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { LoginResponse, Tokens } from '@/types/api';

export type SessionUser = Pick<LoginResponse, 'slug' | 'email' | 'fullName' | 'role' | 'avatar'>;

export interface Session extends Tokens {
  user: SessionUser;
}

export interface SessionState {
  current: Session | null;
  /** False until the saved session has been read, which only happens in the browser. */
  isReady: boolean;
}

const initialState: SessionState = { current: null, isReady: false };

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    sessionLoaded: (_state, { payload }: PayloadAction<Session | null>) => ({ current: payload, isReady: true }),
    sessionStarted: (_state, { payload }: PayloadAction<Session>) => ({ current: payload, isReady: true }),
    tokensRenewed: (state, { payload }: PayloadAction<Tokens>) => {
      if (state.current) Object.assign(state.current, payload);
    },
    sessionUserChanged: (state, { payload }: PayloadAction<Partial<SessionUser>>) => {
      if (state.current) Object.assign(state.current.user, payload);
    },
    sessionEnded: () => ({ current: null, isReady: true }),
  },
  selectors: {
    selectUser: (state) => state.current?.user ?? null,
    selectIsSessionReady: (state) => state.isReady,
  },
});

export const { sessionLoaded, sessionStarted, tokensRenewed, sessionUserChanged, sessionEnded } =
  sessionSlice.actions;
export const { selectUser, selectIsSessionReady } = sessionSlice.selectors;
export const sessionReducer = sessionSlice.reducer;
