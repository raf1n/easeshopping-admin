'use client';

import { FaEye } from 'react-icons/fa';
import { IconLink } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import type { User } from '@/types/api';
import { useDeleteUserMutation, useGetCustomersQuery, useSetUserStatusMutation } from '../usersApi';
import { nameOfPerson, PERSON_FILTER, personColumns } from './personColumns';

export function CustomersScreen() {
  const list = useListState();
  const [setStatus] = useSetUserStatusMutation();
  const [remove] = useDeleteUserMutation();

  const columns: Column<User>[] = [
    ...personColumns,
    {
      title: 'Status',
      sortKey: 'status',
      cell: (user) => (
        <StatusToggle
          name={nameOfPerson(user)}
          status={user.status}
          onChange={(status) => setStatus({ slug: user.slug, status }).unwrap()}
        />
      ),
    },
  ];

  return (
    <ListPage
      title="Customers"
      list={list}
      result={useGetCustomersQuery({ ...list.pageQuery, status: list.filter })}
      columns={columns}
      nameOf={nameOfPerson}
      searchLabel="name"
      filter={PERSON_FILTER}
      rowActions={(user) => (
        <IconLink label={`Open ${nameOfPerson(user)}`} href={`/admin/customers/${user.slug}`}>
          <FaEye aria-hidden />
        </IconLink>
      )}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
