import { baseApi } from '@/store/baseApi';
import type { Brand, Category } from '@/types/api';

export interface SubCategoryChoice {
  slug: string;
  catSlug: string;
  subcatName: string;
}

export interface Choices {
  categories: Category[];
  subCategories: SubCategoryChoice[];
  brands: Brand[];
}

const choicesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** The active categories, subcategories and brands. Sellers may read these too. */
    getChoices: build.query<Choices, void>({
      query: () => '/wo-user',
      providesTags: ['Brand', 'Category', 'SubCategory'],
    }),
  }),
});

export const { useGetChoicesQuery } = choicesApi;
