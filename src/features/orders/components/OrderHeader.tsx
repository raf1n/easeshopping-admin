import { FaPrint } from 'react-icons/fa';
import { Button, ButtonLink } from '@/components/ui/Button';
import { PageTitle } from '@/components/ui/PageTitle';

export function OrderHeader({ backTo }: { backTo: string }) {
  return (
    <PageTitle title="Order">
      <Button variant="outline" onClick={() => window.print()}>
        <FaPrint aria-hidden /> Print
      </Button>
      <ButtonLink variant="outline" href={backTo}>
        All orders
      </ButtonLink>
    </PageTitle>
  );
}
