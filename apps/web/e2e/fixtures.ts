import { expect, test as base, type Page } from '@playwright/test';
import axe from 'axe-core';
import { WEB_ORIGIN } from './environment';

/**
 * `test` of the offline suite: any request that leaves the web server and is
 * not simulated by the test itself (`page.route` wins over this context route)
 * is aborted and fails the test.
 */
export const test = base.extend<{ noExternalRequests: void }>({
  noExternalRequests: [
    async ({ context }, use) => {
      const unexpected: string[] = [];
      await context.route('**/*', (route) => {
        const url = route.request().url();
        if (new URL(url).origin === WEB_ORIGIN) return route.continue();
        unexpected.push(url);
        return route.abort();
      });

      await use();

      expect(unexpected, 'external requests').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** axe in the real browser, with every default rule, colour contrast included. */
export async function expectNoAxeViolations(page: Page) {
  await page.addScriptTag({ content: axe.source });
  const results = await page.evaluate(async () => {
    const scope = window as unknown as { axe: typeof import('axe-core') };
    const { violations, passes } = await scope.axe.run();
    return {
      violations: violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => node.target.join(' ')),
      })),
      passed: passes.map(({ id }) => id),
    };
  });

  expect(results.violations).toEqual([]);
  // Proof that contrast was really evaluated, not skipped.
  expect(results.passed).toContain('color-contrast');
}
