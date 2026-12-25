import type { ReactNode } from 'react';
import { Failed, Loading } from './Status';

export interface QueryResult<Data> {
  data?: Data;
  error?: unknown;
  isFetching: boolean;
  refetch: () => unknown;
}

interface QueryProps<Data> {
  /** What a `use…Query` hook answers. */
  of: QueryResult<Data>;
  children: (data: Data) => ReactNode;
}

/** Shows a request's three states: loading, failed, or its data. Older data stays visible while it is renewed. */
export function Query<Data>({ of: { data, error, isFetching, refetch }, children }: QueryProps<Data>) {
  if (error && !isFetching) return <Failed error={error} onRetry={refetch} />;
  if (data === undefined) return <Loading />;
  return (
    <div aria-busy={isFetching} className={isFetching ? 'opacity-60 transition-opacity' : undefined}>
      {children(data)}
    </div>
  );
}
