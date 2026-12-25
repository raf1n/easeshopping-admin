import { redirect } from 'next/navigation';

/** The login page sends people who are logged in to their own panel. */
export default function StartPage() {
  redirect('/login');
}
