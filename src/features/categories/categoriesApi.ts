import { baseApi } from '@/store/baseApi';
import type { Category, CategoryInput, Change, ListQuery } from '@/types/api';

const categoriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCategories: build.query<Category[], ListQuery | void>({
      query: (params) => ({ url: '/categories/admin', params: params ?? {} }),
      providesTags: ['Category'],
    }),
    createCategory: build.mutation<Category, CategoryInput>({
      query: (body) => ({ url: '/categories', method: 'POST', body }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: build.mutation<Category, Change<CategoryInput>>({
      query: ({ slug, body }) => ({ url: `/categories/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: build.mutation<Category, string>({
      query: (slug) => ({ url: `/categories/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Category'],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApi;
