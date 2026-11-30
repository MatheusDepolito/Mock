import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import ts from 'typescript';

/**
 * Permanent guard over the published declarations (ADR 009, D18): every
 * relative import of a `.d.ts` in `dist` must resolve to a file that exists.
 * `tsc` does not copy hand-off `.d.ts` inputs such as
 * `src/generated/schema.d.ts`, and a consumer with `skipLibCheck` would see
 * the missing types silently become `any`. The `test` target depends on this
 * package's `build`, so the scan always reads a fresh `dist`.
 */
const DIST = resolve(import.meta.dirname, '../dist');

function listDeclarations(directory) {
  return readdirSync(directory, { recursive: true })
    .map((name) => join(directory, name))
    .filter((path) => path.endsWith('.d.ts'));
}

/** Relative specifiers of imports, re-exports, `import()` types and path references. */
function relativeSpecifiers(source) {
  const { importedFiles, referencedFiles } = ts.preProcessFile(
    source,
    true,
    true,
  );
  return [
    ...importedFiles
      .map(({ fileName }) => fileName)
      .filter((name) => /^\.\.?(\/|$)/.test(name)),
    ...referencedFiles.map(({ fileName }) => fileName),
  ];
}

function isFile(path) {
  return existsSync(path) && statSync(path).isFile();
}

function resolvesToDeclaration(file, specifier) {
  const target = resolve(dirname(file), specifier);
  const candidates = target.endsWith('.d.ts')
    ? [target]
    : [
        `${target.replace(/\.js$/, '')}.d.ts`,
        join(target, 'index.d.ts'),
        ...(target.endsWith('.json') ? [target] : []),
      ];
  return candidates.some(isFile);
}

describe('dist declarations', () => {
  it('resolves every relative import of every .d.ts to an existing file', () => {
    const imports = listDeclarations(DIST).flatMap((file) =>
      relativeSpecifiers(readFileSync(file, 'utf8')).map((specifier) => ({
        file,
        specifier,
      })),
    );
    const unresolved = imports
      .filter(({ file, specifier }) => !resolvesToDeclaration(file, specifier))
      .map(
        ({ file, specifier }) =>
          `${relative(DIST, file).replaceAll('\\', '/')} -> ${specifier}`,
      );

    // Never pass vacuously: the public entrypoint re-exports relative modules.
    expect(imports.length).toBeGreaterThan(0);
    expect(isFile(join(DIST, 'src', 'index.d.ts'))).toBe(true);
    expect(unresolved).toEqual([]);
  });
});
