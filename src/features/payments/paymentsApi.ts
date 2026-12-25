import { baseApi } from '@/store/baseApi';
import type { Page, PageQuery, Payment } from '@/types/api';

const paymentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPayments: build.query<Page<Payment>, PageQuery & { status?: string }>({
      query: (params) => ({ url: '/payments', params }),
      providesTags: ['Payment'],
    }),
    decidePayment: build.mutation<Payment, { id: string; status: 'refunded' | 'resolved' }>({
      query: ({ id, status }) => ({ url: `/payments/${id}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Payment'],
    }),
  }),
});

export const { useGetPaymentsQuery, useDecidePaymentMutation } = paymentsApi;
