import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PAGE_SIZE } from '@/lib/config';
import { listStateFromUrl, urlWith } from '@/lib/listState';

export type ListControls = ReturnType<typeof useListState>;

/** Keeps a list's page, search, sorting and filter in the address, so that "back" and shared links work. */
export function useListState() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { page, search, sortBy, sortType, filter } = listStateFromUrl(params);
  const query = { search, sortBy, sortType };

  const change = (changes: Record<string, string | undefined>) =>
    router.push(pathname + urlWith(params, changes), { scroll: false });

  return {
    page,
    filter,
    query,
    pageQuery: { ...query, page, limit: PAGE_SIZE },
    setPage: (next: number) => change({ page: next ? String(next + 1) : undefined }),
    setSearch: (text: string) => change({ search: text }),
    setFilter: (value: string) => change({ filter: value }),
    toggleSort: (key: string) => change({ sortBy: key, sortType: sortBy === key && sortType === 'asc' ? 'desc' : 'asc' }),
    reset: () => router.push(pathname),
  };
}
