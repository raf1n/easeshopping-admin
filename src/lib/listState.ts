export interface ListState {
  /** Counts from 0. In the address bar it counts from 1. */
  page: number;
  search?: string;
  sortBy?: string;
  sortType?: 'asc' | 'desc';
  /** The value of the list's one filter, such as an order status. */
  filter?: string;
}

type Params = Pick<URLSearchParams, 'get' | 'toString'>;

export function listStateFromUrl(params: Params): ListState {
  const sortType = params.get('sortType');
  return {
    page: pageFrom(params.get('page')),
    search: params.get('search') || undefined,
    sortBy: params.get('sortBy') || undefined,
    sortType: sortType === 'asc' || sortType === 'desc' ? sortType : undefined,
    filter: params.get('filter') || undefined,
  };
}

/** The same address with some values changed. A list that changes starts at its first page again. */
export function urlWith(params: Params, changes: Record<string, string | undefined>): string {
  const next = new URLSearchParams(params.toString());
  if (!('page' in changes)) next.delete('page');
  for (const [name, value] of Object.entries(changes)) {
    if (value) next.set(name, value);
    else next.delete(name);
  }
  return `?${next}`;
}

function pageFrom(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 1 ? page - 1 : 0;
}
