import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { ClientConfigError, loadClientConfig } from './index';

function errorOf(input: unknown): Error {
  try {
    loadClientConfig(input);
  } catch (error) {
    return error as Error;
  }
  throw new Error('expected loadClientConfig to throw');
}

describe('loadClientConfig', () => {
  it.each([
    ['http://localhost:3333', 'http://localhost:3333'],
    ['https://api.example.com', 'https://api.example.com'],
    ['http://localhost:3333/', 'http://localhost:3333'],
    ['https://example.com/backend/', 'https://example.com/backend'],
    ['https://example.com/backend//', 'https://example.com/backend'],
    ['  http://localhost:3333  ', 'http://localhost:3333'],
  ])('accepts %j as %j', (value, expected) => {
    expect(loadClientConfig({ apiBaseUrl: value })).toEqual({
      apiBaseUrl: expected,
    });
  });

  it('returns only the public shape, dropping every other key', () => {
    const config = loadClientConfig({
      apiBaseUrl: 'http://localhost:3333',
      DATABASE_URL: 'postgresql://user:secret@localhost:5432/db',
    });

    expect(Object.keys(config)).toEqual(['apiBaseUrl']);
  });

  it('accepts its own result', () => {
    const config = loadClientConfig({ apiBaseUrl: 'http://localhost:3333/' });

    expect(loadClientConfig(config)).toEqual(config);
  });

  it.each([
    [undefined],
    [null],
    ['http://localhost:3333'],
    [{}],
    [{ apiBaseUrl: undefined }],
    [{ apiBaseUrl: '' }],
    [{ apiBaseUrl: '   ' }],
    [{ apiBaseUrl: 3333 }],
  ])('rejects a missing or non-string value: %j', (input) => {
    expect(() => loadClientConfig(input)).toThrow(ClientConfigError);
  });

  it.each([
    ['localhost', /valid absolute URL/],
    ['/api', /valid absolute URL/],
    ['localhost:3333', /http:\/\/ or https:\/\//],
    ['ftp://example.com', /http:\/\/ or https:\/\//],
    ['file:///etc/hosts', /http:\/\/ or https:\/\//],
    ['javascript:alert(1)', /http:\/\/ or https:\/\//],
    ['http://user@example.com', /credentials/],
    ['http://:secret@example.com', /credentials/],
    ['https://user:secret@example.com', /credentials/],
    ['http://example.com?token=abc', /query string/],
    ['http://example.com/?', /query string/],
    ['http://example.com#section', /hash fragment/],
    ['http://example.com/#', /hash fragment/],
  ])('rejects %j', (value, message) => {
    const error = errorOf({ apiBaseUrl: value });

    expect(error).toBeInstanceOf(ClientConfigError);
    expect(error.name).toBe('ClientConfigError');
    expect(error.message).toMatch(message);
  });

  it('never echoes the rejected value in the error message', () => {
    const error = errorOf({
      apiBaseUrl: 'ftp://admin:s3cr3t@example.com/?token=abc123#frag',
    });

    expect(error.message).not.toMatch(/admin|s3cr3t|abc123|frag\b|example/);
  });
});

describe('the client entrypoint is client-safe', () => {
  const sources = readdirSync(__dirname)
    .filter((name) => name.endsWith('.ts') && !name.endsWith('.spec.ts'))
    .map((name) => ({
      name,
      source: readFileSync(join(__dirname, name), 'utf8'),
    }));

  it('scans exactly the entrypoint modules', () => {
    expect(sources.map(({ name }) => name).sort()).toEqual([
      'index.ts',
      'schema.ts',
    ]);
  });

  it('imports only zod and local client files', () => {
    const imports = sources.flatMap(({ source }) =>
      ts
        .preProcessFile(source, true, true)
        .importedFiles.map(({ fileName }) => fileName),
    );

    expect(imports.length).toBeGreaterThan(0);
    expect(
      imports.filter((name) => name !== 'zod' && !/^\.\/[\w-]+$/.test(name)),
    ).toEqual([]);
  });

  it('never refers to the process environment', () => {
    for (const { name, source } of sources) {
      expect(/\bprocess\s*[.[]/.test(source), name).toBe(false);
    }
  });
});
