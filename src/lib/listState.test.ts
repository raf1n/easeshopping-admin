import { describe, expect, it } from 'vitest';
import { listStateFromUrl, urlWith } from './listState';

describe('listStateFromUrl', () => {
  it('reads the page, search, sorting and filter', () => {
    const params = new URLSearchParams('page=3&search=lamp&sortBy=price&sortType=asc&filter=pending');
    expect(listStateFromUrl(params)).toEqual({
      page: 2,
      search: 'lamp',
      sortBy: 'price',
      sortType: 'asc',
      filter: 'pending',
    });
  });

  it('starts with the newest records on the first page', () => {
    expect(listStateFromUrl(new URLSearchParams('page=-1&sortType=up'))).toEqual({
      page: 0,
      search: undefined,
      sortBy: undefined,
      sortType: undefined,
      filter: undefined,
    });
  });
});

describe('urlWith', () => {
  it('goes back to the first page when the list itself changes', () => {
    expect(urlWith(new URLSearchParams('page=3&search=lamp'), { filter: 'pending' })).toBe(
      '?search=lamp&filter=pending',
    );
  });

  it('keeps the rest when only the page changes', () => {
    expect(urlWith(new URLSearchParams('search=lamp'), { page: '2' })).toBe('?search=lamp&page=2');
  });

  it('removes empty values', () => {
    expect(urlWith(new URLSearchParams('search=lamp'), { search: '' })).toBe('?');
  });
});
