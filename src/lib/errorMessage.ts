const FALLBACK = 'Something went wrong. Try again';

/** Something in a form that only the person at the screen can correct. */
export class InputError extends Error {}

/** Turns a failed request into a sentence for the person at the screen. */
export function errorMessage(error: unknown): string {
  if (error instanceof InputError) return error.message;
  const { status, data } = (error ?? {}) as { status?: number | string; data?: { message?: string | string[] } };

  if (status === 'FETCH_ERROR') return 'The server cannot be reached. Check your connection and try again';
  if (status === 429) return 'Too many attempts. Wait a few minutes and try again';

  // 502 is the only server error with a message worth showing: the payment page is down.
  const isReadable = typeof status === 'number' && (status < 500 || status === 502);
  const message = data?.message;
  if (!isReadable || !message) return FALLBACK;
  return Array.isArray(message) ? message.join('. ') : message;
}
