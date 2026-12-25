'use client';

import { ButtonLink } from '@/components/ui/Button';
import { DetailList } from '@/components/ui/DetailList';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { formatDate } from '@/lib/format';
import { useGetUserQuery, useSetUserStatusMutation } from '../usersApi';
import { nameOfPerson } from './personColumns';

export function CustomerScreen({ slug }: { slug: string }) {
  const [setStatus] = useSetUserStatusMutation();
  return (
    <Query of={useGetUserQuery(slug)}>
      {(user) => (
        <>
          <PageTitle title={nameOfPerson(user)}>
            <ButtonLink variant="outline" href="/admin/customers">
              All customers
            </ButtonLink>
          </PageTitle>
          <div className="card max-w-2xl p-6">
            <DetailList
              details={{
                Email: `${user.email}${user.emailVerified ? '' : ' (not confirmed)'}`,
                Phone: user.phone,
                Address: [user.address?.address, user.address?.city, user.address?.state, user.address?.country]
                  .filter(Boolean)
                  .join(', '),
                'Customer since': formatDate(user.createdAt),
                Status: (
                  <StatusToggle
                    name={nameOfPerson(user)}
                    status={user.status}
                    onChange={(status) => setStatus({ slug, status }).unwrap()}
                  />
                ),
              }}
            />
          </div>
        </>
      )}
    </Query>
  );
}
