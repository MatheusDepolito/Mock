import { loadClientConfig, type ClientConfig } from '@mockp/config/client';
import { connection } from 'next/server';

/**
 * The only module of the web app that reads the process environment (ADR 011,
 * D3). Server-side only. `connection()` defers the caller to request time, so
 * the build needs no variable and one standalone image serves any API URL.
 * Only the validated public object leaves this module. There is no default.
 */
export async function getPublicConfig(): Promise<ClientConfig> {
  await connection();

  return loadClientConfig({ apiBaseUrl: process.env.WEB_API_BASE_URL });
}
