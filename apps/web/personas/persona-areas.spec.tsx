// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import axe from 'axe-core';
import type { ComponentType, ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AdminLayout from '../app/admin/layout';
import AdminPage from '../app/admin/page';
import AgentLayout from '../app/agent/layout';
import AgentPage from '../app/agent/page';
import CustomerLayout from '../app/customer/layout';
import CustomerPage from '../app/customer/page';
import ManagerLayout from '../app/manager/layout';
import ManagerPage from '../app/manager/page';

const { usePathname } = vi.hoisted(() => ({ usePathname: vi.fn() }));
vi.mock('next/navigation', () => ({ usePathname }));

type Area = [
  path: string,
  title: string,
  Layout: ComponentType<{ children: ReactNode }>,
  Page: ComponentType,
];

const AREAS: Area[] = [
  ['/customer', 'Área do cliente', CustomerLayout, CustomerPage],
  ['/agent', 'Área do corretor', AgentLayout, AgentPage],
  ['/manager', 'Área de gestão', ManagerLayout, ManagerPage],
  ['/admin', 'Área de administração', AdminLayout, AdminPage],
];

async function violations() {
  const { violations } = await axe.run(document.body);
  return violations.map(({ id, nodes }) => ({
    id,
    targets: nodes.map((node) => node.target.join(' ')),
  }));
}

describe.each(AREAS)('%s', (path, title, Layout, Page) => {
  beforeEach(() => {
    usePathname.mockReturnValue(path);
  });

  afterEach(cleanup);

  const renderArea = () =>
    render(
      <Layout>
        <Page />
      </Layout>,
    );

  it('has one of each landmark and the title inside main', () => {
    renderArea();

    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('navigation')).toHaveLength(1);
    expect(screen.getByRole('navigation').getAttribute('aria-label')).toBe(
      `Navegação da ${title.replace('Área', 'área')}`,
    );
    const main = within(screen.getByRole('main'));
    expect(main.getByRole('heading', { level: 1 }).textContent).toBe(title);
    expect(main.getByText('Ainda não há conteúdo nesta área.')).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Pular para o conteúdo' }),
    ).toBeTruthy();
  });

  it('links only to itself and marks the current page', () => {
    renderArea();

    const links = within(screen.getByRole('navigation')).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Início']);
    expect(links[0]?.getAttribute('href')).toBe(path);
    expect(links[0]?.getAttribute('aria-current')).toBe('page');
  });

  it('does not mark the item on another route of the area', () => {
    usePathname.mockReturnValue(`${path}/other`);
    renderArea();

    expect(
      screen.getByRole('link', { name: 'Início' }).hasAttribute('aria-current'),
    ).toBe(false);
  });

  it('opens the drawer and closes it when the link is followed', async () => {
    renderArea();
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const drawer = await screen.findByRole('dialog', { name: 'Menu' });
    expect(
      within(drawer).getByRole('button', { name: 'Fechar menu' }),
    ).toBeTruthy();

    fireEvent.click(within(drawer).getByRole('link', { name: 'Início' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('has no axe violation, with the drawer closed and open', async () => {
    renderArea();
    expect(await violations()).toEqual([]);

    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    await screen.findByRole('dialog');
    expect(await violations()).toEqual([]);
  }, 30000);
});
