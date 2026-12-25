import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { ListControls } from '@/hooks/useListState';
import { ListPage } from './ListPage';

const rows = [
  { id: '1', name: 'Lamp' },
  { id: '2', name: 'Chair' },
];
const list = { page: 0, query: {}, setPage: vi.fn(), toggleSort: vi.fn(), reset: vi.fn() } as unknown as ListControls;
const loaded = <Data,>(data: Data) => ({ data, isFetching: false, refetch: vi.fn() });

beforeEach(() => {
  // jsdom has no dialogs.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});
afterEach(cleanup);

it('deletes a record only after the question is confirmed', async () => {
  const onDelete = vi.fn(async () => undefined);
  render(
    <ListPage
      title="Things"
      list={list}
      result={loaded(rows)}
      columns={[{ title: 'Name', cell: ({ name }) => name }]}
      nameOf={({ name }) => name}
      onDelete={onDelete}
      canDelete={({ name }) => name === 'Lamp'}
    />,
  );
  expect(screen.queryByRole('button', { name: 'Delete Chair' })).toBeNull();

  await userEvent.click(screen.getByRole('button', { name: 'Delete Lamp' }));
  expect(onDelete).not.toHaveBeenCalled();

  await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
  expect(onDelete).toHaveBeenCalledWith(rows[0]);
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
});

it('offers a way back from an empty last page', async () => {
  render(
    <ListPage
      title="Things"
      list={{ ...list, page: 1 }}
      result={loaded({ items: [] as typeof rows, total: 20 })}
      columns={[]}
      nameOf={({ name }) => name}
    />,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Show everything' }));
  expect(list.reset).toHaveBeenCalled();
});
