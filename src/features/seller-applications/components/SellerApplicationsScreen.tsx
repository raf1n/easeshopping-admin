'use client';

import { useState } from 'react';
import { Badge, type Tone } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { DetailList } from '@/components/ui/DetailList';
import { ListPage } from '@/components/ui/ListPage';
import { Modal } from '@/components/ui/Modal';
import { useListState } from '@/hooks/useListState';
import { formatDate } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { SellerApplication } from '@/types/api';
import { useDecideSellerApplicationMutation, useGetSellerApplicationsQuery } from '../sellerApplicationsApi';

const STATUSES = { pending: 'Pending', approved: 'Approved', rejected: 'Rejected' };
const TONES: Record<SellerApplication['status'], Tone> = { pending: 'wait', approved: 'good', rejected: 'bad' };

const columns: Column<SellerApplication>[] = [
  { title: 'Shop', cell: ({ shop }) => shop?.shopName },
  { title: 'Name', sortKey: 'fullName', cell: ({ fullName }) => fullName },
  { title: 'Email', sortKey: 'email', cell: ({ email }) => <span className="break-all">{email}</span> },
  { title: 'Date', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
  { title: 'Status', sortKey: 'status', cell: ({ status }) => <Badge tone={TONES[status]}>{STATUSES[status]}</Badge> },
];

export function SellerApplicationsScreen() {
  const list = useListState();
  const [open, setOpen] = useState<SellerApplication | null>(null);
  return (
    <>
      <ListPage
        title="Seller applications"
        list={list}
        result={useGetSellerApplicationsQuery({ ...list.pageQuery, status: list.filter })}
        columns={columns}
        nameOf={({ fullName }) => fullName}
        searchLabel="name"
        filter={{ label: 'Status', options: STATUSES }}
        rowActions={(application) => (
          <Button variant="outline" size="small" aria-label={`Open ${application.fullName}`} onClick={() => setOpen(application)}>
            Open
          </Button>
        )}
      />
      {open && <ApplicationModal application={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function ApplicationModal({ application, onClose }: { application: SellerApplication; onClose: () => void }) {
  const [decide, { isLoading }] = useDecideSellerApplicationMutation();
  const { slug, fullName, email, phone, shop, status } = application;

  const answer = async (decision: 'approved' | 'rejected') => {
    const message = decision === 'approved' ? 'They are a seller now' : 'The application is rejected';
    if (await notify(decide({ slug, status: decision }).unwrap(), message)) onClose();
  };

  return (
    <Modal title={shop?.shopName || fullName} onClose={onClose}>
      <DetailList
        details={{
          Name: fullName,
          Email: email,
          Phone: phone,
          Address: shop?.shopAddress,
          Open: [shop?.opensAt, shop?.closeAt].filter(Boolean).join(' to '),
          Greeting: shop?.greetingsMessage,
        }}
      />
      {status === 'pending' && (
        <div className="flex justify-end gap-3 pt-6">
          <Button variant="outline" disabled={isLoading} onClick={() => answer('rejected')}>
            Reject
          </Button>
          <Button disabled={isLoading} onClick={() => answer('approved')}>
            Approve
          </Button>
        </div>
      )}
    </Modal>
  );
}
