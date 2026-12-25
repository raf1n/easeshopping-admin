'use client';

import { LuEye } from 'react-icons/lu';
import { IconLink } from '@/components/ui/Button';
import { Figures } from '@/components/ui/Figures';
import { ListPage } from '@/components/ui/ListPage';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { orderColumns } from '@/features/orders/components/orderColumns';
import { useListState } from '@/hooks/useListState';
import { useGetAdminSummaryQuery } from '../dashboardApi';
import { OrdersOverview } from './OrdersOverview';

export function AdminDashboard() {
  const list = useListState();
  const summary = useGetAdminSummaryQuery(list.pageQuery);
  return (
    <>
      <PageTitle title="Dashboard" />
      <Query of={summary}>
        {(counts) => (
          <div className="mb-10 space-y-6">
            <OrdersOverview counts={counts} href="/admin/orders" />
            <Figures
              figures={[
                { label: 'Products', value: counts.productCount, href: '/admin/products' },
                { label: 'Brands', value: counts.brandCount, href: '/admin/brands' },
                { label: 'Categories', value: counts.categoryCount, href: '/admin/categories' },
                { label: 'Reviews', value: counts.reviewCount, href: '/admin/reviews' },
                { label: 'Reports', value: counts.reportedCount, href: '/admin/reports' },
                { label: 'Accounts', value: counts.usersCount },
              ]}
            />
          </div>
        )}
      </Query>
      <ListPage
        title="Orders of today"
        level={2}
        list={list}
        result={{ ...summary, data: summary.data?.todayNewOrders }}
        columns={orderColumns}
        nameOf={({ slug }) => slug}
        rowActions={({ slug }) => (
          <IconLink label={`Open ${slug}`} href={`/admin/orders/${slug}`}>
            <LuEye aria-hidden />
          </IconLink>
        )}
      />
    </>
  );
}
