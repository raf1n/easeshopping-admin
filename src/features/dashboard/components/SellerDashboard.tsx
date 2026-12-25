'use client';

import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { StatCard } from '@/components/ui/StatCard';
import { formatMoney } from '@/lib/format';
import { useGetSellerSummaryQuery } from '../dashboardApi';

const PERIODS = { today: 'Today', thisMonth: 'This month', thisYear: 'This year', total: 'Since the start' } as const;
const PERIOD_NAMES = Object.keys(PERIODS) as (keyof typeof PERIODS)[];

export function SellerDashboard() {
  return (
    <>
      <PageTitle title="Dashboard" />
      <Query of={useGetSellerSummaryQuery()}>
        {({ sales, ...counts }) => (
          <div className="space-y-8">
            <section>
              <h2 className="mb-3 text-base font-bold">Sales</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {PERIOD_NAMES.map((period) => (
                  <StatCard
                    key={period}
                    label={PERIODS[period]}
                    value={formatMoney(sales[period].amount)}
                    detail={`${sales[period].quantity} products`}
                  />
                ))}
              </div>
            </section>
            <section>
              <h2 className="mb-3 text-base font-bold">Shop</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Orders of today" value={counts.todayOrdersCount} href="/seller/orders" />
                <StatCard label="Orders" value={counts.allOrdersCount} href="/seller/orders" />
                <StatCard label="Pending orders" value={counts.pendingOrdersCount} href="/seller/orders?filter=pending" />
                <StatCard label="Completed orders" value={counts.completedOrdersCount} href="/seller/orders?filter=completed" />
                <StatCard label="Declined orders" value={counts.declinedOrdersCount} href="/seller/orders?filter=declined" />
                <StatCard label="Products" value={counts.productCount} href="/seller/products" />
                <StatCard label="Reviews" value={counts.reviewCount} href="/seller/reviews" />
                <StatCard label="Reports" value={counts.reportedCount} href="/seller/reports" />
              </div>
            </section>
          </div>
        )}
      </Query>
    </>
  );
}
