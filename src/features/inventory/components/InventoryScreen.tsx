'use client';

import { FaEye } from 'react-icons/fa';
import { Badge } from '@/components/ui/Badge';
import { IconLink } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { Thumbnail } from '@/components/ui/Thumbnail';
import { usePanel } from '@/features/auth/PanelContext';
import { useListState } from '@/hooks/useListState';
import type { ProductStock } from '@/types/api';
import { useGetStockQuery } from '../inventoryApi';

const totalOf = ({ stockData }: ProductStock, type: 'stockIn' | 'stockOut') =>
  stockData?.find((total) => total.type === type)?.totalCount ?? 0;

const columns: Column<ProductStock>[] = [
  { title: 'Picture', cell: ({ imageURL }) => <Thumbnail src={imageURL?.[0]} /> },
  { title: 'Product', sortKey: 'productName', cell: ({ productName }) => productName },
  { title: 'Added', cell: (product) => totalOf(product, 'stockIn') },
  { title: 'Sold', cell: (product) => totalOf(product, 'stockOut') },
  { title: 'In stock', sortKey: 'stock', cell: ({ stock }) => (stock ? stock : <Badge tone="bad">None</Badge>) },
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
          <FaEye aria-hidden />
        </IconLink>
      )}
    />
  );
}
