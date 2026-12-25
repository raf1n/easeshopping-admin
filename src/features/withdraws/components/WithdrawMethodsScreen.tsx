'use client';

import type { Column } from '@/components/ui/DataTable';
import { NumberField, StatusField, TextArea, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import { formatMoney } from '@/lib/format';
import type { Status, WithdrawMethod } from '@/types/api';
import {
  useCreateWithdrawMethodMutation,
  useDeleteWithdrawMethodMutation,
  useGetWithdrawMethodsQuery,
  useUpdateWithdrawMethodMutation,
} from '../withdrawMethodsApi';

/** The backend accepts only amounts in this range. */
const AMOUNTS = { min: 1000, max: 500_000 };

export function WithdrawMethodsScreen() {
  const list = useListState();
  const [update] = useUpdateWithdrawMethodMutation();
  const [remove] = useDeleteWithdrawMethodMutation();

  const columns: Column<WithdrawMethod>[] = [
    { title: 'Name', sortKey: 'name', cell: ({ name }) => name },
    { title: 'Smallest amount', isNumber: true, sortKey: 'min', cell: ({ min }) => formatMoney(min) },
    { title: 'Largest amount', isNumber: true, sortKey: 'max', cell: ({ max }) => formatMoney(max) },
    { title: 'Charge', isNumber: true, sortKey: 'charge', cell: ({ charge }) => `${charge}%` },
    {
      title: 'Status',
      sortKey: 'status',
      cell: ({ slug, name, status }) => (
        <StatusToggle name={name} status={status} onChange={(next) => update({ slug, body: { status: next } }).unwrap()} />
      ),
    },
  ];

  return (
    <ListPage
      title="Withdraw methods"
      list={list}
      result={useGetWithdrawMethodsQuery(list.query)}
      columns={columns}
      nameOf={({ name }) => name}
      searchLabel="name"
      form={{ addLabel: 'Add method', render: (method, onClose) => <MethodForm method={method} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}

function MethodForm({ method, onClose }: { method?: WithdrawMethod; onClose: () => void }) {
  const [create] = useCreateWithdrawMethodMutation();
  const [update] = useUpdateWithdrawMethodMutation();

  const save = ({ name = '', description, ...values }: Record<string, string>) => {
    const body = {
      name,
      description,
      min: Number(values.min),
      max: Number(values.max),
      charge: Number(values.charge),
      status: values.status as Status,
    };
    return method ? update({ slug: method.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={method ? 'Edit withdraw method' : 'Add withdraw method'} save={save} onClose={onClose}>
      <TextField label="Name" name="name" defaultValue={method?.name} maxLength={50} required />
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Smallest amount (৳)" name="min" {...AMOUNTS} defaultValue={method?.min} required />
        <NumberField label="Largest amount (৳)" name="max" {...AMOUNTS} defaultValue={method?.max} required />
        <NumberField label="Charge (%)" name="charge" max={100} defaultValue={method?.charge ?? 0} required />
      </div>
      <TextArea
        label="What the seller has to send"
        name="description"
        defaultValue={method?.description ?? ''}
        maxLength={200}
        hint="Such as: your bank, branch and account number"
      />
      <StatusField defaultValue={method?.status} />
    </FormModal>
  );
}
