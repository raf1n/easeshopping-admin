'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { NumberField, SelectField, TextArea } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ListPage } from '@/components/ui/ListPage';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { Figures } from '@/components/ui/Figures';
import { useListState } from '@/hooks/useListState';
import { formatMoney } from '@/lib/format';
import { optionsFrom } from '@/lib/options';
import { useGetWithdrawMethodsQuery } from '../withdrawMethodsApi';
import { WITHDRAW_STATUSES } from '../withdrawLabels';
import { useGetBalanceQuery, useGetWithdrawsQuery, useRequestWithdrawMutation } from '../withdrawsApi';
import { withdrawColumns } from './withdrawColumns';

export function SellerWithdrawsScreen() {
  const list = useListState();
  const balance = useGetBalanceQuery();
  const [isAsking, setIsAsking] = useState(false);
  const available = balance.data?.available ?? 0;

  return (
    <>
      <PageTitle title="Withdrawals">
        <Button disabled={available <= 0} onClick={() => setIsAsking(true)}>
          Request a withdrawal
        </Button>
      </PageTitle>
      <Query of={balance}>
        {({ earned, withdrawn, pending, available: left }) => (
          <div className="mb-10">
            <Figures
              figures={[
                { label: 'Available', value: formatMoney(left) },
                { label: 'Earned', value: formatMoney(earned) },
                { label: 'Paid out', value: formatMoney(withdrawn) },
                { label: 'Requested', value: formatMoney(pending) },
              ]}
            />
          </div>
        )}
      </Query>
      <ListPage
        title="Requests"
        level={2}
        list={list}
        result={useGetWithdrawsQuery({ ...list.pageQuery, status: list.filter })}
        columns={withdrawColumns}
        nameOf={({ slug }) => slug}
        filter={{ label: 'Status', options: WITHDRAW_STATUSES }}
      />
      {isAsking && <RequestForm available={available} onClose={() => setIsAsking(false)} />}
    </>
  );
}

function RequestForm({ available, onClose }: { available: number; onClose: () => void }) {
  const { data: methods = [] } = useGetWithdrawMethodsQuery();
  const [request] = useRequestWithdrawMutation();
  const [methodSlug, setMethodSlug] = useState('');
  const method = methods.find(({ slug }) => slug === methodSlug);
  const active = methods.filter(({ status }) => status === 'active');

  return (
    <FormModal
      title="Request a withdrawal"
      saveLabel="Send the request"
      savedMessage="An admin will look at your request"
      save={({ amount, information }) => request({ methodSlug, amount: Number(amount), information }).unwrap()}
      onClose={onClose}
    >
      <SelectField
        label="Method"
        emptyLabel="Choose a method"
        options={optionsFrom(active, ({ slug }) => slug, ({ name }) => name)}
        value={methodSlug}
        onChange={(event) => setMethodSlug(event.target.value)}
        required
      />
      {method && (
        <>
          <NumberField
            label="Amount (৳)"
            name="amount"
            step={0.01}
            min={method.min}
            max={Math.min(method.max, available)}
            hint={`From ${formatMoney(method.min)} to ${formatMoney(method.max)}. You have ${formatMoney(available)}. The charge is ${method.charge}%.`}
            required
          />
          <TextArea label="Where to send it" name="information" hint={method.description ?? undefined} required />
        </>
      )}
    </FormModal>
  );
}
