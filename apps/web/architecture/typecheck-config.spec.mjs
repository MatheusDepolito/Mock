import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const WEB_ROOT = resolve(import.meta.dirname, '..');
const readJson = (name) =>
  JSON.parse(readFileSync(join(WEB_ROOT, name), 'utf8'));

/**
 * `next dev` leaves route types in `.next/dev` and points `next-env.d.ts` to
 * them. Once stale, they fail `tsc`, and Nx does not see them in its cache.
 */
describe('web typecheck ignores the output of next dev', () => {
  it('regenerates the route types, and next-env.d.ts, before tsc', () => {
    const { command } = readJson('package.json').nx.targets.typecheck.options;

    expect(command).toBe('next typegen && tsc -b tsconfig.json');
  });

  // Next keeps `.next/dev/types` in `include`; `exclude` wins over it.
  it('excludes the dev output from the TypeScript program', () => {
    expect(readJson('tsconfig.json').exclude).toContain('.next/dev');
  });
});
