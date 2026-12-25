import type { ReactNode } from 'react';
import { FaSort, FaSortDown, FaSortUp } from 'react-icons/fa';
import type { ListQuery } from '@/types/api';

export interface Column<Row> {
  title: string;
  cell: (row: Row) => ReactNode;
  /** The field the backend sorts by. Without it, the column cannot be sorted. */
  sortKey?: string;
}

interface DataTableProps<Row> {
  label: string;
  columns: Column<Row>[];
  rows: Row[];
  sort?: Pick<ListQuery, 'sortBy' | 'sortType'>;
  onSort?: (sortKey: string) => void;
}

const SORT_ICONS = { asc: FaSortUp, desc: FaSortDown, none: FaSort };
const ARIA_SORT = { asc: 'ascending', desc: 'descending', none: undefined } as const;

export function DataTable<Row extends { id: string }>({ label, columns, rows, sort, onSort }: DataTableProps<Row>) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
      <table className="w-full text-left">
        <thead className="bg-surface">
          <tr>
            {columns.map(({ title, sortKey }) => {
              const direction = (sortKey && sort?.sortBy === sortKey && sort.sortType) || 'none';
              const Icon = SORT_ICONS[direction];
              return (
                <th key={title} aria-sort={ARIA_SORT[direction]} className="px-4 py-3 font-bold whitespace-nowrap">
                  {sortKey && onSort ? (
                    <button type="button" onClick={() => onSort(sortKey)} className="flex items-center gap-1.5">
                      {title}
                      <Icon aria-hidden className={direction === 'none' ? 'opacity-40' : 'text-brand'} />
                    </button>
                  ) : (
                    title
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-line">
              {columns.map(({ title, cell }) => (
                <td key={title} className="px-4 py-3 align-middle">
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
