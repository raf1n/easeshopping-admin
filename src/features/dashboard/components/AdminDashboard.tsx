'use client';

import { FaEye } from 'react-icons/fa';
import { IconLink } from '@/components/ui/Button';
import { ListPage } from '@/components/ui/ListPage';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { StatCard } from '@/components/ui/StatCard';
import { orderColumns } from '@/features/orders/components/orderColumns';
import { useListState } from '@/hooks/useListState';
import { useGetAdminSummaryQuery } from '../dashboardApi';

export function AdminDashboard() {
  const list = useListState();
  const summary = useGetAdminSummaryQuery(list.pageQuery);
  return (
    <>
      <PageTitle title="Dashboard" />
      <Query of={summary}>
        {(counts) => (
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Orders" value={counts.allOrdersCount} href="/admin/orders" />
            <StatCard label="Pending orders" value={counts.pendingOrdersCount} href="/admin/orders?filter=pending" />
            <StatCard label="Completed orders" value={counts.completedOrdersCount} href="/admin/orders?filter=completed" />
            <StatCard label="Declined orders" value={counts.declinedOrdersCount} href="/admin/orders?filter=declined" />
            <StatCard label="Accounts" value={counts.usersCount} />
            <StatCard label="Products" value={counts.productCount} href="/admin/products" />
            <StatCard label="Brands" value={counts.brandCount} href="/admin/brands" />
            <StatCard label="Categories" value={counts.categoryCount} href="/admin/categories" />
            <StatCard label="Reviews" value={counts.reviewCount} href="/admin/reviews" />
            <StatCard label="Reports" value={counts.reportedCount} href="/admin/reports" />
          </div>
        )}
      </Query>
      <ListPage
        title="Orders of today"
        list={list}
        result={{ ...summary, data: summary.data?.todayNewOrders }}
        columns={orderColumns}
        nameOf={({ slug }) => slug}
        rowActions={({ slug }) => (
          <IconLink label={`Open ${slug}`} href={`/admin/orders/${slug}`}>
            <FaEye aria-hidden />
          </IconLink>
        )}
      />
    </>
  );
}
