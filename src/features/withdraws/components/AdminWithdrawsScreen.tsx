'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { useListState } from '@/hooks/useListState';
import { formatMoney } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { Withdraw } from '@/types/api';
import { WITHDRAW_STATUSES } from '../withdrawLabels';
import { useDecideWithdrawMutation, useGetWithdrawsQuery } from '../withdrawsApi';
import { withdrawColumns } from './withdrawColumns';

const columns: Column<Withdraw>[] = [
  { title: 'Seller', sortKey: 'fullName', cell: ({ seller }) => seller.shop?.shopName || seller.fullName },
  ...withdrawColumns,
];

type Decision = { withdraw: Withdraw; status: 'paid' | 'rejected' };

export function AdminWithdrawsScreen() {
  const list = useListState();
  const [decide, { isLoading }] = useDecideWithdrawMutation();
  const [decision, setDecision] = useState<Decision | null>(null);

  const confirm = async ({ withdraw, status }: Decision) => {
    await notify(decide({ slug: withdraw.slug, status }).unwrap(), 'Saved');
    setDecision(null);
  };

  return (
    <>
      <ListPage
        title="Withdrawals"
        list={list}
        result={useGetWithdrawsQuery({ ...list.pageQuery, status: list.filter })}
        columns={columns}
        nameOf={({ slug }) => slug}
        searchLabel="seller"
        filter={{ label: 'Status', options: WITHDRAW_STATUSES }}
        rowActions={(withdraw) =>
          withdraw.status === 'pending' && (
            <>
              <Button variant="outline" size="small" onClick={() => setDecision({ withdraw, status: 'paid' })}>
                Paid
              </Button>
              <Button variant="outline" size="small" onClick={() => setDecision({ withdraw, status: 'rejected' })}>
                Reject
              </Button>
            </>
          )
        }
      />
      {decision && (
        <ConfirmModal
          title={decision.status === 'paid' ? 'Is this paid out?' : 'Reject this request?'}
          message={
            decision.status === 'paid'
              ? `Confirm this after you sent ${formatMoney(decision.withdraw.amount - decision.withdraw.charge)} to the seller. This page only records it.`
              : 'The amount goes back to the balance of the seller.'
          }
          confirmLabel={decision.status === 'paid' ? 'It is paid' : 'Reject'}
          isBusy={isLoading}
          onConfirm={() => confirm(decision)}
          onClose={() => setDecision(null)}
        />
      )}
    </>
  );
}
