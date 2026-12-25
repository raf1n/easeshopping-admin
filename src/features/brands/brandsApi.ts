import { baseApi } from '@/store/baseApi';
import type { Brand, BrandInput, Change, ListQuery } from '@/types/api';

const brandsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getBrands: build.query<Brand[], ListQuery | void>({
      query: (params) => ({ url: '/brands', params: params ?? {} }),
      providesTags: ['Brand'],
    }),
    createBrand: build.mutation<Brand, BrandInput>({
      query: (body) => ({ url: '/brands', method: 'POST', body }),
      invalidatesTags: ['Brand'],
    }),
    updateBrand: build.mutation<Brand, Change<BrandInput>>({
      query: ({ slug, body }) => ({ url: `/brands/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Brand'],
    }),
    deleteBrand: build.mutation<Brand, string>({
      query: (slug) => ({ url: `/brands/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Brand'],
    }),
  }),
});

export const {
  useGetBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
} = brandsApi;
