'use client';

import { Failed } from '@/components/ui/Status';

export default function ErrorPage({ error, retry }: { error: Error; retry: () => void }) {
  return <Failed error={error} onRetry={retry} />;
}
