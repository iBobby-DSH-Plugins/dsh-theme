import { execFileSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, openSync, closeSync, readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { setTimeout as delay } from 'node:timers/promises';
import { readThemeSource, buildInventory } from './palette-inventory.mjs';
import { visitScenes } from './palette-scenes.mjs';
import { writeReport } from './palette-report.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { values: options } = parseArgs({ options: {
  'inventory-only': { type: 'boolean' },
  upstream: { type: 'string', default: join(root, '../reference/deepseek-harness') },
  ref: { type: 'string', default: '9c2670d3bce5275e0d1610272958121af87787bb' },
  out: { type: 'string' },
  pilot: { type: 'string', default: join(root, 'output/native-glass-pilot/DSH Liquid Glass - Smooth Switch.app') },
} });
const output = resolve(options.out ?? join(root, 'output', options['inventory-only'] ? 'palette-inventory' : 'palette-review'));
const upstream = resolve(options.upstream);
const { themeTokens: tokens } = await readThemeSource(join(root, 'src/theme-tokens.ts'));
const { settingsCss } = await readThemeSource(join(root, 'src/settings-colors.ts'));
const inventory = buildInventory({ upstream, ref: options.ref, root, tokens, settingsCss });
const readbackTokens = [...inventory.rows.map(row => row.token), '--dsw-alias-bg-layer-3', '--dsw-alias-border-l4'];
const captures = [];
mkdirSync(output, { recursive: true });
writeReport(output, inventory, captures);

if (!options['inventory-only']) {
  const require = createRequire(import.meta.url);
  let chromium;
  try { ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core')); }
  catch { throw new Error('找不到 Playwright。安装 playwright-core 或设置 PLAYWRIGHT_MODULE 为其安装目录。'); }
  const pilot = resolve(options.pilot);
  const plist = join(pilot, 'Contents/Info.plist');
  const plistValue = key => execFileSync('/usr/libexec/PlistBuddy', ['-c', 'Print :' + key, plist], { encoding: 'utf8' }).trim();
  if (!existsSync(plist) || plistValue('CFBundleIdentifier') !== 'local.dsh.liquid-glass-pilot') {
    throw new Error('--pilot 需要带隔离 Profile 的 DSH Liquid Glass 测试 App');
  }
  const version = plistValue('CFBundleShortVersionString');
  const expectedTag = execFileSync('git', ['-C', upstream, 'tag', '--points-at', inventory.commit], { encoding: 'utf8' });
  if (!expectedTag.split('\n').includes('dsh-v' + version)) {
    throw new Error(`原版源码 ${inventory.commit} 与测试 App ${version} 不匹配`);
  }
  const scratch = mkdtempSync(join(tmpdir(), 'dsh-palette-'));
  const logPath = join(scratch, 'renderer.log');
  const failureLog = join(output, 'renderer.log');
  const failureShot = join(output, 'failed-scene.png');
  rmSync(failureLog, { force: true });
  rmSync(failureShot, { force: true });
  let child;
  let browser;
  try {
    const app = join(scratch, 'Palette Review.app');
    execFileSync('/bin/cp', ['-cR', pilot, app]);
    const resources = join(app, 'Contents/Resources');
    for (const name of ['pilot-theme', 'liquid-glass-plugin']) rmSync(join(resources, name), { recursive: true, force: true });
    execFileSync('/usr/bin/codesign', ['--force', '--deep', '--sign', '-', app], { stdio: 'pipe' });
    const state = join(scratch, 'profile');
    const executable = join(app, 'Contents/MacOS', plistValue('CFBundleExecutable'));
    const log = openSync(logPath, 'w');
    try {
      child = spawn(executable, ['--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1'], {
        env: { ...process.env, DSH_GLASS_PILOT_STATE: state, DSH_GLASS_PILOT_TEST: '1' },
        stdio: ['ignore', log, log],
      });
    } finally { closeSync(log); }
    const portFile = join(state, 'electron/DevToolsActivePort');
    for (let attempt = 0; !existsSync(portFile) && attempt < 120 && child.exitCode === null; attempt++) await delay(250);
    if (!existsSync(portFile)) throw new Error('隔离 DSH 没有启动，详情见 ' + failureLog);
    const port = Number(readFileSync(portFile, 'utf8').split('\n')[0]);
    browser = await chromium.connectOverCDP('http://127.0.0.1:' + port);
    const context = browser.contexts()[0];
    let page;
    for (let attempt = 0; !page && attempt < 120; attempt++) {
      page = context.pages().find(candidate => candidate.url().startsWith('dsh-app://app'));
      if (!page) await delay(250);
    }
    if (!page) throw new Error('无法找到隔离 DSH 的主窗口');
    await page.setViewportSize({ width: 1440, height: 1000 });
    page.setDefaultTimeout(10_000);
    await page.locator('[contenteditable="true"]').first().waitFor({ timeout: 30_000 });
    if (await page.locator('.cyr-hero, style[data-dsh-liquid-glass]').count()
        || await page.locator('#dsh-glass-pilot-switch').isVisible()) {
      throw new Error('隔离样本意外加载了主题或玻璃，停止生成原版截图');
    }
    await visitScenes(page, async (id, title, region) => {
      await page.mouse.move(1439, 999);
      for (const mode of ['light', 'dark']) {
        await page.emulateMedia({ colorScheme: mode });
        await page.waitForFunction(dark => document.body.hasAttribute('data-ds-dark-theme') === dark, mode === 'dark');
        const capture = { id, title, mode, palettes: {} };
        for (const variant of ['original', 'theme']) {
          let previous;
          let style;
          try {
            if (variant === 'theme') {
              style = await page.addStyleTag({ content: settingsCss });
              const values = Object.entries(tokens).map(([name, pair]) => [name, pair[mode]]);
              // Match the DSH theme presenter, including overrides of macOS-specific rules.
              previous = await page.evaluate(values => {
                const { style } = document.body;
                return values.map(([name, value]) => {
                  const prior = [name, style.getPropertyValue(name), style.getPropertyPriority(name)];
                  style.setProperty(name, value);
                  return prior;
                });
              }, values);
            }
            const palette = await page.evaluate(async ({ region, names }) => {
              await document.fonts.ready;
              await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
              const read = element => {
                const computed = getComputedStyle(element);
                return Object.fromEntries(names.map(name => [name, computed.getPropertyValue(name).trim()]).filter(([, value]) => value));
              };
              const probe = document.createElement('span');
              probe.hidden = true;
              probe.style.color = 'var(--dsw-alias-bg-base)';
              document.body.append(probe);
              const baseColor = getComputedStyle(probe).color;
              probe.remove();
              return { body: read(document.body), region: read(document.querySelector(region) ?? document.body), baseColor };
            }, { region, names: readbackTokens });
            const base = palette.baseColor;
            if (variant === 'original' && !/^rgb\(\s*(21,\s*21,\s*23|255,\s*255,\s*255)\s*\)$/.test(base)) {
              throw new Error(`基准色异常 ${mode}: ${base}`);
            }
            if (variant === 'theme' && base === capture.palettes.original.baseColor) {
              throw new Error('主题配色未覆盖原版底色');
            }
            const file = `${id}-${mode}-${variant}.png`;
            await page.screenshot({ path: join(output, file), animations: 'disabled', scale: 'css' });
            capture[variant] = file;
            capture.palettes[variant] = palette;
          } finally {
            if (previous) await page.evaluate(values => {
              const { style } = document.body;
              for (const [name, value, priority] of values) {
                if (value) style.setProperty(name, value, priority);
                else style.removeProperty(name);
              }
            }, previous);
            await style?.evaluate(element => element.remove());
          }
        }
        captures.push(capture);
        writeReport(output, inventory, captures);
      }
      console.log(id, title);
    });
  } catch (error) {
    if (existsSync(logPath)) {
      const sanitized = readFileSync(logPath, 'utf8').replace(/([?&]token=)[^\s&]+/g, '$1[redacted]');
      writeFileSync(failureLog, sanitized, { mode: 0o600 });
    }
    if (browser) {
      const page = browser.contexts()[0]?.pages().find(candidate => candidate.url().startsWith('dsh-app://app'));
      if (page) await page.screenshot({ path: failureShot }).catch(() => {});
    }
    throw error;
  } finally {
    await browser?.close().catch(() => {});
    if (child && child.exitCode === null) {
      child.kill();
      for (let attempt = 0; child.exitCode === null && child.signalCode === null && attempt < 20; attempt++) await delay(100);
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
    }
    rmSync(scratch, { recursive: true, force: true });
  }
}
console.log(`${inventory.rows.length} 个颜色变量，${captures.length} 组截图。报告：${join(output, 'index.html')}`);
