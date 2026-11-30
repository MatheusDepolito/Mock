import { z } from 'zod';

/**
 * Public configuration of the web app. Everything here may reach the
 * browser: never add a secret, a credential or a server-only value.
 */
export interface ClientConfig {
  /** Absolute `http`/`https` base URL of the API, without trailing slash. */
  apiBaseUrl: string;
}

/**
 * Structural validation via the platform `URL`, available in browsers and
 * servers alike. Error messages never include the raw value: a rejected URL
 * may carry credentials or tokens.
 */
function validateApiBaseUrl(value: string, ctx: z.RefinementCtx): void {
  let url: URL;

  try {
    url = new URL(value);
  } catch {
    ctx.addIssue({
      code: 'custom',
      message: 'apiBaseUrl must be a syntactically valid absolute URL.',
    });
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    ctx.addIssue({
      code: 'custom',
      message: 'apiBaseUrl must use the http:// or https:// protocol.',
    });
  }

  if (url.username !== '' || url.password !== '') {
    ctx.addIssue({
      code: 'custom',
      message: 'apiBaseUrl must not include credentials.',
    });
  }

  // `search` and `hash` are empty for a bare "?" or "#", so check `href`.
  if (url.href.includes('?')) {
    ctx.addIssue({
      code: 'custom',
      message: 'apiBaseUrl must not include a query string.',
    });
  }

  if (url.href.includes('#')) {
    ctx.addIssue({
      code: 'custom',
      message: 'apiBaseUrl must not include a hash fragment.',
    });
  }
}

/** Unknown keys are stripped: only the public shape ever leaves the loader. */
export const clientConfigSchema = z.object({
  apiBaseUrl: z
    .string()
    .trim()
    .min(1)
    .superRefine(validateApiBaseUrl)
    .transform((value) => new URL(value).href.replace(/\/+$/, '')),
});
