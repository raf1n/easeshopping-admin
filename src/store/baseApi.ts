import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

/** Has no endpoints of its own. Each feature adds its own with `baseApi.injectEndpoints`. */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  // Other people work on the same records, so every screen loads them again when it opens.
  refetchOnMountOrArgChange: true,
  tagTypes: [
    'Account',
    'Advertisement',
    'Blog',
    'BlogCategory',
    'BlogComment',
    'Brand',
    'Category',
    'Coupon',
    'FeaturedCategory',
    'FlashSale',
    'MegaCategory',
    'Order',
    'Payment',
    'PopularCategory',
    'Product',
    'Report',
    'Review',
    'SellerApplication',
    'Seo',
    'Slider',
    'SubCategory',
    'Subscriber',
    'Withdraw',
    'WithdrawMethod',
  ],
  endpoints: () => ({}),
});
