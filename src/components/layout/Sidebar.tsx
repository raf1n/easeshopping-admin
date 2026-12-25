'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { LuChevronRight, LuExternalLink, LuLayoutDashboard, LuLogOut } from 'react-icons/lu';
import { Avatar } from '@/components/ui/Avatar';
import { usePanel } from '@/features/auth/PanelContext';
import { useLogOut } from '@/features/auth/useLogOut';
import { SHOP_URL } from '@/lib/config';
import { Logo } from './Logo';
import { NAVIGATION, type NavGroup } from './navigation';

const ROW = 'flex min-h-9 w-full items-center gap-3 rounded-lg px-3 transition-colors';
const LINK = `${ROW} hover:bg-line/60 aria-[current]:bg-white aria-[current]:font-semibold aria-[current]:shadow-card`;

interface SidebarProps {
  /** Called when a link is chosen, so that a menu over the page can close. */
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const { role, base } = usePanel();
  const pathname = usePathname();
  const isHere = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const link = (href: string, isCurrent: boolean, content: ReactNode, indent = '') => (
    <Link href={href} onClick={onNavigate} aria-current={isCurrent ? 'page' : undefined} className={`${LINK} ${indent}`}>
      {content}
    </Link>
  );

  const group = ({ label, Icon, links }: NavGroup) => {
    const [only] = links;
    if (links.length === 1 && only) {
      return link(
        only.href,
        isHere(only.href),
        <>
          <Icon aria-hidden size={18} /> {only.label}
        </>,
      );
    }
    return (
      <details open={links.some(({ href }) => isHere(href)) || undefined} className="group">
        <summary className={`${ROW} list-none hover:bg-line/60 [&::-webkit-details-marker]:hidden`}>
          <Icon aria-hidden size={18} /> {label}
          <LuChevronRight aria-hidden className="ml-auto text-muted transition-transform group-open:rotate-90" />
        </summary>
        <ul className="space-y-0.5 pt-0.5 pb-2">
          {links.map((item) => (
            <li key={item.href}>{link(item.href, isHere(item.href), item.label, 'pl-[42px]')}</li>
          ))}
        </ul>
      </details>
    );
  };

  return (
    <div className="flex h-full flex-col">
      <Link href={base} onClick={onNavigate} aria-label="Dashboard" className="flex px-6 pt-6 pb-5">
        <Logo />
      </Link>
      <nav aria-label="Panel" className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        <ul className="space-y-0.5">
          <li>
            {link(
              base,
              pathname === base,
              <>
                <LuLayoutDashboard aria-hidden size={18} /> Dashboard
              </>,
            )}
          </li>
          {NAVIGATION[role].map((item) => (
            <li key={item.label}>{group(item)}</li>
          ))}
        </ul>
      </nav>
      <Account onNavigate={onNavigate} />
    </div>
  );
}

function Account({ onNavigate }: SidebarProps) {
  const { user, base, isAdmin } = usePanel();
  const logOut = useLogOut();
  const name = user.fullName || user.email;
  return (
    <div className="space-y-0.5 border-t border-line p-3">
      <a href={SHOP_URL} target="_blank" rel="noopener" className={`${ROW} hover:bg-line/60`}>
        <LuExternalLink aria-hidden size={18} /> Visit the shop
      </a>
      <button type="button" onClick={logOut} className={`${ROW} hover:bg-line/60`}>
        <LuLogOut aria-hidden size={18} /> Log out
      </button>
      <Link href={`${base}/profile`} onClick={onNavigate} className={`${ROW} py-2 hover:bg-line/60`}>
        <Avatar src={user.avatar} name={name} className="size-9 rounded-full" />
        <span className="min-w-0 leading-tight">
          <span className="block truncate font-semibold">{name}</span>
          <span className="text-sm text-muted">{isAdmin ? 'Admin' : 'Seller'}, your profile</span>
        </span>
      </Link>
    </div>
  );
}
