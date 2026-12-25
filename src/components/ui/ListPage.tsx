'use client';

import { useState, type ReactNode } from 'react';
import { LuPencil, LuPlus, LuTrash2 } from 'react-icons/lu';
import type { ListControls } from '@/hooks/useListState';
import { PAGE_SIZE } from '@/lib/config';
import { notify } from '@/lib/notify';
import type { Page } from '@/types/api';
import { Button, IconButton } from './Button';
import { ConfirmModal } from './ConfirmModal';
import { DataTable, type Column } from './DataTable';
import { ListToolbar, type ListFilter } from './ListToolbar';
import { PageTitle } from './PageTitle';
import { Pagination } from './Pagination';
import { Query, type QueryResult } from './Query';
import { Empty } from './Status';

interface ListPageProps<Row> {
  title: string;
  /** 2 when the page has another heading above. */
  level?: 1 | 2;
  list: ListControls;
  /** What a `use…Query` hook answers: one page of records, or all of them. */
  result: QueryResult<Page<Row> | Row[]>;
  columns: Column<Row>[];
  /** Names a record in buttons and questions. */
  nameOf: (row: Row) => string;
  /** What the search looks at, such as "Product name". */
  searchLabel?: string;
  filter?: ListFilter;
  /** Buttons beside the heading. */
  actions?: ReactNode;
  /** Adds "Add" and "Edit" buttons, which open this form. */
  form?: { addLabel: string; render: (row: Row | undefined, onClose: () => void) => ReactNode };
  /** More buttons for one record. */
  rowActions?: (row: Row) => ReactNode;
  onDelete?: (row: Row) => Promise<unknown>;
  canDelete?: (row: Row) => boolean;
}

type OpenDialog<Row> = { kind: 'add' } | { kind: 'edit' | 'delete'; row: Row } | null;

/** A page with one table: search, filter, sorting, pages, and dialogs to add, edit and delete. */
export function ListPage<Row extends { id: string }>({
  title,
  level,
  list,
  result,
  columns,
  nameOf,
  searchLabel,
  filter,
  actions,
  form,
  rowActions,
  onDelete,
  canDelete = () => true,
}: ListPageProps<Row>) {
  const [dialog, setDialog] = useState<OpenDialog<Row>>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const close = () => setDialog(null);

  const remove = async (row: Row) => {
    setIsDeleting(true);
    await notify(onDelete!(row), 'Deleted');
    setIsDeleting(false);
    close();
  };

  const actionColumn: Column<Row> = {
    title: 'Actions',
    isTitleHidden: true,
    cell: (row) => (
      <div className="flex items-center gap-1 max-sm:-ml-2 sm:justify-end">
        {rowActions?.(row)}
        {form && (
          <IconButton label={`Edit ${nameOf(row)}`} onClick={() => setDialog({ kind: 'edit', row })}>
            <LuPencil aria-hidden />
          </IconButton>
        )}
        {onDelete && canDelete(row) && (
          <IconButton label={`Delete ${nameOf(row)}`} tone="danger" onClick={() => setDialog({ kind: 'delete', row })}>
            <LuTrash2 aria-hidden />
          </IconButton>
        )}
      </div>
    ),
  };
  const allColumns = form || rowActions || onDelete ? [...columns, actionColumn] : columns;

  return (
    <>
      <PageTitle title={title} level={level}>
        {actions}
        {form && (
          <Button onClick={() => setDialog({ kind: 'add' })}>
            <LuPlus aria-hidden /> {form.addLabel}
          </Button>
        )}
      </PageTitle>
      <ListToolbar list={list} searchLabel={searchLabel} filter={filter} />
        <Query of={result}>
          {(data) => {
            const { items, total } = Array.isArray(data) ? { items: data, total: 0 } : data;
            if (!items.length) return <NoRecords list={list} />;
            return (
              <>
                <DataTable label={title} columns={allColumns} rows={items} sort={list.query} onSort={list.toggleSort} />
                <Pagination page={list.page} pageSize={PAGE_SIZE} total={total} onChange={list.setPage} />
              </>
            );
          }}
        </Query>
      {dialog?.kind === 'add' && form?.render(undefined, close)}
      {dialog?.kind === 'edit' && form?.render(dialog.row, close)}
      {dialog?.kind === 'delete' && (
        <ConfirmModal
          title={`Delete ${nameOf(dialog.row)}?`}
          message="This cannot be undone."
          confirmLabel="Delete"
          isBusy={isDeleting}
          onConfirm={() => remove(dialog.row)}
          onClose={close}
        />
      )}
    </>
  );
}

function NoRecords({ list }: { list: ListControls }) {
  const isNarrowed = Boolean(list.query.search || list.filter || list.page);
  return (
    <Empty title={isNarrowed ? 'Nothing found' : 'Nothing here yet'}>
      {isNarrowed && (
        <Button variant="outline" onClick={list.reset}>
          Show everything
        </Button>
      )}
    </Empty>
  );
}
