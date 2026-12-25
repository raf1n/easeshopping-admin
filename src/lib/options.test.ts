import { expect, it } from 'vitest';
import { withCurrent } from './options';

it('keeps a saved choice that is no longer offered', () => {
  expect(withCurrent({ a: 'A' }, 'old')).toEqual({ a: 'A', old: 'old (inactive)' });
});

it('adds nothing when the saved choice is offered, or there is none', () => {
  expect(withCurrent({ a: 'A' }, 'a')).toEqual({ a: 'A' });
  expect(withCurrent({ a: 'A' }, null)).toEqual({ a: 'A' });
});
