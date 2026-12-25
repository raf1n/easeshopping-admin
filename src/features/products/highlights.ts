/** The sections of the shop that an admin can put a product in. */
export const HIGHLIGHTS = {
  isTopProduct: 'Top product',
  isNewArrival: 'New arrival',
  isBestProduct: 'Best product',
  isFeatured: 'Featured',
  isPopular: 'Popular',
} as const;

export type Highlight = keyof typeof HIGHLIGHTS;
export const HIGHLIGHT_NAMES = Object.keys(HIGHLIGHTS) as Highlight[];
