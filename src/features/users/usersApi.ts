import { baseApi } from '@/store/baseApi';
import type { NewAdmin, Page, PageQuery, ProfileChanges, Seller, Status, User } from '@/types/api';

type UsersQuery = PageQuery & { status?: string };
type StatusChange = { slug: string; status: Status };

const usersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCustomers: build.query<Page<User>, UsersQuery>({
      query: (params) => ({ url: '/users/customers', params }),
      providesTags: ['Account'],
    }),
    getSellers: build.query<Page<Seller>, UsersQuery>({
      query: (params) => ({ url: '/users/sellers', params }),
      providesTags: ['Account'],
    }),
    getAdmins: build.query<Page<User>, UsersQuery>({
      query: (params) => ({ url: '/users/admins', params }),
      providesTags: ['Account'],
    }),
    getUser: build.query<User, string>({
      query: (slug) => `/users/private/${slug}`,
      providesTags: ['Account'],
    }),
    addAdmin: build.mutation<User, NewAdmin>({
      query: (body) => ({ url: '/users/add_admin', method: 'POST', body }),
      invalidatesTags: ['Account'],
    }),
    setUserStatus: build.mutation<User, StatusChange>({
      query: ({ slug, status }) => ({ url: `/users/edit-status/${slug}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Account'],
    }),
    /** Also shows or hides the seller's products. */
    setSellerStatus: build.mutation<User, StatusChange>({
      query: ({ slug, status }) => ({ url: `/users/edit-seller-status/${slug}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Account'],
    }),
    deleteUser: build.mutation<User, string>({
      query: (slug) => ({ url: `/users/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Account'],
    }),
    deleteAdmin: build.mutation<User, string>({
      query: (slug) => ({ url: `/users/deleteAdmin/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Account'],
    }),
    updateProfile: build.mutation<User, { email: string; body: ProfileChanges }>({
      query: ({ email, body }) => ({ url: `/users/profile/${email}`, method: 'PATCH', body }),
      invalidatesTags: ['Account'],
    }),
    updateShop: build.mutation<User, { email: string; body: ProfileChanges }>({
      query: ({ email, body }) => ({ url: `/users/shop/${email}`, method: 'PATCH', body }),
      invalidatesTags: ['Account'],
    }),
  }),
});

export const {
  useGetCustomersQuery,
  useGetSellersQuery,
  useGetAdminsQuery,
  useGetUserQuery,
  useAddAdminMutation,
  useSetUserStatusMutation,
  useSetSellerStatusMutation,
  useDeleteUserMutation,
  useDeleteAdminMutation,
  useUpdateProfileMutation,
  useUpdateShopMutation,
} = usersApi;
