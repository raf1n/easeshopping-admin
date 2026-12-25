'use client';

import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { useListState } from '@/hooks/useListState';
import { formatDate } from '@/lib/format';
import type { BlogComment } from '@/types/api';
import { useDeleteBlogCommentMutation, useGetBlogCommentsQuery, useSetBlogCommentStatusMutation } from '../blogsApi';

const nameOf = ({ name }: BlogComment) => `the comment of ${name}`;

export function BlogCommentsScreen() {
  const list = useListState();
  const [setStatus] = useSetBlogCommentStatusMutation();
  const [remove] = useDeleteBlogCommentMutation();

  const columns: Column<BlogComment>[] = [
    { title: 'Name', sortKey: 'name', cell: ({ name }) => name },
    { title: 'Comment', cell: ({ comment }) => <p className="max-w-lg min-w-52 whitespace-pre-line">{comment}</p> },
    { title: 'Post', cell: ({ blog, blogSlug }) => blog?.title ?? blogSlug },
    { title: 'Date', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
    {
      title: 'Status',
      sortKey: 'status',
      cell: (comment) => (
        <StatusToggle
          name={nameOf(comment)}
          status={comment.status}
          onChange={(status) => setStatus({ slug: comment.slug, status }).unwrap()}
        />
      ),
    },
  ];

  return (
    <ListPage
      title="Comments"
      list={list}
      result={useGetBlogCommentsQuery(list.pageQuery)}
      columns={columns}
      nameOf={nameOf}
      searchLabel="comment"
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
