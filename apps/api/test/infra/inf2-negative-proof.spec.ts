import { describe, expect, it } from 'vitest';

// Disposable proof for INF.2: never merge this file.
describe('INF.2 negative proof', () => {
  it('fails on purpose so that validate-infra blocks the pull request', () => {
    expect('INF.2 intentional failure').toBe('never');
  });
});
