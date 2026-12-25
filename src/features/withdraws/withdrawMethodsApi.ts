import { baseApi } from '@/store/baseApi';
import type { Change, ListQuery, WithdrawMethod, WithdrawMethodInput } from '@/types/api';

const withdrawMethodsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getWithdrawMethods: build.query<WithdrawMethod[], ListQuery | void>({
      query: (params) => ({ url: '/withdraw-methods', params: params ?? {} }),
      providesTags: ['WithdrawMethod'],
    }),
    createWithdrawMethod: build.mutation<WithdrawMethod, WithdrawMethodInput>({
      query: (body) => ({ url: '/withdraw-methods', method: 'POST', body }),
      invalidatesTags: ['WithdrawMethod'],
    }),
    updateWithdrawMethod: build.mutation<WithdrawMethod, Change<WithdrawMethodInput>>({
      query: ({ slug, body }) => ({ url: `/withdraw-methods/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['WithdrawMethod'],
    }),
    deleteWithdrawMethod: build.mutation<WithdrawMethod, string>({
      query: (slug) => ({ url: `/withdraw-methods/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['WithdrawMethod'],
    }),
  }),
});

export const {
  useGetWithdrawMethodsQuery,
  useCreateWithdrawMethodMutation,
  useUpdateWithdrawMethodMutation,
  useDeleteWithdrawMethodMutation,
} = withdrawMethodsApi;
