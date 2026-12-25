import { baseApi } from '@/store/baseApi';
import type { NewWithdraw, Page, PageQuery, SellerBalance, Withdraw } from '@/types/api';

const withdrawsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Admins get every request, sellers get their own. */
    getWithdraws: build.query<Page<Withdraw>, PageQuery & { status?: string }>({
      query: (params) => ({ url: '/withdraws', params }),
      providesTags: ['Withdraw'],
    }),
    getBalance: build.query<SellerBalance, void>({
      query: () => '/withdraws/balance',
      providesTags: ['Withdraw'],
    }),
    requestWithdraw: build.mutation<unknown, NewWithdraw>({
      query: (body) => ({ url: '/withdraws', method: 'POST', body }),
      invalidatesTags: ['Withdraw'],
    }),
    decideWithdraw: build.mutation<unknown, { slug: string; status: 'paid' | 'rejected' }>({
      query: ({ slug, status }) => ({ url: `/withdraws/${slug}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Withdraw'],
    }),
  }),
});

export const {
  useGetWithdrawsQuery,
  useGetBalanceQuery,
  useRequestWithdrawMutation,
  useDecideWithdrawMutation,
} = withdrawsApi;
