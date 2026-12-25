import Link from 'next/link';

interface StatCardProps {
  label: string;
  value: string | number;
  detail?: string;
  /** The page behind the number. */
  href?: string;
}

export function StatCard({ label, value, detail, href }: StatCardProps) {
  const content = (
    <>
      <span className="block text-muted">{label}</span>
      <strong className="block pt-1 text-2xl">{value}</strong>
      {detail && <span className="block pt-1 text-xs text-muted">{detail}</span>}
    </>
  );
  if (!href) return <div className="card p-5">{content}</div>;
  return (
    <Link href={href} className="card block p-5 transition-shadow hover:shadow-md">
      {content}
    </Link>
  );
}
