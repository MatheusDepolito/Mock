import { expect, test } from '@playwright/test';

test('the landing shows the real API as ready', async ({ page }) => {
  const readiness = page.waitForResponse(
    'http://localhost:3333/api/v1/health/ready',
  );
  await page.goto('/');

  expect((await readiness).status()).toBe(200);
  await expect(page.getByText('API pronta')).toBeVisible();
  await expect(page.getByRole('listitem')).toHaveText([
    'Aplicação: up',
    'Banco de dados: up',
    'Redis: up',
  ]);
});
