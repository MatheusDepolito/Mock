import {
  createApiClient,
  type ApiClient,
  type ApiClientOptions,
} from '@mockp/api-client';
import type { ClientConfig } from '@mockp/config/client';

export type FetchImplementation = NonNullable<ApiClientOptions['fetch']>;

/** API client of the health feature. `fetch` is injected by the tests only. */
export function createHealthClient(
  config: ClientConfig,
  fetch?: FetchImplementation,
): ApiClient {
  return createApiClient({
    baseUrl: config.apiBaseUrl,
    ...(fetch ? { fetch } : {}),
  });
}
