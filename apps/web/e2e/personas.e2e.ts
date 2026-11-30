import { expect, expectNoAxeViolations, test } from './fixtures';

const AREAS = [
  ['/customer', 'Área do cliente'],
  ['/agent', 'Área do corretor'],
  ['/manager', 'Área de gestão'],
  ['/admin', 'Área de administração'],
] as const;

for (const [path, title] of AREAS) {
  test.describe(path, () => {
    test('has its title, one main and the current item', async ({ page }) => {
      await page.goto(path, { waitUntil: 'networkidle' });

      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page.locator('main')).toHaveCount(1);
      const current = page
        .getByRole('navigation')
        .getByRole('link', { name: 'Início' });
      await expect(current).toHaveAttribute('href', path);
      await expect(current).toHaveAttribute('aria-current', 'page');
      await expectNoAxeViolations(page);
    });

    test.describe('on a mobile viewport', () => {
      test.use({
        viewport: { width: 375, height: 812 },
        hasTouch: true,
        isMobile: true,
      });

      test('opens the drawer and closes it on the link', async ({ page }) => {
        // `networkidle`: the menu button only works after hydration.
        await page.goto(path, { waitUntil: 'networkidle' });
        const drawer = page.getByRole('dialog', { name: 'Menu' });
        await expect(drawer).toHaveCount(0);

        await page.getByRole('button', { name: 'Menu' }).tap();
        await expect(drawer.getByRole('navigation')).toBeVisible();
        await expectNoAxeViolations(page);

        await drawer.getByRole('link', { name: 'Início' }).tap();
        await expect(drawer).toHaveCount(0);
        await expect(page).toHaveURL(path);
      });
    });
  });
}
