import { clientConfigSchema, type ClientConfig } from './schema';
import type { z } from 'zod';

export type { ClientConfig } from './schema';

/** Thrown when the public configuration of the web app fails validation. */
export class ClientConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ClientConfigError';
  }
}

/**
 * Validates the public (client-safe) configuration. Pure: it only looks at
 * `input` and never reads the process environment, so it runs unchanged on
 * the server and in the browser. Feeding its own result back is valid.
 */
export function loadClientConfig(input: unknown): ClientConfig {
  const parsed = clientConfigSchema.safeParse(input);

  if (!parsed.success) {
    throw new ClientConfigError(formatZodError(parsed.error));
  }

  return parsed.data;
}

function formatZodError(error: z.ZodError): string {
  const issues = error.issues
    .map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('; ');
  return `Invalid client configuration: ${issues}`;
}
