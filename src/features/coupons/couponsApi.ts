import { baseApi } from '@/store/baseApi';
import type { Change, Coupon, CouponInput, ListQuery } from '@/types/api';

const couponsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCoupons: build.query<Coupon[], ListQuery | void>({
      query: (params) => ({ url: '/coupon/admin', params: params ?? {} }),
      providesTags: ['Coupon'],
    }),
    createCoupon: build.mutation<Coupon, CouponInput>({
      query: (body) => ({ url: '/coupon', method: 'POST', body }),
      invalidatesTags: ['Coupon'],
    }),
    updateCoupon: build.mutation<Coupon, Change<CouponInput>>({
      query: ({ slug, body }) => ({ url: `/coupon/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Coupon'],
    }),
    deleteCoupon: build.mutation<Coupon, string>({
      query: (slug) => ({ url: `/coupon/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Coupon'],
    }),
  }),
});

export const {
  useGetCouponsQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
} = couponsApi;
