import { baseApi } from '@/store/baseApi';
import type { BlogCategory, BlogCategoryInput, Change } from '@/types/api';

const blogCategoriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getBlogCategories: build.query<BlogCategory[], void>({
      query: () => '/blogcategories',
      providesTags: ['BlogCategory'],
    }),
    createBlogCategory: build.mutation<BlogCategory, BlogCategoryInput>({
      query: (body) => ({ url: '/blogcategories', method: 'POST', body }),
      invalidatesTags: ['BlogCategory'],
    }),
    updateBlogCategory: build.mutation<BlogCategory, Change<BlogCategoryInput>>({
      query: ({ slug, body }) => ({ url: `/blogcategories/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['BlogCategory'],
    }),
    deleteBlogCategory: build.mutation<BlogCategory, string>({
      query: (slug) => ({ url: `/blogcategories/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['BlogCategory'],
    }),
  }),
});

export const {
  useGetBlogCategoriesQuery,
  useCreateBlogCategoryMutation,
  useUpdateBlogCategoryMutation,
  useDeleteBlogCategoryMutation,
} = blogCategoriesApi;
