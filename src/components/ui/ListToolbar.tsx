import type { FormEvent } from 'react';
import { LuSearch } from 'react-icons/lu';
import type { ListControls } from '@/hooks/useListState';
import { formValues } from '@/lib/formValues';

export interface ListFilter {
  label: string;
  /** The choices, as value and label. */
  options: Record<string, string>;
  /** A list that opens, for choices that can become many. Otherwise every choice is one click away. */
  isDropdown?: boolean;
}

interface ListToolbarProps {
  list: ListControls;
  searchLabel?: string;
  filter?: ListFilter;
}

export function ListToolbar({ list, searchLabel, filter }: ListToolbarProps) {
  if (!searchLabel && !filter) return null;
  const Filter = filter?.isDropdown ? FilterDropdown : FilterTabs;
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      {filter && <Filter list={list} filter={filter} />}
      {searchLabel && <SearchField list={list} label={`Search by ${searchLabel}`} />}
    </div>
  );
}

function FilterTabs({ list, filter }: { list: ListControls; filter: ListFilter }) {
  return (
    <div role="group" aria-label={filter.label} className="-mx-1 flex max-w-full gap-1 overflow-x-auto p-1 max-sm:order-last">
      {Object.entries({ '': 'All', ...filter.options }).map(([value, text]) => (
        <button
          key={value}
          type="button"
          aria-pressed={(list.filter ?? '') === value}
          onClick={() => list.setFilter(value)}
          className="h-9 shrink-0 rounded-lg px-3 text-muted transition-colors hover:text-ink aria-pressed:bg-surface aria-pressed:font-semibold aria-pressed:text-ink"
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function FilterDropdown({ list, filter }: { list: ListControls; filter: ListFilter }) {
  return (
    <label className="flex items-center gap-3 text-muted max-sm:order-last">
      {filter.label}
      <select
        value={list.filter ?? ''}
        onChange={(event) => list.setFilter(event.target.value)}
        className="control h-10 min-w-40 pl-3 text-ink"
      >
        <option value="">All</option>
        {Object.entries(filter.options).map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

function SearchField({ list, label }: { list: ListControls; label: string }) {
  const { search } = list.query;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    list.setSearch(formValues(event.currentTarget).search ?? '');
  };

  return (
    <form role="search" onSubmit={submit} className="control flex h-10 w-full items-center sm:w-72">
      <button type="submit" aria-label="Search" className="grid h-full w-10 shrink-0 place-items-center rounded-lg text-muted">
        <LuSearch aria-hidden />
      </button>
      <input
        key={search}
        name="search"
        type="search"
        maxLength={100}
        defaultValue={search}
        // The small cross in the field empties it without a submit.
        onChange={(event) => !event.target.value && search && list.setSearch('')}
        aria-label={label}
        placeholder={label}
        className="h-full min-w-0 flex-1 bg-transparent pr-3 outline-none placeholder:text-muted"
      />
    </form>
  );
}
