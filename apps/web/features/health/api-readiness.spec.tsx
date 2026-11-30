// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { QueryProvider } from '../../providers/query-provider';
import type { FetchImplementation } from './api-client';
import { ApiReadiness } from './api-readiness';

const CONFIG = { apiBaseUrl: 'http://api.example.test/base' };
const TITLES = /API pronta|API indisponível|Não foi possível consultar a API/;

function json(status: number, body: unknown, type = 'application/json') {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': type },
  });
}

function problem(status: number, detail: string) {
  return json(
    status,
    {
      type: 'about:blank',
      title: 'Service Unavailable',
      status,
      detail,
      instance: '/api/v1/health/ready',
      code: 'SERVICE_UNAVAILABLE',
      requestId: '4d0f2d7a-3b9a-4c8e-9a52-6b1f7f1c2a10',
    },
    'application/problem+json',
  );
}

function renderWith(respond: () => Promise<Response>) {
  const fetch = vi.fn<FetchImplementation>(respond);
  render(
    <QueryProvider>
      <ApiReadiness config={CONFIG} fetch={fetch} />
    </QueryProvider>,
  );
  return fetch;
}

describe('ApiReadiness', () => {
  afterEach(cleanup);

  it('shows the loading state while the request is pending', () => {
    renderWith(() => new Promise<Response>(() => undefined));

    expect(screen.getByRole('status').textContent).toBe('Verificando a API…');
    expect(screen.queryByText(TITLES)).toBeNull();
  });

  it('shows the ready state, asking the configured API once', async () => {
    const fetch = renderWith(async () =>
      json(200, {
        status: 'ok',
        checks: { application: 'up', database: 'up', redis: 'up' },
      }),
    );

    await screen.findByText('API pronta');
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(['Aplicação: up', 'Banco de dados: up', 'Redis: up']);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0]?.[0].url).toBe(
      'http://api.example.test/base/api/v1/health/ready',
    );
  });

  it('shows a fixed text for a 503 Problem Details, never its detail', async () => {
    renderWith(async () => problem(503, 'Redis is not ready.'));

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toBe(
      'API indisponívelUm ou mais serviços da API não estão prontos. Recarregue a página para tentar novamente.',
    );
    expect(document.body.textContent).not.toContain('Redis is not ready.');
  });

  it.each<[string, () => Promise<Response>]>([
    ['a network failure', () => Promise.reject(new TypeError('fetch failed'))],
    ['another status', async () => problem(500, 'Internal detail.')],
    ['a 503 without detail', async () => json(503, { message: 'no' })],
    [
      'a 503 that is not JSON',
      async () => new Response('<p>', { status: 503 }),
    ],
    ['a 200 with another body', async () => json(200, { status: 'ok' })],
    [
      'a 200 that is not JSON',
      async () => new Response('<p>', { status: 200 }),
    ],
  ])('shows the failure state for %s, without retrying', async (_, respond) => {
    const fetch = renderWith(respond);

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toMatch(
      /^Não foi possível consultar a APIFalha de rede ou resposta inesperada\./,
    );
    expect(alert.textContent).not.toContain('Internal detail.');
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
