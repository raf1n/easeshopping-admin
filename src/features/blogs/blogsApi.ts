import { baseApi } from '@/store/baseApi';
import type { Blog, BlogComment, BlogInput, Change, Page, PageQuery, Status } from '@/types/api';

type StatusChange = { slug: string; status: Status };

const blogsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getBlogs: build.query<Page<Blog>, PageQuery & { categorySlug?: string }>({
      query: (params) => ({ url: '/blogs/for-admin', params }),
      providesTags: ['Blog'],
    }),
    getBlog: build.query<Blog, string>({
      query: (slug) => `/blogs/${slug}`,
      providesTags: ['Blog'],
    }),
    createBlog: build.mutation<Blog, BlogInput>({
      query: (body) => ({ url: '/blogs', method: 'POST', body }),
      invalidatesTags: ['Blog'],
    }),
    updateBlog: build.mutation<Blog, Change<BlogInput>>({
      query: ({ slug, body }) => ({ url: `/blogs/${slug}`, method: 'PATCH', body }),
      invalidatesTags: ['Blog'],
    }),
    deleteBlog: build.mutation<Blog, string>({
      query: (slug) => ({ url: `/blogs/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Blog'],
    }),
    getBlogComments: build.query<Page<BlogComment>, PageQuery>({
      query: (params) => ({ url: '/blog-comments', params }),
      providesTags: ['BlogComment'],
    }),
    setBlogCommentStatus: build.mutation<BlogComment, StatusChange>({
      query: ({ slug, status }) => ({ url: `/blog-comments/edit-status/${slug}`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['BlogComment'],
    }),
    deleteBlogComment: build.mutation<BlogComment, string>({
      query: (slug) => ({ url: `/blog-comments/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['BlogComment'],
    }),
  }),
});

export const {
  useGetBlogsQuery,
  useGetBlogQuery,
  useCreateBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation,
  useGetBlogCommentsQuery,
  useSetBlogCommentStatusMutation,
  useDeleteBlogCommentMutation,
} = blogsApi;
