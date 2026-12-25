'use client';

import { Badge } from '@/components/ui/Badge';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { Stars } from '@/components/ui/Stars';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { usePanel } from '@/features/auth/PanelContext';
import { useListState } from '@/hooks/useListState';
import type { ManagedReview } from '@/types/api';
import { useDeleteReviewMutation, useGetReviewsQuery, useSetReviewStatusMutation } from '../reviewsApi';

const nameOf = ({ user, name }: ManagedReview) => `the review of ${user?.fullName || name}`;

/** Admins can hide and delete reviews. Sellers can only read them. */
export function ReviewsScreen() {
  const { isAdmin, user } = usePanel();
  const list = useListState();
  const [setStatus] = useSetReviewStatusMutation();
  const [remove] = useDeleteReviewMutation();

  const columns: Column<ManagedReview>[] = [
    { title: 'Customer', sortKey: 'fullName', cell: ({ user: reviewer, name }) => reviewer?.fullName || name },
    { title: 'Product', sortKey: 'productName', cell: ({ reviewProducts }) => reviewProducts?.productName },
    { title: 'Rating', sortKey: 'rating', cell: ({ rating }) => <Stars rating={rating} size={14} /> },
    { title: 'Review', cell: ({ message }) => <p className="max-w-md min-w-52 whitespace-pre-line">{message}</p> },
    {
      title: 'Status',
      sortKey: 'status',
      cell: (review) =>
        isAdmin ? (
          <StatusToggle
            name={nameOf(review)}
            status={review.status}
            onChange={(status) => setStatus({ slug: review.slug, status }).unwrap()}
          />
        ) : (
          <Badge tone={review.status === 'active' ? 'good' : 'wait'}>{review.status === 'active' ? 'Shown' : 'Hidden'}</Badge>
        ),
    },
  ];

  return (
    <ListPage
      title="Reviews"
      list={list}
      result={useGetReviewsQuery({ ...list.pageQuery, sellerSlug: isAdmin ? undefined : user.slug })}
      columns={columns}
      nameOf={nameOf}
      searchLabel="customer"
      onDelete={isAdmin ? ({ slug }) => remove(slug).unwrap() : undefined}
    />
  );
}
