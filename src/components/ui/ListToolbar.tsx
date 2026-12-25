import type { FormEvent } from 'react';
import { FaSearch } from 'react-icons/fa';
import type { ListControls } from '@/hooks/useListState';
import { formValues } from '@/lib/formValues';

export interface ListFilter {
  label: string;
  /** The choices, as value and label. */
  options: Record<string, string>;
}

interface ListToolbarProps {
  list: ListControls;
  searchLabel?: string;
  filter?: ListFilter;
}

export function ListToolbar({ list, searchLabel, filter }: ListToolbarProps) {
  if (!searchLabel && !filter) return null;

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    list.setSearch(formValues(event.currentTarget).search ?? '');
  };

  return (
    <div className="flex flex-wrap items-end gap-3 p-4">
      {filter && (
        <label className="flex items-center gap-2 font-semibold">
          {filter.label}
          <select
            value={list.filter ?? ''}
            onChange={(event) => list.setFilter(event.target.value)}
            className="h-10 rounded border border-line bg-white px-3 font-normal"
          >
            <option value="">All</option>
            {Object.entries(filter.options).map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </label>
      )}
      {searchLabel && (
        <form role="search" onSubmit={search} className="ml-auto flex w-full sm:w-72">
          <input
            key={list.query.search}
            name="search"
            type="search"
            maxLength={100}
            defaultValue={list.query.search}
            aria-label={`Search by ${searchLabel}`}
            placeholder={`Search by ${searchLabel}`}
            className="h-10 min-w-0 flex-1 rounded-l border border-line px-3 outline-none focus:border-brand"
          />
          <button type="submit" aria-label="Search" className="grid w-11 place-items-center rounded-r bg-brand text-white">
            <FaSearch aria-hidden />
          </button>
        </form>
      )}
    </div>
  );
}
