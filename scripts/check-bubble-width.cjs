// Run against the isolated test Profile containing the user's 19-x reproduction.
// DSH_TEST_URL must include its access token. No messages are sent or persisted.
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  assert.ok(process.env.DSH_TEST_URL, 'Set DSH_TEST_URL to the running test Profile URL');
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  });
  try {
    const page = await browser.newPage({viewport: {width: 1440, height: 1000}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.DSH_TEST_URL);
    await page.getByText('hi', {exact: true}).first().click();
    const bubble = page.locator('[data-message-bubble]').filter({hasText: /^x{19}$/i});
    await bubble.waitFor();
    const inspect = () => bubble.evaluate(element => ({
      width: element.getBoundingClientRect().width,
      ribbon: getComputedStyle(element, '::after').width,
      backgroundSize: getComputedStyle(element, '::after').backgroundSize,
      pointer: getComputedStyle(element, '::after').pointerEvents,
    }));
    const original = await inspect();
    // This is the original durable message, with no inline sizing or text edits.
    assert.ok(original.width > 190 && original.width < 220);
    assert.equal(original.ribbon, '190px');
    assert.equal(original.backgroundSize, '190px auto');
    assert.equal(original.pointer, 'none');
    await page.screenshot({path: 'screenshots/bubble-width-fixed-dark.png'});
    const style = await bubble.getAttribute('style');
    // Only layout fixtures below; changes live solely in this disposable browser.
    for (const width of [120, 176, 184, 194, 220, 500]) {
      await bubble.evaluate((element, width) => {
        element.style.boxSizing = 'border-box';
        element.style.width = width + 'px';
        element.style.maxWidth = 'none';
      }, width);
      assert.equal((await inspect()).ribbon, width < 180 ? '0px' : '190px');
    }
    await bubble.evaluate((element, style) => {
      if (style === null) element.removeAttribute('style');
      else element.setAttribute('style', style);
    }, style);
    await page.keyboard.press('Meta+Alt+B');
    await page.setViewportSize({width: 390, height: 844});
    // Wait for the original sidebar drawer's transition via the bubble layout.
    await page.waitForFunction(() => {
      const e = [...document.querySelectorAll('[data-message-bubble]')].find(e => /^x{19}$/i.test(e.textContent));
      return e && e.getBoundingClientRect().right <= innerWidth;
    });
    assert.equal((await inspect()).ribbon, '190px');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({path: 'screenshots/bubble-width-fixed-mobile-dark.png'});
    assert.deepEqual(errors, []);
    const report = {version: require('../package.json').version, mode: 'dark', original, errors, passed: true};
    fs.writeFileSync('screenshots/bubble-width-check.json', JSON.stringify(report, null, 2) + '\n');
    console.log(report);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
