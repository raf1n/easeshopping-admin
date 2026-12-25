'use client';

import { FaPlus, FaRegEdit } from 'react-icons/fa';
import { ButtonLink, IconLink } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { Thumbnail } from '@/components/ui/Thumbnail';
import { useListState } from '@/hooks/useListState';
import { formatDate } from '@/lib/format';
import { optionsFrom } from '@/lib/options';
import type { Blog } from '@/types/api';
import { useGetBlogCategoriesQuery } from '../blogCategoriesApi';
import { useDeleteBlogMutation, useGetBlogsQuery, useUpdateBlogMutation } from '../blogsApi';

export function BlogsScreen() {
  const list = useListState();
  const { data: categories } = useGetBlogCategoriesQuery();
  const [update] = useUpdateBlogMutation();
  const [remove] = useDeleteBlogMutation();

  const columns: Column<Blog>[] = [
    { title: 'Picture', cell: ({ imageURL }) => <Thumbnail src={imageURL} /> },
    { title: 'Title', sortKey: 'title', cell: ({ title }) => title },
    { title: 'Category', sortKey: 'categoryName', cell: ({ blogCategory }) => blogCategory?.name },
    { title: 'Date', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
    { title: 'Home page', sortKey: 'isShowHomepage', cell: ({ isShowHomepage }) => (isShowHomepage ? 'Yes' : 'No') },
    {
      title: 'Status',
      sortKey: 'status',
      cell: ({ slug, title, status }) => (
        <StatusToggle name={title} status={status} onChange={(next) => update({ slug, body: { status: next } }).unwrap()} />
      ),
    },
  ];

  return (
    <ListPage
      title="Posts"
      list={list}
      result={useGetBlogsQuery({ ...list.pageQuery, categorySlug: list.filter })}
      columns={columns}
      nameOf={({ title }) => title}
      searchLabel="title"
      filter={{ label: 'Category', options: optionsFrom(categories, ({ slug }) => slug, ({ name }) => name) }}
      actions={
        <ButtonLink href="/admin/blogs/new">
          <FaPlus aria-hidden /> Write a post
        </ButtonLink>
      }
      rowActions={({ slug, title }) => (
        <IconLink label={`Edit ${title}`} href={`/admin/blogs/${slug}`}>
          <FaRegEdit aria-hidden />
        </IconLink>
      )}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}
