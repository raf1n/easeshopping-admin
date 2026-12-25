/** Allows only paths of this site, so that a login link cannot send someone elsewhere. */
export function safePath(path: string | null): string {
  if (!path?.startsWith('/')) return '/';
  const here = 'http://here.invalid';
  const url = new URL(path, here);
  return url.origin === here ? url.pathname + url.search + url.hash : '/';
}
