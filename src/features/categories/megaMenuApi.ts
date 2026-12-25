import { baseApi } from '@/store/baseApi';
import type { Change, ListQuery, MegaCategory, MegaCategoryInput } from '@/types/api';

const megaMenuApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMegaCategories: build.query<MegaCategory[], ListQuery | void>({
      query: (params) => ({ url: '/mega-menu-categories', params: params ?? {} }),
      providesTags: ['MegaCategory'],
    }),
    createMegaCategory: build.mutation<MegaCategory, MegaCategoryInput>({
      query: (body) => ({ url: '/mega-menu-categories', method: 'POST', body }),
      invalidatesTags: ['MegaCategory'],
    }),
    updateMegaCategory: build.mutation<MegaCategory, Change<MegaCategoryInput>>({
      query: ({ slug, body }) => ({ url: `/mega-menu-categories/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['MegaCategory'],
    }),
    deleteMegaCategory: build.mutation<MegaCategory, string>({
      query: (slug) => ({ url: `/mega-menu-categories/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['MegaCategory'],
    }),
  }),
});

export const {
  useGetMegaCategoriesQuery,
  useCreateMegaCategoryMutation,
  useUpdateMegaCategoryMutation,
  useDeleteMegaCategoryMutation,
} = megaMenuApi;
