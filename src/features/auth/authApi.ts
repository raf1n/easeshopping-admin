import { baseApi } from '@/store/baseApi';
import type { LoginResponse, Message, Tokens } from '@/types/api';
import { sessionEnded, sessionStarted, tokensRenewed } from './sessionSlice';

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, { email: string; password: string }>({
      query: (body) => ({ url: '/auth/staff/login', method: 'POST', body }),
      onQueryStarted: async (_credentials, { dispatch, queryFulfilled }) => {
        const response = await queryFulfilled.catch(() => null);
        if (!response) return;
        const { accessToken, refreshToken, slug, email, fullName, role, avatar } = response.data;
        dispatch(sessionStarted({ accessToken, refreshToken, user: { slug, email, fullName, role, avatar } }));
      },
    }),
    logout: build.mutation<Message, { refreshToken: string }>({
      query: (body) => ({ url: '/auth/logout', method: 'POST', body }),
      // Signs out in this browser even when the server cannot be reached.
      onQueryStarted: async (_body, { dispatch, queryFulfilled }) => {
        await queryFulfilled.catch(() => null);
        dispatch(sessionEnded());
        dispatch(baseApi.util.resetApiState());
      },
    }),
    forgotPassword: build.mutation<Message, { email: string }>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', body }),
    }),
    changePassword: build.mutation<Tokens, { currentPassword: string; newPassword: string }>({
      query: (body) => ({ url: '/auth/change-password', method: 'POST', body }),
      onQueryStarted: async (_body, { dispatch, queryFulfilled }) => {
        const response = await queryFulfilled.catch(() => null);
        if (response) dispatch(tokensRenewed(response.data));
      },
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation, useForgotPasswordMutation, useChangePasswordMutation } = authApi;
