'use client';

import Link from 'next/link';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { usePanel } from '@/features/auth/PanelContext';
import { useListState } from '@/hooks/useListState';
import { formatDate } from '@/lib/format';
import type { Report } from '@/types/api';
import { useDeleteReportMutation, useGetReportsQuery } from '../reportsApi';

export function ReportsScreen() {
  const { base, isAdmin, user } = usePanel();
  const list = useListState();
  const [remove] = useDeleteReportMutation();

  const columns: Column<Report>[] = [
    { title: 'Customer', sortKey: 'fullName', cell: ({ user: reporter }) => reporter?.fullName },
    {
      title: 'Product',
      sortKey: 'productName',
      cell: ({ productSlug, reportedProducts }) => (
        <Link href={`${base}/products/${productSlug}`} className="text-brand hover:underline">
          {reportedProducts?.productName ?? productSlug}
        </Link>
      ),
    },
    { title: 'Problem', sortKey: 'title', cell: ({ title }) => title },
    { title: 'Details', cell: ({ note }) => <p className="max-w-md min-w-52 whitespace-pre-line">{note}</p> },
    { title: 'Date', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
  ];

  return (
    <ListPage
      title="Reports"
      list={list}
      result={useGetReportsQuery({ ...list.pageQuery, sellerSlug: isAdmin ? undefined : user.slug })}
      columns={columns}
      nameOf={({ title }) => title}
      searchLabel="customer"
      onDelete={isAdmin ? ({ slug }) => remove(slug).unwrap() : undefined}
    />
  );
}
