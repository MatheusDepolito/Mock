import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.resolve(import.meta.dirname, '../..'),
  // `libs/ui` is consumed as TS/TSX source (ADR 010, D6).
  transpilePackages: ['@mockp/ui'],
};

export default nextConfig;
