'use client';

import { LuWarehouse, LuPlus, LuPencil } from 'react-icons/lu';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink, IconLink } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { PictureName } from '@/components/ui/PictureName';
import { usePanel } from '@/features/auth/PanelContext';
import { useListState } from '@/hooks/useListState';
import { formatMoney } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { Product } from '@/types/api';
import { useDeleteProductMutation, useGetProductsQuery, useUpdateProductMutation } from '../productsApi';
import { ImportProducts } from './ImportProducts';

const VIEWS = { outOfStock: 'Out of stock', pending: 'Waiting for approval' };

export function ProductsScreen() {
  const { base, isAdmin, user } = usePanel();
  const list = useListState();
  const [update] = useUpdateProductMutation();
  const [remove] = useDeleteProductMutation();
  const result = useGetProductsQuery({
    ...list.pageQuery,
    view: list.filter,
    sellerSlug: isAdmin ? undefined : user.slug,
  });
  const approve = (slug: string) =>
    notify(update({ slug, body: { approvalStatus: 'approved' } }).unwrap(), 'Customers can see this product now');

  const columns: Column<Product>[] = [
    {
      title: 'Name',
      sortKey: 'productName',
      cell: ({ productName, imageURL }) => <PictureName src={imageURL?.[0]}>{productName}</PictureName>,
    },
    {
      title: 'Price',
      isNumber: true,
      sortKey: 'price',
      cell: ({ price, offerPrice }) =>
        offerPrice ? (
          <span>
            {formatMoney(offerPrice)} <del className="text-muted">{formatMoney(price)}</del>
          </span>
        ) : (
          formatMoney(price)
        ),
    },
    {
      title: 'Stock',
      isNumber: true,
      sortKey: 'stock',
      cell: ({ stock }) => (stock ? stock : <Badge tone="bad">None</Badge>),
    },
    {
      title: 'Approval',
      sortKey: 'approvalStatus',
      cell: ({ slug, approvalStatus, productName }) =>
        approvalStatus === 'approved' ? (
          <Badge tone="good">Approved</Badge>
        ) : isAdmin ? (
          <Button variant="outline" size="small" aria-label={`Approve ${productName}`} onClick={() => approve(slug)}>
            Approve
          </Button>
        ) : (
          <Badge tone="wait">Waiting</Badge>
        ),
    },
    {
      title: 'Status',
      sortKey: 'status',
      cell: ({ slug, productName, status }) => (
        <StatusToggle
          name={productName}
          status={status}
          onChange={(next) => update({ slug, body: { status: next } }).unwrap()}
        />
      ),
    },
  ];

  return (
    <ListPage
      title="Products"
      list={list}
      result={result}
      columns={columns}
      nameOf={({ productName }) => productName}
      searchLabel="name"
      filter={{ label: 'Show', options: isAdmin ? { ...VIEWS, fromSellers: 'From sellers' } : VIEWS }}
      actions={
        <>
          <ImportProducts />
          <ButtonLink href={`${base}/products/new`}>
            <LuPlus aria-hidden /> Add product
          </ButtonLink>
        </>
      }
      rowActions={({ slug, productName }) => (
        <>
          <IconLink label={`Edit ${productName}`} href={`${base}/products/${slug}`}>
            <LuPencil aria-hidden />
          </IconLink>
          <IconLink label={`Stock of ${productName}`} href={`${base}/inventory/${slug}`}>
            <LuWarehouse aria-hidden />
          </IconLink>
        </>
      )}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
