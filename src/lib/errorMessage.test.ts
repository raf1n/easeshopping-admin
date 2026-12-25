import { describe, expect, it } from 'vitest';
import { errorMessage, InputError } from './errorMessage';

describe('errorMessage', () => {
  it('shows what the backend says', () => {
    expect(errorMessage({ status: 409, data: { message: 'The price has changed' } })).toBe('The price has changed');
  });

  it('joins several validation messages', () => {
    expect(errorMessage({ status: 400, data: { message: ['Name is empty', 'Email is wrong'] } })).toBe(
      'Name is empty. Email is wrong',
    );
  });

  it('explains a lost connection', () => {
    expect(errorMessage({ status: 'FETCH_ERROR', error: 'TypeError: Failed to fetch' })).toBe(
      'The server cannot be reached. Check your connection and try again',
    );
  });

  it('explains too many attempts', () => {
    expect(errorMessage({ status: 429, data: { message: 'ThrottlerException: Too Many Requests' } })).toBe(
      'Too many attempts. Wait a few minutes and try again',
    );
  });

  it('never shows technical details of other errors', () => {
    expect(errorMessage(new Error('x is undefined'))).toBe('Something went wrong. Try again');
    expect(errorMessage({ status: 500, data: { message: 'Internal server error' } })).toBe(
      'Something went wrong. Try again',
    );
  });

  it('shows what is wrong with a form, but hides programming errors', () => {
    expect(errorMessage(new InputError('Add a picture'))).toBe('Add a picture');
    expect(errorMessage(new Error('x is not a function'))).toBe('Something went wrong. Try again');
  });
});
