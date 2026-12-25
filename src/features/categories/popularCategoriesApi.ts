import { baseApi } from '@/store/baseApi';
import type { Change, PopularCategory, PopularCategoryInput } from '@/types/api';

const popularCategoriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPopularCategories: build.query<PopularCategory[], void>({
      query: () => '/popular-categories',
      providesTags: ['PopularCategory'],
    }),
    createPopularCategory: build.mutation<PopularCategory, PopularCategoryInput>({
      query: (body) => ({ url: '/popular-categories', method: 'POST', body }),
      invalidatesTags: ['PopularCategory'],
    }),
    updatePopularCategory: build.mutation<PopularCategory, Change<PopularCategoryInput>>({
      query: ({ slug, body }) => ({ url: `/popular-categories/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['PopularCategory'],
    }),
    deletePopularCategory: build.mutation<PopularCategory, string>({
      query: (slug) => ({ url: `/popular-categories/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['PopularCategory'],
    }),
  }),
});

export const {
  useGetPopularCategoriesQuery,
  useCreatePopularCategoryMutation,
  useUpdatePopularCategoryMutation,
  useDeletePopularCategoryMutation,
} = popularCategoriesApi;
