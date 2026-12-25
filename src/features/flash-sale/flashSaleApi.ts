import { baseApi } from '@/store/baseApi';
import type { FlashSale, FlashSaleBannerInput, ListQuery, Status } from '@/types/api';

/** The name under which the backend keeps the flash sale's banner. */
export const BANNER_NAME = 'flashcontnet';

const flashSaleApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getFlashSaleProducts: build.query<FlashSale[], ListQuery>({
      query: (params) => ({ url: '/flash-sale', params }),
      providesTags: ['FlashSale'],
    }),
    addToFlashSale: build.mutation<FlashSale, { productSlug: string }>({
      query: (body) => ({ url: '/flash-sale', method: 'POST', body }),
      invalidatesTags: ['FlashSale'],
    }),
    updateFlashSaleProduct: build.mutation<FlashSale, { slug: string; status: Status }>({
      query: ({ slug, status }) => ({ url: `/flash-sale/${slug}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['FlashSale'],
    }),
    removeFromFlashSale: build.mutation<FlashSale, string>({
      query: (slug) => ({ url: `/flash-sale/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['FlashSale'],
    }),
    getFlashSaleBanner: build.query<FlashSale, void>({
      query: () => `/flash-sale/content/${BANNER_NAME}`,
      providesTags: ['FlashSale'],
    }),
    saveFlashSaleBanner: build.mutation<FlashSale, Omit<FlashSaleBannerInput, 'name'>>({
      query: (body) => ({ url: '/flash-sale/content', method: 'PUT', body: { ...body, name: BANNER_NAME } }),
      invalidatesTags: ['FlashSale'],
    }),
  }),
});

export const {
  useGetFlashSaleProductsQuery,
  useAddToFlashSaleMutation,
  useUpdateFlashSaleProductMutation,
  useRemoveFromFlashSaleMutation,
  useGetFlashSaleBannerQuery,
  useSaveFlashSaleBannerMutation,
} = flashSaleApi;
