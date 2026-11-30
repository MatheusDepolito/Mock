import baseConfig from '../../eslint.config.mjs';
import {
  processEnvSyntax,
  PROCESS_ENV_ALLOWED_FILES,
  publicPrefixSyntax,
  restrictedImportsOptions,
} from './architecture/rules.mjs';

export default [
  { ignores: ['.next/**'] },
  ...baseConfig,
  // Boundaries of the web app (ADR 011, D3); see architecture/rules.mjs,
  // whose directory holds the violating samples of the permanent test.
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
    ignores: ['architecture/**'],
    rules: {
      'no-restricted-imports': ['error', restrictedImportsOptions],
      'no-restricted-syntax': [
        'error',
        ...publicPrefixSyntax,
        ...processEnvSyntax,
      ],
    },
  },
  {
    files: PROCESS_ENV_ALLOWED_FILES,
    rules: { 'no-restricted-syntax': ['error', ...publicPrefixSyntax] },
  },
];
