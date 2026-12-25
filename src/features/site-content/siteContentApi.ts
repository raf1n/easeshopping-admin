import { baseApi } from '@/store/baseApi';
import type { Advertisement, AdvertisementInput, Change, Seo, SeoInput } from '@/types/api';

/** Banners and page titles. Their places are fixed, so they can be edited but not added. */
const siteContentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdvertisements: build.query<Advertisement[], void>({
      query: () => '/advertisements',
      providesTags: ['Advertisement'],
    }),
    updateAdvertisement: build.mutation<Advertisement, Change<AdvertisementInput>>({
      query: ({ slug, body }) => ({ url: `/advertisements/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Advertisement'],
    }),
    getSeo: build.query<Seo[], void>({
      query: () => '/seo',
      providesTags: ['Seo'],
    }),
    updateSeo: build.mutation<Seo, { topic: string; body: SeoInput }>({
      query: ({ topic, body }) => ({ url: `/seo/${encodeURIComponent(topic)}`, method: 'PATCH', body }),
      invalidatesTags: ['Seo'],
    }),
  }),
});

export const {
  useGetAdvertisementsQuery,
  useUpdateAdvertisementMutation,
  useGetSeoQuery,
  useUpdateSeoMutation,
} = siteContentApi;
