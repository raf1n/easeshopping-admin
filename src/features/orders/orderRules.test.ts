import { describe, expect, it } from 'vitest';
import { canChangeStatus, canDeleteOrder } from './orderRules';

describe('orderRules', () => {
  it('lets an open order move to any status', () => {
    expect(canChangeStatus({ stockReleased: false })).toBe(true);
  });

  it('keeps an order closed after its stock went back on sale', () => {
    expect(canChangeStatus({ stockReleased: true })).toBe(false);
  });

  it.each([
    ['declined', true],
    ['cancelled', true],
    ['pending', false],
    ['completed', false],
  ] as const)('a %s order can be deleted: %s', (orderStatus, expected) => {
    expect(canDeleteOrder({ orderStatus })).toBe(expected);
  });
});
