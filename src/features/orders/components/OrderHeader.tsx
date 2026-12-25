import { LuPrinter } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { PageTitle } from '@/components/ui/PageTitle';

export function OrderHeader({ backTo }: { backTo: string }) {
  return (
    <PageTitle title="Order" back={{ label: 'All orders', href: backTo }}>
      <Button variant="outline" onClick={() => window.print()}>
        <LuPrinter aria-hidden /> Print
      </Button>
    </PageTitle>
  );
}
