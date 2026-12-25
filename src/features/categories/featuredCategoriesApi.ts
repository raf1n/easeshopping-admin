import { baseApi } from '@/store/baseApi';
import type { Change, FeaturedCategory, FeaturedCategoryInput } from '@/types/api';

const featuredCategoriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getFeaturedCategories: build.query<FeaturedCategory[], void>({
      query: () => '/featured-categories',
      providesTags: ['FeaturedCategory'],
    }),
    createFeaturedCategory: build.mutation<FeaturedCategory, FeaturedCategoryInput>({
      query: (body) => ({ url: '/featured-categories', method: 'POST', body }),
      invalidatesTags: ['FeaturedCategory'],
    }),
    updateFeaturedCategory: build.mutation<FeaturedCategory, Change<FeaturedCategoryInput>>({
      query: ({ slug, body }) => ({ url: `/featured-categories/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['FeaturedCategory'],
    }),
    deleteFeaturedCategory: build.mutation<FeaturedCategory, string>({
      query: (slug) => ({ url: `/featured-categories/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['FeaturedCategory'],
    }),
  }),
});

export const {
  useGetFeaturedCategoriesQuery,
  useCreateFeaturedCategoryMutation,
  useUpdateFeaturedCategoryMutation,
  useDeleteFeaturedCategoryMutation,
} = featuredCategoriesApi;
