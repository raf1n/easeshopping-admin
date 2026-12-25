import { combineReducers, configureStore, type Middleware } from '@reduxjs/toolkit';
import { sessionReducer, type SessionState } from '@/features/auth/sessionSlice';
import { saveSession } from '@/features/auth/sessionStorage';
import { baseApi } from './baseApi';

const rootReducer = combineReducers({
  session: sessionReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

/** Saves the session at once, so that other tabs never see tokens that were already used. */
const persistSession: Middleware<object, { session: SessionState }> = (store) => (next) => (action) => {
  const before = store.getState().session;
  const result = next(action);
  const after = store.getState().session;
  if (after.isReady && after.current !== before.current) saveSession(after.current);
  return result;
};

export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefault) => getDefault().concat(persistSession, baseApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore['dispatch'];
