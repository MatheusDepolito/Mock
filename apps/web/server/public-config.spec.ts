import { ClientConfigError } from '@mockp/config/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getPublicConfig } from './public-config';

const { connection } = vi.hoisted(() => ({ connection: vi.fn() }));
vi.mock('next/server', () => ({ connection }));

describe('getPublicConfig', () => {
  beforeEach(() => {
    connection.mockReset();
    connection.mockResolvedValue(undefined);
    vi.stubEnv('WEB_API_BASE_URL', undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('reads the variable only after connection() resolves', async () => {
    connection.mockImplementation(async () => {
      vi.stubEnv('WEB_API_BASE_URL', 'https://api.example.com/');
    });

    await expect(getPublicConfig()).resolves.toEqual({
      apiBaseUrl: 'https://api.example.com',
    });
    expect(connection).toHaveBeenCalledTimes(1);
  });

  it('returns only the public object', async () => {
    vi.stubEnv('WEB_API_BASE_URL', 'http://localhost:3333');
    vi.stubEnv('DATABASE_URL', 'postgresql://user:secret@localhost:5432/db');

    await expect(getPublicConfig()).resolves.toStrictEqual({
      apiBaseUrl: 'http://localhost:3333',
    });
  });

  it('has no default: a missing variable fails', async () => {
    await expect(getPublicConfig()).rejects.toThrow(ClientConfigError);
  });

  it('rejects an invalid variable', async () => {
    vi.stubEnv('WEB_API_BASE_URL', 'ftp://example.com');

    await expect(getPublicConfig()).rejects.toThrow(ClientConfigError);
  });
});
