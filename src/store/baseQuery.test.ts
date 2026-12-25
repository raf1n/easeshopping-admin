import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sessionStarted, type Session } from '@/features/auth/sessionSlice';
import { readSession, saveSession } from '@/features/auth/sessionStorage';
import { baseApi } from './baseApi';
import { makeStore } from './store';

const session: Session = {
  accessToken: 'old-access',
  refreshToken: 'old-refresh',
  user: { slug: 'ann', email: 'ann@example.com', fullName: 'Ann', role: 'buyer' },
};
const renewed = { accessToken: 'new-access', refreshToken: 'new-refresh' };

const testApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getThing: build.query<{ id: number }, number>({ query: (id) => `/things/${id}` }),
  }),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

/** Accepts only the new access token, and exchanges each refresh token once. */
function fakeBackend({ refreshStatus = 200 } = {}) {
  const refreshes: string[] = [];
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    if (request.url.endsWith('/auth/refresh')) {
      refreshes.push((await request.json()).refreshToken);
      return refreshStatus === 200 ? json(renewed) : json({ message: 'Log in again' }, refreshStatus);
    }
    return request.headers.get('authorization') === 'Bearer new-access'
      ? json({ id: 1 })
      : json({ message: 'Unauthorized' }, 401);
  });
  vi.stubGlobal('fetch', fetchMock);
  return { refreshes, fetchMock };
}

function signedInStore() {
  const store = makeStore();
  store.dispatch(sessionStarted(session));
  return store;
}

describe('baseQuery', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it('renews an expired session and repeats the request', async () => {
    fakeBackend();
    const store = signedInStore();

    const result = await store.dispatch(testApi.endpoints.getThing.initiate(1));

    expect(result.data).toEqual({ id: 1 });
    expect(store.getState().session.current).toEqual({ ...session, ...renewed });
    expect(readSession()).toEqual({ ...session, ...renewed });
  });

  it('renews only once when several requests fail together', async () => {
    const { refreshes } = fakeBackend();
    const store = signedInStore();

    const results = await Promise.all(
      [1, 2, 3].map((id) => store.dispatch(testApi.endpoints.getThing.initiate(id))),
    );

    expect(results.every((result) => result.isSuccess)).toBe(true);
    expect(refreshes).toEqual(['old-refresh']);
  });

  it('uses the tokens that another tab has already renewed', async () => {
    const { refreshes } = fakeBackend();
    const store = signedInStore();
    saveSession({ ...session, ...renewed });

    const result = await store.dispatch(testApi.endpoints.getThing.initiate(1));

    expect(result.data).toEqual({ id: 1 });
    expect(refreshes).toEqual([]);
  });

  it('signs the customer out when the session cannot be renewed', async () => {
    fakeBackend({ refreshStatus: 401 });
    const store = signedInStore();

    const result = await store.dispatch(testApi.endpoints.getThing.initiate(1));

    expect(result.isError).toBe(true);
    expect(store.getState().session.current).toBeNull();
    expect(readSession()).toBeNull();
  });

  it('keeps the customer signed in when the server is only busy', async () => {
    fakeBackend({ refreshStatus: 503 });
    const store = signedInStore();

    await store.dispatch(testApi.endpoints.getThing.initiate(1));

    expect(store.getState().session.current).toEqual(session);
  });

  it('does not try to renew for visitors', async () => {
    const { fetchMock } = fakeBackend();

    await makeStore().dispatch(testApi.endpoints.getThing.initiate(1));

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
