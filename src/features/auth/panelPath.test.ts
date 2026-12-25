import { describe, expect, it } from 'vitest';
import { pathAfterLogin } from './panelPath';

describe('pathAfterLogin', () => {
  it('opens the panel of the role', () => {
    expect(pathAfterLogin('admin', null)).toBe('/admin');
    expect(pathAfterLogin('seller', null)).toBe('/seller');
  });

  it('goes back to the page that asked for the login', () => {
    expect(pathAfterLogin('admin', '/admin/orders?page=2')).toBe('/admin/orders?page=2');
  });

  it('ignores pages of the other panel and other sites', () => {
    expect(pathAfterLogin('seller', '/admin/orders')).toBe('/seller');
    expect(pathAfterLogin('admin', '//evil.example/admin')).toBe('/admin');
    expect(pathAfterLogin('seller', '/sellers')).toBe('/seller');
  });
});
