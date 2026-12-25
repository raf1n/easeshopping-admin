import type { Column } from '@/components/ui/DataTable';
import { Avatar } from '@/components/ui/Avatar';
import { formatDate } from '@/lib/format';
import type { User } from '@/types/api';

export type Person = Pick<User, 'id' | 'slug' | 'avatar' | 'fullName' | 'email' | 'phone' | 'status' | 'createdAt'>;

export const personColumns: Column<Person>[] = [
  {
    title: 'Name',
    sortKey: 'fullName',
    cell: (person) => (
      <span className="flex min-w-44 items-center gap-3 font-medium">
        <Avatar src={person.avatar} name={nameOfPerson(person)} />
        {person.fullName}
      </span>
    ),
  },
  { title: 'Email', sortKey: 'email', cell: ({ email }) => <span className="break-all">{email}</span> },
  { title: 'Since', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
];

export const nameOfPerson = ({ fullName, email }: Pick<Person, 'fullName' | 'email'>) => fullName || email;
export const PERSON_FILTER = { label: 'Status', options: { active: 'Active', inactive: 'Blocked' } };
