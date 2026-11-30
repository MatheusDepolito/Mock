import type { components, ProblemDetails } from '@mockp/api-client';
import type { ClientConfig } from '@mockp/config/client';
import { queryOptions } from '@tanstack/react-query';
import { createHealthClient, type FetchImplementation } from './api-client';

export type Readiness =
  | {
      state: 'ready';
      checks: components['schemas']['HealthReadyChecksDto'];
    }
  | { state: 'unavailable'; detail: ProblemDetails['detail'] };

/** The error body comes from the network: check it before reading it. */
function hasDetail(body: unknown): body is Pick<ProblemDetails, 'detail'> {
  return (
    typeof body === 'object' &&
    body !== null &&
    'detail' in body &&
    typeof body.detail === 'string'
  );
}

export function readinessQueryOptions(
  config: ClientConfig,
  fetch?: FetchImplementation,
) {
  return queryOptions({
    queryKey: ['health', 'ready', config.apiBaseUrl],
    queryFn: async ({ signal }): Promise<Readiness> => {
      const client = createHealthClient(config, fetch);
      const { data, error, response } = await client.GET(
        '/api/v1/health/ready',
        { signal },
      );

      if (response.status === 200 && data?.status === 'ok' && data.checks) {
        return { state: 'ready', checks: data.checks };
      }

      if (response.status === 503 && hasDetail(error)) {
        return { state: 'unavailable', detail: error.detail };
      }

      throw new Error(`Unexpected readiness response: ${response.status}`);
    },
    // The page reports the current state; a failure is shown, not retried.
    retry: false,
    // The API may be local: try even when the browser reports being offline.
    networkMode: 'always',
  });
}
