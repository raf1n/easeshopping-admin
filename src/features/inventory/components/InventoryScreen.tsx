'use client';

import { LuEye } from 'react-icons/lu';
import { Badge } from '@/components/ui/Badge';
import { IconLink } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { PictureName } from '@/components/ui/PictureName';
import { usePanel } from '@/features/auth/PanelContext';
import { useListState } from '@/hooks/useListState';
import type { ProductStock } from '@/types/api';
import { useGetStockQuery } from '../inventoryApi';

const totalOf = ({ stockData }: ProductStock, type: 'stockIn' | 'stockOut') =>
  stockData?.find((total) => total.type === type)?.totalCount ?? 0;

const columns: Column<ProductStock>[] = [
  {
    title: 'Product',
    sortKey: 'productName',
    cell: ({ productName, imageURL }) => <PictureName src={imageURL?.[0]}>{productName}</PictureName>,
  },
  { title: 'Added', isNumber: true, cell: (product) => totalOf(product, 'stockIn') },
  { title: 'Sold', isNumber: true, cell: (product) => totalOf(product, 'stockOut') },
  { title: 'In stock', isNumber: true, sortKey: 'stock', cell: ({ stock }) => (stock ? stock : <Badge tone="bad">None</Badge>) },
];

export function InventoryScreen() {
  const { base, isAdmin, user } = usePanel();
  const list = useListState();
  return (
    <ListPage
      title="Inventory"
      list={list}
      result={useGetStockQuery({ ...list.pageQuery, sellerSlug: isAdmin ? undefined : user.slug })}
      columns={columns}
      nameOf={({ productName }) => productName}
      searchLabel="product"
      rowActions={({ slug, productName }) => (
        <IconLink label={`Stock of ${productName}`} href={`${base}/inventory/${slug}`}>
          <LuEye aria-hidden />
        </IconLink>
      )}
    />
  );
}
