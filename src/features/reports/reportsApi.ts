import { baseApi } from '@/store/baseApi';
import type { Page, PageQuery, Report } from '@/types/api';

const reportsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getReports: build.query<Page<Report>, PageQuery & { sellerSlug?: string }>({
      query: ({ sellerSlug, ...params }) => ({
        url: sellerSlug ? `/reporteditems/findAllForSeller/${sellerSlug}` : '/reporteditems/findAllForAdmin',
        params,
      }),
      providesTags: ['Report'],
    }),
    deleteReport: build.mutation<unknown, string>({
      query: (slug) => ({ url: `/reporteditems/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Report'],
    }),
  }),
});

export const { useGetReportsQuery, useDeleteReportMutation } = reportsApi;
