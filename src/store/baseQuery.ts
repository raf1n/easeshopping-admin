import {
  fetchBaseQuery,
  type BaseQueryApi,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { sessionEnded, sessionLoaded, tokensRenewed, type SessionState } from '@/features/auth/sessionSlice';
import { readSession } from '@/features/auth/sessionStorage';
import { API_URL } from '@/lib/config';
import { runExclusively } from '@/lib/runExclusively';
import type { Tokens } from '@/types/api';

type StateWithSession = { session: SessionState };

const accessTokenOf = (state: unknown) => (state as StateWithSession).session.current?.accessToken;

const sendRequest = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = accessTokenOf(getState());
    if (token) headers.set('authorization', `Bearer ${token}`);
    return headers;
  },
});

/** Every request goes through here. An expired access token is renewed once, and the request repeated. */
export const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  const token = accessTokenOf(api.getState());
  const result = await sendRequest(args, api, extraOptions);
  if (result.error?.status !== 401 || !token) return result;

  const isRenewed = await runExclusively('session-renewal', () => renewSession(token, api, extraOptions));
  return isRenewed ? sendRequest(args, api, extraOptions) : result;
};

/** A refresh token works once, so only one request, in one tab, may use it. */
async function renewSession(expiredToken: string, api: BaseQueryApi, extraOptions: object): Promise<boolean> {
  const saved = readSession();
  if (!saved) {
    api.dispatch(sessionEnded());
    return false;
  }
  if (saved.accessToken !== expiredToken) {
    api.dispatch(sessionLoaded(saved));
    return true;
  }

  const { data, error } = await sendRequest(
    { url: '/auth/refresh', method: 'POST', body: { refreshToken: saved.refreshToken } },
    api,
    extraOptions,
  );
  if (data) api.dispatch(tokensRenewed(data as Tokens));
  if (error?.status === 401) api.dispatch(sessionEnded());
  return Boolean(data);
}
