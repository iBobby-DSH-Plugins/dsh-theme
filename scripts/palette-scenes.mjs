const settingsPanel = '[data-shortcut-modal="settings"]';
const pluginsPanel = '[data-plugin-panel]';
const searchControl = '#plugin-config-web-search-provider';
const fetchControl = '#plugin-config-web-fetch-provider';

export async function visitScenes(page, capture) {
  const button = (name, from = page) => from.getByRole('button', { name, exact: true });
  const settings = page.locator(settingsPanel);
  const plugins = page.locator(pluginsPanel);
  const composer = page.locator('[contenteditable="true"]').first();
  await composer.waitFor({ timeout: 30_000 });
  await capture('01-new-session', '新会话与侧栏', '[data-slot="sidebar"]');

  // The isolated desktop Profile routes model requests to its local fixture.
  await composer.fill('请用一句话说明这个配色测试。');
  await composer.press('Enter');
  await page.getByText('这是隔离测试的本地回复。', { exact: false }).first().waitFor();
  await capture('02-conversation', '会话与用户气泡', '[data-conversation-region="chat"]');

  const account = page.locator('button[data-signed-out][aria-haspopup="menu"]');
  if (await account.count()) {
    await account.click();
    await page.getByRole('menuitem', { name: /^(设置|Settings)$/ }).first().click();
  } else {
    await page.keyboard.press('Meta+,');
  }
  await settings.waitFor();
  await button(/^(通用设置|General)$/, settings).click();
  await capture('03-general', '通用设置', settingsPanel);
  await button(/^(模型|Models)$/, settings).click();
  await capture('04-models', '模型设置', settingsPanel);
  await page.keyboard.press('Escape');
  await settings.waitFor({ state: 'hidden' });

  await button(/^(插件|Plugins)$/).first().click();
  await plugins.getByRole('heading', { name: /^(内置插件配置|Built-in plugin configuration)$/i }).waitFor();
  await capture('05-plugins', '插件列表', pluginsPanel);
  await button(/^(查看 网页搜索与获取|View Web search and fetch)$/i, plugins).click();
  await page.locator(searchControl).waitFor();
  for (const [control, provider] of [[searchControl, 'DeepSeek Search API'], [fetchControl, 'DeepSeek Fetch API']]) {
    const trigger = page.locator(control);
    if ((await trigger.innerText()).trim() !== provider) {
      await trigger.click();
      await page.getByRole('menuitem', { name: provider, exact: true }).click();
    }
  }
  const save = plugins.getByRole('button', { name: /^(保存|Save)$/ });
  await save.click();
  await save.and(plugins.locator('button:disabled')).waitFor();
  const billing = '#plugin-config-web-search-billing';
  await page.locator(billing).waitFor();
  const searchSection = '[aria-labelledby="plugin-config-web-search-section"]';
  await capture('06-web-search', '网页搜索与获取 · 分组和输入框', searchSection);
  await page.locator(billing).click();
  await page.getByRole('menu').waitFor();
  await capture('07-web-search-menu', '网页搜索与获取 · 展开菜单', '[role="menu"][data-menu-material]');
  await page.keyboard.press('ArrowDown');
  await page.locator('[role="menu"] [role^="menuitem"]:focus-visible').waitFor();
  await capture('08-web-search-menu-focus', '网页搜索与获取 · 菜单键盘焦点', '[role="menu"][data-menu-material]');
}
