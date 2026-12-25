import { baseApi } from '@/store/baseApi';
import type { Inventory, Page, PageQuery, ProductStock, ProductStockHistory } from '@/types/api';

const inventoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getStock: build.query<Page<ProductStock>, PageQuery & { sellerSlug?: string }>({
      query: ({ sellerSlug, ...params }) => ({
        url: sellerSlug ? `/products/seller/get-inventories/${sellerSlug}` : '/products/admin/get-inventories',
        params,
      }),
      providesTags: ['Product'],
    }),
    getStockHistory: build.query<ProductStockHistory, string>({
      query: (productSlug) => `/products/get-inventory/${productSlug}`,
      providesTags: ['Product'],
    }),
    addStock: build.mutation<Inventory, { productSlug: string; quantity: number }>({
      query: (body) => ({ url: '/inventories', method: 'POST', body: { ...body, type: 'stockIn' } }),
      invalidatesTags: ['Product'],
    }),
    deleteStockEntry: build.mutation<Inventory, string>({
      query: (slug) => ({ url: `/inventories/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const { useGetStockQuery, useGetStockHistoryQuery, useAddStockMutation, useDeleteStockEntryMutation } =
  inventoryApi;
