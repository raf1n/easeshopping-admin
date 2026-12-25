import type { Column } from '@/components/ui/DataTable';
import { Thumbnail } from '@/components/ui/Thumbnail';
import { formatDate } from '@/lib/format';
import type { User } from '@/types/api';

export type Person = Pick<User, 'id' | 'slug' | 'avatar' | 'fullName' | 'email' | 'phone' | 'status' | 'createdAt'>;

export const personColumns: Column<Person>[] = [
  { title: 'Picture', cell: ({ avatar }) => <Thumbnail src={avatar} /> },
  { title: 'Name', sortKey: 'fullName', cell: ({ fullName }) => fullName },
  { title: 'Email', sortKey: 'email', cell: ({ email }) => <span className="break-all">{email}</span> },
  { title: 'Since', sortKey: 'createdAt', cell: ({ createdAt }) => formatDate(createdAt) },
];

export const nameOfPerson = ({ fullName, email }: Pick<Person, 'fullName' | 'email'>) => fullName || email;
export const PERSON_FILTER = { label: 'Status', options: { active: 'Active', inactive: 'Blocked' } };
