import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { transform } from 'esbuild';

export async function readThemeSource(file) {
  const { code } = await transform(readFileSync(file, 'utf8'), { loader: 'ts', format: 'esm' });
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}

const references = (css) => [...css.matchAll(/var\(\s*(--[\w-]+)/g)].map((match) => match[1]);
const declarations = (css) => [...css.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)];
const getGit = (repo, args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });

function resolveAlias(name, values) {
  const visited = new Set();
  let value = values[name] ?? null;
  while (value) {
    const alias = value.match(/^var\((--[\w-]+)\)$/)?.[1];
    if (!alias || !values[alias] || visited.has(alias)) break;
    visited.add(alias);
    value = values[alias];
  }
  return value;
}

export function buildInventory({ upstream, ref, root, tokens, settingsCss }) {
  const commit = getGit(upstream, ['rev-parse', ref + '^{commit}']).trim();
  const designPath = 'packages/client/ui-theme/src/styles/design-platform.css';
  const css = getGit(upstream, ['show', commit + ':' + designPath]);
  const valuesFor = (selector) => {
    const rules = [...css.matchAll(/^((?:html\[data-platform='darwin'\] )?body(?:\[data-ds-dark-theme\])?)\s*\{([^{}]*)\}/gm)];
    return Object.fromEntries(rules.filter((rule) => rule[1] === selector)
      .flatMap((rule) => declarations(rule[2]).map((m) => [m[1], m[2].trim()])));
  };
  const general = valuesFor('body');
  const generalDark = valuesFor('body[data-ds-dark-theme]');
  if (!general['--dsw-alias-bg-base'] || !generalDark['--dsw-alias-bg-base']) {
    throw new Error('无法定位原版深浅色 token 声明');
  }
  const darwin = "html[data-platform='darwin'] body";
  const platform = valuesFor(darwin);
  const light = { ...general, ...platform };
  const dark = { ...general, ...generalDark, ...platform, ...valuesFor(darwin + '[data-ds-dark-theme]') };
  const scoped = {};
  for (const [, selector, block] of settingsCss.matchAll(/([^{}]+)\{([^{}]+)\}/g)) {
    for (const [, name, value] of declarations(block)) {
      (scoped[name] ??= []).push({ selector: selector.trim(), value: value.trim() });
    }
  }
  const keys = [...new Set([...Object.keys(tokens), ...Object.keys(scoped)])];
  const deps = new Map();
  for (const [, alias, expression] of declarations(css)) {
    for (const token of references(expression)) {
      if (!deps.has(token)) deps.set(token, new Set());
      deps.get(token).add(alias);
    }
  }
  const consumers = Object.fromEntries(keys.map((token) => {
    const closure = new Set([token]);
    for (const name of closure) for (const alias of deps.get(name) ?? []) closure.add(alias);
    return [token, closure];
  }));
  const matches = {};
  const grep = ['grep', '-n', '-I', '-E', '-e', 'var\\([[:space:]]*--(dsw|ds|dsh)-', commit,
    '--', ':(glob)packages/**/*.css', ':(glob)packages/**/*.ts', ':(glob)packages/**/*.tsx',
    ':(glob)apps/**/*.css', ':(glob)apps/**/*.tsx', ':(exclude,glob)**/tests/**'];
  let lines;
  try { lines = getGit(upstream, grep); }
  catch (error) { if (error.status !== 1) throw error; lines = ''; }
  for (const line of lines.trimEnd().split('\n')) {
    const parsed = line.match(/^[^:]+:([^:]+):(\d+):(.*)$/);
    if (!parsed || parsed[1] === designPath) continue;
    const [, file, number, code] = parsed;
    const used = new Set(references(code));
    if (!used.size) continue;
    for (const token of keys) {
      const via = [...used].filter((name) => consumers[token].has(name));
      if (via.length) (matches[token] ??= []).push({ file, line: Number(number), via });
    }
  }

  const localColors = [];
  for (const file of readdirSync(join(root, 'src')).filter((entry) => /\.(ts|tsx|css)$/.test(entry))) {
    if (file === 'theme-tokens.ts') continue;
    const lines = readFileSync(join(root, 'src', file), 'utf8').split('\n');
    lines.forEach((code, index) => {
      const colors = [...new Set(code.match(/#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\([\d\s.,%/+\-]+\)/gi) ?? [])];
      if (colors.length) localColors.push({ file: relative(root, join(root, 'src', file)), line: index + 1, colors });
    });
  }
  return {
    commit,
    rows: keys.map((token) => ({
      token, original: { light: light[token] ?? null, dark: dark[token] ?? null },
      originalResolved: { light: resolveAlias(token, light), dark: resolveAlias(token, dark) },
      theme: tokens[token] ?? null, scoped: scoped[token] ?? [],
      references: matches[token] ?? [],
    })),
    localColors,
  };
}
