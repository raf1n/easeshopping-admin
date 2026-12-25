import { describe, expect, it } from 'vitest';
import { toProductInput } from './productInput';

const values = {
  productName: 'Lamp',
  catSlug: 'home',
  subCatSlug: '',
  brandSlug: 'acme',
  price: '1200.50',
  offerPrice: '',
  weight: '0.4',
  description: 'A lamp',
  seoTitle: '',
  seoDescription: '',
  status: 'active',
  isPopular: 'on',
};

describe('toProductInput', () => {
  it('turns text into numbers, and empty choices into null', () => {
    expect(toProductInput(values, ['https://a.example/1.png'])).toMatchObject({
      productName: 'Lamp',
      subCatSlug: null,
      brandSlug: 'acme',
      price: 1200.5,
      offerPrice: null,
      weight: 0.4,
      imageURL: ['https://a.example/1.png'],
    });
  });

  it('turns off the highlights that are not ticked', () => {
    expect(toProductInput(values, [])).toMatchObject({ isPopular: true, isFeatured: false, isTopProduct: false });
  });

  it('sends the first stock only when the form has it', () => {
    expect(toProductInput(values, [])).not.toHaveProperty('stock');
    expect(toProductInput({ ...values, stock: '7' }, [])).toMatchObject({ stock: 7 });
  });
});
