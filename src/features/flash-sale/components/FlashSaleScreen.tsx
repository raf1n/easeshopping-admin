'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { Thumbnail } from '@/components/ui/Thumbnail';
import { useListState } from '@/hooks/useListState';
import { formatMoney } from '@/lib/format';
import type { FlashSale } from '@/types/api';
import {
  useGetFlashSaleProductsQuery,
  useRemoveFromFlashSaleMutation,
  useUpdateFlashSaleProductMutation,
} from '../flashSaleApi';
import { AddFlashSaleProduct } from './AddFlashSaleProduct';
import { FlashSaleBannerForm } from './FlashSaleBannerForm';

const nameOf = ({ productsData, productSlug }: FlashSale) => productsData?.productName ?? productSlug;

export function FlashSaleScreen() {
  const list = useListState();
  const [update] = useUpdateFlashSaleProductMutation();
  const [remove] = useRemoveFromFlashSaleMutation();

  const columns: Column<FlashSale>[] = [
    { title: 'Picture', cell: ({ productsData }) => <Thumbnail src={productsData?.imageURL?.[0]} /> },
    { title: 'Product', sortKey: 'productName', cell: nameOf },
    {
      title: 'Price',
      cell: ({ productsData }) => productsData && formatMoney(productsData.offerPrice || productsData.price),
    },
    {
      title: 'Status',
      sortKey: 'status',
      cell: (row) => (
        <StatusToggle
          name={nameOf(row)}
          status={row.status}
          onChange={(status) => update({ slug: row.slug, status }).unwrap()}
        />
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <ListPage
        title="Flash sale"
        list={list}
        result={useGetFlashSaleProductsQuery(list.query)}
        columns={columns}
        nameOf={nameOf}
        searchLabel="product"
        actions={<AddFlashSaleProduct />}
        onDelete={({ slug }) => remove(slug).unwrap()}
      />
      <FlashSaleBannerForm />
    </div>
  );
}
