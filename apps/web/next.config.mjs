import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.resolve(import.meta.dirname, '../..'),
  // `libs/ui` is consumed as TS/TSX source (ADR 010, D6).
  transpilePackages: ['@mockp/ui'],
  // The root AGENTS.md rules the repository: `next dev` must not write its own.
  agentRules: false,
};

export default nextConfig;
