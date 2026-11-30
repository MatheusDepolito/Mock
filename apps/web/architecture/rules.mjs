/**
 * Boundaries of the web app (ADR 011, D3), shared by `eslint.config.mjs` and
 * by the permanent test next to this file:
 * - the web consumes `@mockp/config` only through `./client`;
 * - no build-time public environment prefix;
 * - the process environment is read by one server-side module only.
 */
import { posix } from 'node:path';
import ts from 'typescript';

/** Paths are relative to `apps/web`, with forward slashes. */
export const SERVER_CONFIG_MODULE = 'server/public-config.ts';
export const PROCESS_ENV_ALLOWED_FILES = [
  SERVER_CONFIG_MODULE,
  'next.config.mjs',
];

const FORBIDDEN_ENTRYPOINT = /^@mockp\/config\/(server|worker)(\/|$)/;
const CONFIG_PATH = /(^|\/)libs\/config(\/|$)/;
const PUBLIC_PREFIX = 'NEXT_PUBLIC_';
const PROCESS_MODULE = /^(node:)?process$/;

const ENTRYPOINT_MESSAGE =
  'apps/web consumes @mockp/config only through @mockp/config/client.';
const PUBLIC_PREFIX_MESSAGE = `${PUBLIC_PREFIX}* is frozen at build time; use ${SERVER_CONFIG_MODULE}.`;
const PROCESS_ENV_MESSAGE = `Only ${SERVER_CONFIG_MODULE} reads the process environment.`;

export const restrictedImportsOptions = {
  patterns: [
    { regex: FORBIDDEN_ENTRYPOINT.source, message: ENTRYPOINT_MESSAGE },
    { regex: CONFIG_PATH.source, message: ENTRYPOINT_MESSAGE },
  ],
};

export const publicPrefixSyntax = [
  `Identifier[name=/^${PUBLIC_PREFIX}/]`,
  `Literal[value=/${PUBLIC_PREFIX}/]`,
  `TemplateElement[value.raw=/${PUBLIC_PREFIX}/]`,
].map((selector) => ({ selector, message: PUBLIC_PREFIX_MESSAGE }));

export const processEnvSyntax = [
  "MemberExpression[object.name='process'][property.name='env']",
  "MemberExpression[object.name='process'][property.value='env']",
  "MemberExpression[object.property.name='process'][property.name='env']",
  "VariableDeclarator[init.name='process'] > ObjectPattern > Property[key.name='env']",
  'ImportDeclaration[source.value=/^(node:)?process$/]',
].map((selector) => ({ selector, message: PROCESS_ENV_MESSAGE }));

function isProcess(node) {
  return (
    (ts.isIdentifier(node) && node.text === 'process') ||
    (ts.isPropertyAccessExpression(node) && node.name.text === 'process')
  );
}

function readsProcessEnv(node) {
  if (ts.isPropertyAccessExpression(node)) {
    return node.name.text === 'env' && isProcess(node.expression);
  }
  if (ts.isElementAccessExpression(node)) {
    return (
      ts.isStringLiteralLike(node.argumentExpression) &&
      node.argumentExpression.text === 'env' &&
      isProcess(node.expression)
    );
  }
  if (
    ts.isVariableDeclaration(node) &&
    ts.isObjectBindingPattern(node.name) &&
    node.initializer !== undefined &&
    isProcess(node.initializer)
  ) {
    return node.name.elements.some(
      (element) => (element.propertyName ?? element.name).getText() === 'env',
    );
  }
  return false;
}

function usesPublicPrefix(node) {
  return (
    (ts.isIdentifier(node) ||
      ts.isStringLiteralLike(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddleOrTemplateTail(node)) &&
    node.text.includes(PUBLIC_PREFIX)
  );
}

function isForbiddenImport(specifier, path) {
  if (FORBIDDEN_ENTRYPOINT.test(specifier) || CONFIG_PATH.test(specifier)) {
    return true;
  }
  if (!specifier.startsWith('.')) return false;
  const target = posix.join('apps/web', posix.dirname(path), specifier);
  return /^libs\/config(\/|$)/.test(target);
}

/** Violations of one source file; comments are ignored. */
export function findViolations(source, path) {
  const violations = [];
  const report = (rule, detail) => violations.push({ path, rule, detail });
  const mayReadEnv = PROCESS_ENV_ALLOWED_FILES.includes(path);

  for (const { fileName } of ts.preProcessFile(source, true, true)
    .importedFiles) {
    if (isForbiddenImport(fileName, path)) report('config-import', fileName);
    if (!mayReadEnv && PROCESS_MODULE.test(fileName)) {
      report('process-env', fileName);
    }
  }

  const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
  const visit = (node) => {
    if (usesPublicPrefix(node)) report('public-prefix', node.text);
    if (!mayReadEnv && readsProcessEnv(node)) {
      report('process-env', node.getText());
    }
    ts.forEachChild(node, visit);
  };
  visit(file);

  return violations;
}

// Design tokens belong to `libs/ui` (ADR 010); its own guard only reaches
// `apps/*/src`, which this app does not have. The markers are assembled from
// fragments so that the guard scans its own directory too.
export const TOKEN_MARKERS = [
  ['@', 'theme'],
  ['--', 'color-'],
  ['--', 'scale-'],
  ['--', 'breakpoint-'],
  ['--', 'radius-'],
  ['--', 'shadow-'],
  ['--', 'font-sans'],
  ['--', 'font-display'],
  ['--', 'text-'],
].map((fragments) => fragments.join(''));

const TAILWIND_CONFIG = /^tailwind\.config\./;

/** Token ownership violations of one file; comments count too. */
export function findTokenViolations(source, path) {
  const violations = TOKEN_MARKERS.filter((marker) =>
    source.includes(marker),
  ).map((marker) => ({ path, rule: 'design-token', detail: marker }));
  const name = posix.basename(path);

  return TAILWIND_CONFIG.test(name)
    ? [{ path, rule: 'tailwind-config', detail: name }, ...violations]
    : violations;
}
