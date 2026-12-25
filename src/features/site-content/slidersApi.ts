import { baseApi } from '@/store/baseApi';
import type { Change, ListQuery, Slider, SliderInput } from '@/types/api';

const slidersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSliders: build.query<Slider[], ListQuery | void>({
      query: (params) => ({ url: '/slider/admin', params: params ?? {} }),
      providesTags: ['Slider'],
    }),
    createSlider: build.mutation<Slider, SliderInput>({
      query: (body) => ({ url: '/slider', method: 'POST', body }),
      invalidatesTags: ['Slider'],
    }),
    updateSlider: build.mutation<Slider, Change<SliderInput>>({
      query: ({ slug, body }) => ({ url: `/slider/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Slider'],
    }),
    deleteSlider: build.mutation<Slider, string>({
      query: (slug) => ({ url: `/slider/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Slider'],
    }),
  }),
});

export const {
  useGetSlidersQuery,
  useCreateSliderMutation,
  useUpdateSliderMutation,
  useDeleteSliderMutation,
} = slidersApi;
