import { baseApi } from '@/store/baseApi';
import type { ManagedReview, Page, PageQuery, Status } from '@/types/api';

const reviewsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getReviews: build.query<Page<ManagedReview>, PageQuery & { sellerSlug?: string }>({
      query: ({ sellerSlug, ...params }) => ({
        url: sellerSlug ? `/reviews/findAllForSeller/${sellerSlug}` : '/reviews/findAllForAdmin',
        params,
      }),
      providesTags: ['Review'],
    }),
    setReviewStatus: build.mutation<unknown, { slug: string; status: Status }>({
      query: ({ slug, status }) => ({ url: `/reviews/${slug}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Review'],
    }),
    deleteReview: build.mutation<unknown, string>({
      query: (slug) => ({ url: `/reviews/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Review'],
    }),
  }),
});

export const { useGetReviewsQuery, useSetReviewStatusMutation, useDeleteReviewMutation } = reviewsApi;
