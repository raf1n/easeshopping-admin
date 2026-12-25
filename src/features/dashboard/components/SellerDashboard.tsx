'use client';

import { Figures } from '@/components/ui/Figures';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { formatMoney } from '@/lib/format';
import { useGetSellerSummaryQuery } from '../dashboardApi';
import { OrdersOverview } from './OrdersOverview';

const PERIODS = { today: 'Today', thisMonth: 'This month', thisYear: 'This year', total: 'Since the start' } as const;
const PERIOD_NAMES = Object.keys(PERIODS) as (keyof typeof PERIODS)[];

export function SellerDashboard() {
  return (
    <>
      <PageTitle title="Dashboard" />
      <Query of={useGetSellerSummaryQuery()}>
        {({ sales, ...counts }) => (
          <div className="space-y-10">
            <OrdersOverview counts={counts} href="/seller/orders" />
            <section>
              <PageTitle title="Sales" level={2} />
              <Figures
                figures={PERIOD_NAMES.map((period) => ({
                  label: PERIODS[period],
                  value: formatMoney(sales[period].amount),
                  detail: `${sales[period].quantity} ${sales[period].quantity === 1 ? 'product' : 'products'}`,
                }))}
              />
            </section>
            <section>
              <PageTitle title="Shop" level={2} />
              <Figures
                figures={[
                  { label: 'Orders of today', value: counts.todayOrdersCount, href: '/seller/orders' },
                  { label: 'Products', value: counts.productCount, href: '/seller/products' },
                  { label: 'Reviews', value: counts.reviewCount, href: '/seller/reviews' },
                  { label: 'Reports', value: counts.reportedCount, href: '/seller/reports' },
                ]}
              />
            </section>
          </div>
        )}
      </Query>
    </>
  );
}
