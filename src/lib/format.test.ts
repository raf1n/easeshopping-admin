import { expect, it } from 'vitest';
import { formatMoney } from './format';

it.each([
  [2300, '৳2,300'],
  [99.5, '৳99.50'],
  [-230, '-৳230'],
])('writes %d as %s', (amount, text) => {
  expect(formatMoney(amount)).toBe(text);
});
