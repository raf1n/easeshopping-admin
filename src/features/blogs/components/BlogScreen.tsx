'use client';

import { skipToken } from '@reduxjs/toolkit/query';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { useGetBlogCategoriesQuery } from '../blogCategoriesApi';
import { useGetBlogQuery } from '../blogsApi';
import { BlogForm } from './BlogForm';

/** Edits a post, or writes one when there is no slug. */
export function BlogScreen({ slug }: { slug?: string }) {
  const categories = useGetBlogCategoriesQuery();
  const blog = useGetBlogQuery(slug ?? skipToken);
  return (
    <>
      <PageTitle title={slug ? 'Edit post' : 'Write a post'} back={{ label: 'All posts', href: '/admin/blogs' }} />
      <Query of={categories}>
        {(loaded) =>
          slug ? (
            <Query of={blog}>{(data) => <BlogForm key={data.slug} blog={data} categories={loaded} />}</Query>
          ) : (
            <BlogForm categories={loaded} />
          )
        }
      </Query>
    </>
  );
}
