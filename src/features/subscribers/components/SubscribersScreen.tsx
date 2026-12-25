'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaEnvelope } from 'react-icons/fa';
import { Button } from '@/components/ui/Button';
import type { Column } from '@/components/ui/DataTable';
import { TextArea, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ListPage } from '@/components/ui/ListPage';
import { useListState } from '@/hooks/useListState';
import { formatDate } from '@/lib/format';
import type { Subscriber } from '@/types/api';
import { useDeleteSubscriberMutation, useGetSubscribersQuery, useSendNewsletterMutation } from '../subscribersApi';

const columns: Column<Subscriber>[] = [
  { title: 'Email', sortKey: 'email', cell: ({ email }) => email },
  { title: 'Since', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
];

export function SubscribersScreen() {
  const list = useListState();
  const [remove] = useDeleteSubscriberMutation();
  const [isWriting, setIsWriting] = useState(false);
  return (
    <>
      <ListPage
        title="Subscribers"
        list={list}
        result={useGetSubscribersQuery(list.pageQuery)}
        columns={columns}
        nameOf={({ email }) => email}
        searchLabel="email"
        actions={
          <Button onClick={() => setIsWriting(true)}>
            <FaEnvelope aria-hidden /> Write to all
          </Button>
        }
        onDelete={({ slug }) => remove(slug).unwrap()}
      />
      {isWriting && <NewsletterForm onClose={() => setIsWriting(false)} />}
    </>
  );
}

function NewsletterForm({ onClose }: { onClose: () => void }) {
  const [send] = useSendNewsletterMutation();

  const save = async ({ subject = '', message = '' }: Record<string, string>) => {
    const { sent, failed } = await send({ subject, message }).unwrap();
    if (failed) toast.error(`${failed} of ${sent + failed} emails could not be sent`);
  };

  return (
    <FormModal
      title="Write to all subscribers"
      saveLabel="Send to everyone"
      savedMessage="The newsletter went out"
      save={save}
      onClose={onClose}
    >
      <TextField label="Subject" name="subject" maxLength={200} required />
      <TextArea label="Message" name="message" rows={8} hint="Plain text. A link to unsubscribe is added." required />
    </FormModal>
  );
}
