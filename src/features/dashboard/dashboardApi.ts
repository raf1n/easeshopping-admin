import { baseApi } from '@/store/baseApi';
import type { DashboardSummary, PageQuery, SellerSummary } from '@/types/api';

const dashboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminSummary: build.query<DashboardSummary, PageQuery>({
      query: (params) => ({ url: '/dashboard', params }),
      providesTags: ['Order'],
    }),
    getSellerSummary: build.query<SellerSummary, void>({ query: () => '/dashboard/seller' }),
  }),
});

export const { useGetAdminSummaryQuery, useGetSellerSummaryQuery } = dashboardApi;
