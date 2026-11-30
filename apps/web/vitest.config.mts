import { defineConfig } from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/web',
  test: {
    name: 'web',
    watch: false,
    environment: 'node',
    // `.mjs`: the architecture guard in `architecture/`.
    include: ['**/*.{test,spec}.{ts,tsx,mjs}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../coverage/apps/web',
      provider: 'v8' as const,
    },
  },
}));
