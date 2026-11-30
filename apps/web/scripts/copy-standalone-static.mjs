/**
 * `next build` leaves the static assets outside the standalone output: copy
 * them next to `server.js` so that the standalone server can serve them.
 */
import { cpSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const WEB_ROOT = resolve(import.meta.dirname, '..');
const source = join(WEB_ROOT, '.next', 'static');
const target = join(
  WEB_ROOT,
  '.next',
  'standalone',
  'apps',
  'web',
  '.next',
  'static',
);

// Remove first: assets of a previous build must not survive.
rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true });
