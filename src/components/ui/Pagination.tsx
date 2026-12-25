import { Button } from './Button';

interface PaginationProps {
  /** Counts from 0. */
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onChange }: PaginationProps) {
  const pages = Math.ceil(total / pageSize);
  if (pages < 2) return null;

  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-4 pt-4">
      <span className="text-muted">
        Page {page + 1} of {pages}, {total} in total
      </span>
      <span className="flex gap-2">
        <Button variant="outline" disabled={page === 0} onClick={() => onChange(page - 1)}>
          Previous
        </Button>
        <Button variant="outline" disabled={page + 1 >= pages} onClick={() => onChange(page + 1)}>
          Next
        </Button>
      </span>
    </nav>
  );
}
