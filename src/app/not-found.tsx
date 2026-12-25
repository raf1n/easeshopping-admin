import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="flex flex-col items-center gap-5 py-24 text-center">
      <h1 className="text-2xl font-bold">This page does not exist</h1>
      <ButtonLink href="/">Go to your dashboard</ButtonLink>
    </main>
  );
}
