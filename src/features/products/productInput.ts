import { numberOrNull } from '@/lib/formNumbers';
import type { ProductInput, Status } from '@/types/api';
import { HIGHLIGHT_NAMES, type Highlight } from './highlights';

/** Turns the product form into a request. The backend ignores the highlights of sellers. */
export function toProductInput(values: Record<string, string>, imageURL: string[]): ProductInput {
  const highlights = Object.fromEntries(HIGHLIGHT_NAMES.map((name) => [name, values[name] === 'on']));
  return {
    productName: values.productName ?? '',
    catSlug: values.catSlug ?? '',
    subCatSlug: values.subCatSlug || null,
    brandSlug: values.brandSlug || null,
    price: Number(values.price),
    offerPrice: numberOrNull(values.offerPrice),
    weight: numberOrNull(values.weight),
    description: values.description ?? '',
    imageURL,
    seoTitle: values.seoTitle ?? '',
    seoDescription: values.seoDescription ?? '',
    status: values.status as Status,
    ...(values.stock !== undefined && { stock: Number(values.stock) }),
    ...(highlights as Record<Highlight, boolean>),
  };
}
