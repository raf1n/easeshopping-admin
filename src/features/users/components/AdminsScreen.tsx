'use client';

import type { Column } from '@/components/ui/DataTable';
import { TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { Button } from '@/components/ui/Button';
import { usePanel } from '@/features/auth/PanelContext';
import { useListState } from '@/hooks/useListState';
import type { User } from '@/types/api';
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import {
  useAddAdminMutation,
  useDeleteAdminMutation,
  useGetAdminsQuery,
  useSetUserStatusMutation,
} from '../usersApi';
import { nameOfPerson, personColumns } from './personColumns';

export function AdminsScreen() {
  const { user } = usePanel();
  const list = useListState();
  const [setStatus] = useSetUserStatusMutation();
  const [remove] = useDeleteAdminMutation();
  const [isAdding, setIsAdding] = useState(false);
  const isMe = ({ slug }: User) => slug === user.slug;

  const columns: Column<User>[] = [
    ...personColumns,
    {
      title: 'Status',
      sortKey: 'status',
      cell: (admin) =>
        isMe(admin) ? (
          'This is you'
        ) : (
          <StatusToggle
            name={nameOfPerson(admin)}
            status={admin.status}
            onChange={(status) => setStatus({ slug: admin.slug, status }).unwrap()}
          />
        ),
    },
  ];

  return (
    <>
      <ListPage
        title="Admins"
        list={list}
        result={useGetAdminsQuery(list.pageQuery)}
        columns={columns}
        nameOf={nameOfPerson}
        searchLabel="name"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <FaPlus aria-hidden /> Add admin
          </Button>
        }
        onDelete={({ slug }) => remove(slug).unwrap()}
        canDelete={(admin) => !isMe(admin)}
      />
      {isAdding && <AddAdminForm onClose={() => setIsAdding(false)} />}
    </>
  );
}

function AddAdminForm({ onClose }: { onClose: () => void }) {
  const [add] = useAddAdminMutation();
  return (
    <FormModal
      title="Add admin"
      saveLabel="Add"
      savedMessage="Added. They get an email to choose a password"
      save={({ fullName = '', email = '' }) => add({ fullName, email }).unwrap()}
      onClose={onClose}
    >
      <TextField label="Name" name="fullName" maxLength={100} required />
      <TextField label="Email" name="email" type="email" hint="They get a link to choose their password." required />
    </FormModal>
  );
}
