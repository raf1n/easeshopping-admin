import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="flex flex-col items-center gap-5 px-4 py-24 text-center">
      <h1 className="display text-3xl">This page does not exist</h1>
      <ButtonLink href="/">Go to your dashboard</ButtonLink>
    </main>
  );
}
