import type { ReactNode } from 'react';
import { LuArrowDown, LuArrowUp, LuChevronsUpDown } from 'react-icons/lu';
import type { ListQuery } from '@/types/api';

export interface Column<Row> {
  title: string;
  cell: (row: Row) => ReactNode;
  /** The field the backend sorts by. Without it, the column cannot be sorted. */
  sortKey?: string;
  /** Numbers and amounts stand on the right, so that they can be compared. */
  isNumber?: boolean;
  /** The title is only read aloud, such as above buttons. */
  isTitleHidden?: boolean;
}

interface DataTableProps<Row> {
  label: string;
  columns: Column<Row>[];
  rows: Row[];
  sort?: Pick<ListQuery, 'sortBy' | 'sortType'>;
  onSort?: (sortKey: string) => void;
}

const SORT_ICONS = { asc: LuArrowUp, desc: LuArrowDown, none: LuChevronsUpDown };
const ARIA_SORT = { asc: 'ascending', desc: 'descending', none: undefined } as const;
const NUMBER = 'text-right tabular-nums whitespace-nowrap';

/** Phones get each row as a small block with the titles beside the values. The roles keep it a table for screen readers. */
export function DataTable<Row extends { id: string }>({ label, columns, rows, sort, onSort }: DataTableProps<Row>) {
  return (
    <div className="-mx-4 overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
      <table role="table" className="w-full text-left max-sm:block">
        <thead role="rowgroup" className="max-sm:block">
          <tr role="row" className="border-b border-line text-sm text-muted max-sm:flex max-sm:gap-4 max-sm:overflow-x-auto max-sm:px-4">
            {columns.map(({ title, sortKey, isNumber, isTitleHidden }) => {
              const direction = (sortKey && sort?.sortBy === sortKey && sort.sortType) || 'none';
              const Icon = SORT_ICONS[direction];
              const isSortable = sortKey && onSort;
              return (
                <th
                  key={title}
                  role="columnheader"
                  aria-sort={ARIA_SORT[direction]}
                  className={`px-4 py-2.5 font-medium whitespace-nowrap max-sm:px-0 ${isNumber ? NUMBER : ''} ${isSortable ? '' : 'max-sm:sr-only'}`}
                >
                  {isSortable ? (
                    <button
                      type="button"
                      onClick={() => onSort(sortKey)}
                      className={`inline-flex items-center gap-1 hover:text-ink ${direction === 'none' ? '' : 'font-semibold text-ink'}`}
                    >
                      {title}
                      <Icon aria-hidden className={direction === 'none' ? 'opacity-50' : ''} />
                    </button>
                  ) : (
                    <span className={isTitleHidden ? 'sr-only' : ''}>{title}</span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((row) => (
            <tr
              key={row.id}
              role="row"
              className="border-b border-line transition-colors hover:bg-surface/70 max-sm:block max-sm:space-y-1.5 max-sm:px-4 max-sm:py-4"
            >
              {columns.map(({ title, cell, isNumber, isTitleHidden }, index) => (
                <td
                  key={title}
                  role="cell"
                  data-title={index && !isTitleHidden ? title : undefined}
                  className={`px-4 py-2.5 align-middle max-sm:flex max-sm:p-0 max-sm:text-left max-sm:data-title:before:w-28 max-sm:data-title:before:shrink-0 max-sm:data-title:before:text-muted max-sm:data-title:before:content-[attr(data-title)] ${isNumber ? NUMBER : ''}`}
                >
                  {cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
