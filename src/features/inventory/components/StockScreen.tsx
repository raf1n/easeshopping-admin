'use client';

import { useState } from 'react';
import { LuTrash2 } from 'react-icons/lu';
import { IconButton } from '@/components/ui/Button';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { DataTable, type Column } from '@/components/ui/DataTable';
import { NumberField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { usePanel } from '@/features/auth/PanelContext';
import { formatDate } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { Inventory } from '@/types/api';
import { useAddStockMutation, useDeleteStockEntryMutation, useGetStockHistoryQuery } from '../inventoryApi';

/** The stock of one product: what was added when, and a form to add more. */
export function StockScreen({ slug }: { slug: string }) {
  const { base } = usePanel();
  const [addStock] = useAddStockMutation();
  const [deleteEntry, { isLoading: isDeleting }] = useDeleteStockEntryMutation();
  const [removing, setRemoving] = useState<Inventory | null>(null);

  const remove = async (entry: Inventory) => {
    await notify(deleteEntry(entry.slug).unwrap(), 'Deleted');
    setRemoving(null);
  };

  const columns: Column<Inventory>[] = [
    { title: 'Date', cell: ({ createdAt }) => formatDate(createdAt) },
    { title: 'Added', isNumber: true, cell: ({ quantity }) => quantity },
    {
      title: 'Actions',
      isTitleHidden: true,
      cell: (entry) => (
        <div className="flex sm:justify-end">
          <IconButton label={`Delete the ${entry.quantity} added`} tone="danger" onClick={() => setRemoving(entry)}>
            <LuTrash2 aria-hidden />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <Query of={useGetStockHistoryQuery(slug)}>
      {({ productName, stock, stockInData }) => (
        <>
          <PageTitle title={productName} back={{ label: 'All products', href: `${base}/inventory` }} />
          <div className="grid items-start gap-x-12 gap-y-6 lg:grid-cols-[320px_1fr]">
            <FormCard
              title={`${stock} in stock`}
              saveLabel="Add stock"
              savedMessage="The stock is added"
              save={({ quantity }) => addStock({ productSlug: slug, quantity: Number(quantity) }).unwrap()}
              onSaved={(form) => form.reset()}
            >
              <NumberField label="Quantity" name="quantity" min={1} max={1_000_000} step={1} required />
            </FormCard>
            <div>
              {stockInData.length ? (
                <DataTable label="Added stock" columns={columns} rows={stockInData} />
              ) : (
                <Empty title="No stock was added yet" />
              )}
            </div>
          </div>
          {removing && (
            <ConfirmModal
              title="Delete this entry?"
              message={`This takes ${removing.quantity} out of the stock again.`}
              confirmLabel="Delete"
              isBusy={isDeleting}
              onConfirm={() => remove(removing)}
              onClose={() => setRemoving(null)}
            />
          )}
        </>
      )}
    </Query>
  );
}
