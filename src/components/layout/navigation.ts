import type { IconType } from 'react-icons';
import {
  LuNewspaper,
  LuPackage,
  LuGlobe,
  LuMessageSquare,
  LuTag,
  LuFolderTree,
  LuBanknote,
  LuShoppingBag,
  LuStore,
  LuUsers,
  LuWallet,
} from 'react-icons/lu';
import type { StaffRole } from '@/features/auth/panelPath';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  Icon: IconType;
  links: NavLink[];
}

const ADMIN: NavGroup[] = [
  {
    label: 'Orders',
    Icon: LuShoppingBag,
    links: [
      { label: 'Orders', href: '/admin/orders' },
      { label: 'Payments', href: '/admin/payments' },
    ],
  },
  {
    label: 'Categories',
    Icon: LuFolderTree,
    links: [
      { label: 'Categories', href: '/admin/categories' },
      { label: 'Subcategories', href: '/admin/sub-categories' },
      { label: 'Menu columns', href: '/admin/mega-menu' },
      { label: 'Popular categories', href: '/admin/popular-categories' },
      { label: 'Featured categories', href: '/admin/featured-categories' },
    ],
  },
  {
    label: 'Products',
    Icon: LuPackage,
    links: [
      { label: 'Products', href: '/admin/products' },
      { label: 'Inventory', href: '/admin/inventory' },
      { label: 'Brands', href: '/admin/brands' },
      { label: 'Reviews', href: '/admin/reviews' },
      { label: 'Reports', href: '/admin/reports' },
    ],
  },
  {
    label: 'Offers',
    Icon: LuTag,
    links: [
      { label: 'Flash sale', href: '/admin/flash-sale' },
      { label: 'Coupons', href: '/admin/coupons' },
    ],
  },
  {
    label: 'Withdrawals',
    Icon: LuWallet,
    links: [
      { label: 'Withdrawals', href: '/admin/withdraws' },
      { label: 'Withdraw methods', href: '/admin/withdraw-methods' },
    ],
  },
  {
    label: 'People',
    Icon: LuUsers,
    links: [
      { label: 'Customers', href: '/admin/customers' },
      { label: 'Sellers', href: '/admin/sellers' },
      { label: 'Seller applications', href: '/admin/seller-applications' },
      { label: 'Admins', href: '/admin/admins' },
      { label: 'Subscribers', href: '/admin/subscribers' },
    ],
  },
  {
    label: 'Website',
    Icon: LuGlobe,
    links: [
      { label: 'Sliders', href: '/admin/sliders' },
      { label: 'Advertisements', href: '/admin/advertisements' },
      { label: 'Search engines', href: '/admin/seo' },
    ],
  },
  {
    label: 'Blog',
    Icon: LuNewspaper,
    links: [
      { label: 'Posts', href: '/admin/blogs' },
      { label: 'Blog categories', href: '/admin/blog-categories' },
      { label: 'Comments', href: '/admin/blog-comments' },
    ],
  },
];

const SELLER: NavGroup[] = [
  { label: 'Orders', Icon: LuShoppingBag, links: [{ label: 'Orders', href: '/seller/orders' }] },
  {
    label: 'Products',
    Icon: LuPackage,
    links: [
      { label: 'Products', href: '/seller/products' },
      { label: 'Inventory', href: '/seller/inventory' },
    ],
  },
  {
    label: 'Feedback',
    Icon: LuMessageSquare,
    links: [
      { label: 'Reviews', href: '/seller/reviews' },
      { label: 'Reports', href: '/seller/reports' },
    ],
  },
  { label: 'Money', Icon: LuBanknote, links: [{ label: 'Withdrawals', href: '/seller/withdraws' }] },
  { label: 'Shop', Icon: LuStore, links: [{ label: 'Shop profile', href: '/seller/shop' }] },
];

export const NAVIGATION: Record<StaffRole, NavGroup[]> = { admin: ADMIN, seller: SELLER };
