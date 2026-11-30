'use client';

import { AppHeader, AppShell, SideNav, type RenderLink } from '@mockp/ui';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { PERSONAS, type PersonaId } from './personas';

// `onClick` must reach the link: it is what closes the `AppShell` drawer.
const renderLink: RenderLink = ({ href, onClick, children, ...props }) => (
  <Link href={href} onClick={onClick} {...props}>
    {children}
  </Link>
);

export interface PersonaShellProps {
  persona: PersonaId;
  children: ReactNode;
}

/** Shell of a persona area. It owns the menu data and the route state. */
export function PersonaShell({ persona, children }: PersonaShellProps) {
  const pathname = usePathname();
  const { navigationLabel, homeHref } = PERSONAS[persona];
  const items = [
    {
      id: 'home',
      label: 'Início',
      href: homeHref,
      current: pathname === homeHref,
    },
  ];

  return (
    <AppShell
      skipLinkLabel="Pular para o conteúdo"
      menuLabel="Menu"
      closeLabel="Fechar menu"
      header={(menu) => (
        <AppHeader
          brand={<span className="font-medium">Mockp</span>}
          {...menu}
        />
      )}
      sidebar={
        <SideNav
          label={navigationLabel}
          items={items}
          renderLink={renderLink}
        />
      }
    >
      {children}
    </AppShell>
  );
}
