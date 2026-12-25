import { baseApi } from '@/store/baseApi';
import type { Change, Message, Page, PageQuery, Product, ProductChanges, ProductInput } from '@/types/api';

export interface ProductsQuery extends PageQuery {
  view?: string;
  /** Only this seller's products. */
  sellerSlug?: string;
}

const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<Page<Product>, ProductsQuery>({
      query: ({ sellerSlug, ...params }) => ({
        url: sellerSlug ? `/products/seller/${sellerSlug}` : '/products/admin',
        params,
      }),
      providesTags: ['Product'],
    }),
    getProduct: build.query<Product, string>({
      query: (slug) => `/products/${slug}`,
      providesTags: ['Product'],
    }),
    createProduct: build.mutation<Product, ProductInput>({
      query: (body) => ({ url: '/products', method: 'POST', body }),
      invalidatesTags: ['Product'],
    }),
    updateProduct: build.mutation<Product, Change<ProductChanges>>({
      query: ({ slug, body }) => ({ url: `/products/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: build.mutation<Product, string>({
      query: (slug) => ({ url: `/products/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Product'],
    }),
    importProducts: build.mutation<Message, File>({
      query: (file) => {
        const body = new FormData();
        body.append('file', file);
        return { url: '/file-upload/upload', method: 'POST', body };
      },
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useImportProductsMutation,
} = productsApi;
