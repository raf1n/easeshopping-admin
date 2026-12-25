import { expect, it } from 'vitest';
import { safePath } from './safePath';

it('keeps paths of this site', () => {
  expect(safePath('/checkout?step=2')).toBe('/checkout?step=2');
});

it.each([null, '', 'https://evil.example', '//evil.example', '/\\evil.example', '/\t/evil.example', 'javascript:alert(1)'])(
  'replaces %j with the home page',
  (path) => {
    expect(safePath(path)).toBe('/');
  },
);
