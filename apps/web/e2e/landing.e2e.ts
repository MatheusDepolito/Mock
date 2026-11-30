import type { Page, Route } from '@playwright/test';
import { API_ORIGIN, WEB_ORIGIN } from './environment';
import { expect, expectNoAxeViolations, test } from './fixtures';

const READINESS_URL = `${API_ORIGIN}/api/v1/health/ready`;
const CORS = { 'Access-Control-Allow-Origin': WEB_ORIGIN };
const SECRET_DETAIL = 'Redis is not ready.';

/** Simulates the API and records every readiness request of the page. */
async function openLanding(
  page: Page,
  respond: (route: Route) => Promise<void>,
) {
  const requests: string[] = [];
  await page.route(READINESS_URL, (route) => {
    requests.push(route.request().method());
    return respond(route);
  });
  await page.goto('/');
  return requests;
}

/** Longer than the first retry delay of TanStack Query (1 s). */
async function expectSingleRequest(page: Page, requests: string[]) {
  await page.waitForTimeout(1500);
  expect(requests).toEqual(['GET']);
}

test('shows the ready state, with a single readiness request', async ({
  page,
}) => {
  const requests = await openLanding(page, (route) =>
    route.fulfill({
      status: 200,
      headers: CORS,
      json: {
        status: 'ok',
        checks: { application: 'up', database: 'up', redis: 'up' },
      },
    }),
  );

  await expect(page.getByText('API pronta')).toBeVisible();
  await expect(page.getByRole('listitem')).toHaveText([
    'Aplicação: up',
    'Banco de dados: up',
    'Redis: up',
  ]);
  await expectSingleRequest(page, requests);
  await expectNoAxeViolations(page);
});

test('shows a fixed text for a 503, never its detail', async ({ page }) => {
  const requests = await openLanding(page, (route) =>
    route.fulfill({
      status: 503,
      headers: CORS,
      contentType: 'application/problem+json',
      body: JSON.stringify({
        type: 'about:blank',
        title: 'Service Unavailable',
        status: 503,
        detail: SECRET_DETAIL,
        instance: '/api/v1/health/ready',
        code: 'SERVICE_UNAVAILABLE',
        requestId: '4d0f2d7a-3b9a-4c8e-9a52-6b1f7f1c2a10',
      }),
    }),
  );

  await expect(page.getByText('API indisponível')).toBeVisible();
  await expect(
    page.getByText('Um ou mais serviços da API não estão prontos.'),
  ).toBeVisible();
  await expect(page.locator('body')).not.toContainText(SECRET_DETAIL);
  await expectSingleRequest(page, requests);
  await expectNoAxeViolations(page);
});

test('shows the failure state when the network fails', async ({ page }) => {
  const requests = await openLanding(page, (route) =>
    route.abort('connectionrefused'),
  );

  await expect(
    page.getByText('Não foi possível consultar a API'),
  ).toBeVisible();
  await expectSingleRequest(page, requests);
  await expectNoAxeViolations(page);
});
