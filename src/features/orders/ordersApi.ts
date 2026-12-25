import { baseApi } from '@/store/baseApi';
import type {
  Change,
  Order,
  OrderChanges,
  OrderDetails,
  Page,
  PageQuery,
  SellerOrder,
  SellerOrderDetails,
} from '@/types/api';

interface OrdersQuery extends PageQuery {
  orderStatus?: string;
}

const ordersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrders: build.query<Page<Order>, OrdersQuery>({
      query: (params) => ({ url: '/orders/admin', params }),
      providesTags: ['Order'],
    }),
    getOrder: build.query<OrderDetails, string>({
      query: (slug) => `/orders/${slug}`,
      providesTags: ['Order'],
    }),
    updateOrder: build.mutation<unknown, Change<OrderChanges>>({
      query: ({ slug, body }) => ({ url: `/orders/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Order'],
    }),
    deleteOrder: build.mutation<unknown, string>({
      query: (slug) => ({ url: `/orders/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Order'],
    }),
    getSellerOrders: build.query<Page<SellerOrder>, OrdersQuery & { sellerSlug: string }>({
      query: ({ sellerSlug, ...params }) => ({ url: `/orders/seller_slug/${sellerSlug}`, params }),
      providesTags: ['Order'],
    }),
    getSellerOrder: build.query<SellerOrderDetails, { sellerSlug: string; orderSlug: string }>({
      query: (params) => ({ url: '/orders/seller_order', params }),
      providesTags: ['Order'],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderQuery,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
  useGetSellerOrdersQuery,
  useGetSellerOrderQuery,
} = ordersApi;
