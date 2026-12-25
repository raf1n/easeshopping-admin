import type { components } from './api.generated';

/** The shapes the backend sends and accepts. Run `npm run api:types` after the backend changes. */
type Schemas = components['schemas'];
type Nullable<Type, Keys extends keyof Type> = Omit<Type, Keys> & { [Key in Keys]?: Type[Key] | null };

export type Advertisement = Schemas['Advertisement'];
export type AdvertisementInput = Schemas['UpdateAdvertisementDto'];
export type Blog = Schemas['Blog'];
export type BlogCategory = Schemas['BlogCategory'];
export type BlogCategoryInput = Schemas['CreateBlogCategoryDto'];
export type BlogComment = Schemas['BlogComment'];
export type BlogInput = Nullable<Schemas['CreateBlogDto'], 'categorySlug'>;
export type Brand = Schemas['Brand'];
export type BrandInput = Schemas['CreateBrandDto'];
export type Category = Schemas['Category'];
export type CategoryInput = Schemas['CreateCategoryDto'];
export type Coupon = Schemas['Coupon'];
export type CouponInput = Schemas['CreateCouponDto'];
export type DashboardSummary = Schemas['DashboardSummary'];
export type FeaturedCategory = Schemas['FeaturedCategory'];
export type FeaturedCategoryInput = Schemas['CreateFeaturedCategoryDto'];
export type FlashSale = Schemas['FlashSale'];
export type FlashSaleBannerInput = Schemas['FlashSaleContentDto'];
export type Inventory = Schemas['Inventory'];
export type LoginResponse = Schemas['LoginResponse'];
export type ManagedReview = Schemas['ManagedReview'];
export type MegaCategory = Schemas['MegaCategory'];
export type MegaCategoryInput = Schemas['CreateMegaCategoryDto'];
export type Message = Schemas['MessageResponse'];
export type NewAdmin = Schemas['CreateAdminDto'];
export type Newsletter = Schemas['NewsletterDto'];
export type NewsletterResult = Schemas['NewsletterResult'];
export type NewWithdraw = Schemas['CreateWithdrawDto'];
export type Order = Schemas['OrderWithCustomer'];
export type OrderChanges = Schemas['UpdateOrderDto'];
export type OrderDetails = Schemas['OrderDetails'];
export type OrderedProduct = Schemas['OrderedProduct'];
export type OrderStatus = Order['orderStatus'];
export type Payment = Schemas['PaymentRecord'];
export type PaymentMethod = Order['paymentMethod'];
export type PopularCategory = Schemas['PopularCategory'];
export type PopularCategoryInput = Schemas['CreatePopularCategoryDto'];
export type Product = Schemas['Product'];
export type ProductInput = Nullable<
  Schemas['CreateProductDto'],
  'subCatSlug' | 'brandSlug' | 'offerPrice' | 'weight'
>;
export type ProductChanges = Partial<Omit<ProductInput, 'stock'>>;
export type ProductStock = Schemas['ProductStockReport'];
export type ProductStockHistory = Schemas['ProductStockHistory'];
export type ProfileChanges = Omit<Schemas['UpdateProfileDto'], 'shop'> & { shop?: Shop };
export type Report = Schemas['ReportedItemDetails'];
export type Seller = Schemas['PublicSeller'];
export type SellerApplication = Schemas['SellerApplication'];
export type SellerBalance = Schemas['SellerBalance'];
export type SellerOrder = Schemas['SellerOrder'];
export type SellerOrderDetails = Schemas['SellerOrderDetails'];
export type SellerSummary = Schemas['SellerSummary'];
export type Seo = Schemas['Seo'];
export type SeoInput = Schemas['UpdateSeoDto'];
/** The generated type loses what is inside a social link. */
export type Shop = Omit<Schemas['Shop'], 'social'> & { social?: Record<string, string>[] };
export type Slider = Schemas['Slider'];
export type SliderInput = Schemas['CreateSliderDto'];
export type Status = Schemas['UpdateStatusDto']['status'];
export type SubCategory = Schemas['SubCategoryRow'];
export type SubCategoryInput = Schemas['CreateSubCategoryDto'];
export type Subscriber = Schemas['SubscriberRecord'];
export type Tokens = Schemas['TokensResponse'];
export type User = Omit<Schemas['User'], 'shop'> & { shop?: Shop | null };
export type UploadForm = Schemas['UploadForm'];
export type Withdraw = Schemas['WithdrawDetails'];
export type WithdrawMethod = Schemas['WithdrawMethod'];
export type WithdrawMethodInput = Schemas['CreateWithdrawMethodDto'];

export interface Page<Item> {
  items: Item[];
  total: number;
}

/** Search and sorting, which every list accepts. */
export interface ListQuery {
  search?: string;
  sortBy?: string;
  sortType?: 'asc' | 'desc';
}

export interface PageQuery extends ListQuery {
  /** Counts from 0. */
  page?: number;
  limit?: number;
}

/** A change to one record. */
export interface Change<Input> {
  slug: string;
  body: Partial<Input>;
}
