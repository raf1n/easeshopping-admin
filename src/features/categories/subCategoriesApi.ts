import { baseApi } from '@/store/baseApi';
import type { Change, ListQuery, SubCategory, SubCategoryInput } from '@/types/api';

const subCategoriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSubCategories: build.query<SubCategory[], ListQuery | void>({
      query: (params) => ({ url: '/sub-categories/admin', params: params ?? {} }),
      providesTags: ['SubCategory'],
    }),
    createSubCategory: build.mutation<SubCategory, SubCategoryInput>({
      query: (body) => ({ url: '/sub-categories', method: 'POST', body }),
      invalidatesTags: ['SubCategory'],
    }),
    updateSubCategory: build.mutation<SubCategory, Change<SubCategoryInput>>({
      query: ({ slug, body }) => ({ url: `/sub-categories/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['SubCategory'],
    }),
    deleteSubCategory: build.mutation<SubCategory, string>({
      query: (slug) => ({ url: `/sub-categories/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['SubCategory'],
    }),
  }),
});

export const {
  useGetSubCategoriesQuery,
  useCreateSubCategoryMutation,
  useUpdateSubCategoryMutation,
  useDeleteSubCategoryMutation,
} = subCategoriesApi;
