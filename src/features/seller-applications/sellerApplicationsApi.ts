import { baseApi } from '@/store/baseApi';
import type { Page, PageQuery, SellerApplication } from '@/types/api';

const sellerApplicationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSellerApplications: build.query<Page<SellerApplication>, PageQuery & { status?: string }>({
      query: (params) => ({ url: '/seller-applications', params }),
      providesTags: ['SellerApplication'],
    }),
    decideSellerApplication: build.mutation<SellerApplication, { slug: string; status: 'approved' | 'rejected' }>({
      query: ({ slug, status }) => ({ url: `/seller-applications/${slug}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['SellerApplication', 'Account'],
    }),
  }),
});

export const { useGetSellerApplicationsQuery, useDecideSellerApplicationMutation } = sellerApplicationsApi;
