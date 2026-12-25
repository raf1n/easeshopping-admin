'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { PictureName } from '@/components/ui/PictureName';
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
    {
      title: 'Product',
      sortKey: 'productName',
      cell: (row) => <PictureName src={row.productsData?.imageURL?.[0]}>{nameOf(row)}</PictureName>,
    },
    {
      title: 'Price',
      isNumber: true,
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
