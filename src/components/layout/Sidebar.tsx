'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaTachometerAlt } from 'react-icons/fa';
import { usePanel } from '@/features/auth/PanelContext';
import { NAVIGATION } from './navigation';

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { role, base } = usePanel();
  const pathname = usePathname();
  const isHere = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav aria-label="Panel" className="pb-10">
      <Link href={base} onClick={onNavigate} className="flex justify-center">
        <Image src="/easeShoppingLogo.png" alt="Dashboard" width={110} height={110} />
      </Link>
      <Link
        href={base}
        onClick={onNavigate}
        aria-current={pathname === base ? 'page' : undefined}
        className="flex items-center gap-3 px-5 py-3 font-bold hover:text-brand aria-[current]:text-brand"
      >
        <FaTachometerAlt aria-hidden /> Dashboard
      </Link>
      {NAVIGATION[role].map(({ label, Icon, links }) => {
        const [only] = links;
        if (links.length === 1 && only) {
          return (
            <Link
              key={label}
              href={only.href}
              onClick={onNavigate}
              aria-current={isHere(only.href) ? 'page' : undefined}
              className="flex items-center gap-3 px-5 py-3 font-bold hover:text-brand aria-[current]:text-brand"
            >
              <Icon aria-hidden /> {only.label}
            </Link>
          );
        }
        return (
          <details key={label} open={links.some(({ href }) => isHere(href)) || undefined} className="group">
            <summary className="flex list-none items-center gap-3 px-5 py-3 font-bold hover:text-brand">
              <Icon aria-hidden /> {label}
              <span aria-hidden className="ml-auto transition-transform group-open:rotate-90">
                ›
              </span>
            </summary>
            <ul className="pb-2">
              {links.map(({ label: text, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={isHere(href) ? 'page' : undefined}
                    className="block py-2 pr-4 pl-12 text-muted hover:text-brand aria-[current]:font-bold aria-[current]:text-brand"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </nav>
  );
}
