import { baseApi } from '@/store/baseApi';
import type { Newsletter, NewsletterResult, Page, PageQuery, Subscriber } from '@/types/api';

const subscribersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSubscribers: build.query<Page<Subscriber>, PageQuery>({
      query: (params) => ({ url: '/subscriber', params }),
      providesTags: ['Subscriber'],
    }),
    deleteSubscriber: build.mutation<unknown, string>({
      query: (slug) => ({ url: `/subscriber/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Subscriber'],
    }),
    sendNewsletter: build.mutation<NewsletterResult, Newsletter>({
      query: (body) => ({ url: '/subscriber/send-email', method: 'POST', body }),
    }),
  }),
});

export const { useGetSubscribersQuery, useDeleteSubscriberMutation, useSendNewsletterMutation } = subscribersApi;
