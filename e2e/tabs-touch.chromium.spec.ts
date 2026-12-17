// A finger on the bar of Tabs (specs/tabs.md, B9), which only Chromium can drive as a real touch: it scrolls natively along its
// axis and leaves the page the other one. A real device is not checked.
import { expect, test, type Locator, type Page } from '@playwright/test';

test.use({ hasTouch: true, viewport: { width: 390, height: 700 } });

test.beforeEach(async ({ page }) => {
  await page.goto('/#tabs');
  await expect(page.getByTestId('many')).toBeVisible();
});

const left = (bar: Locator) => bar.evaluate((element) => Math.round(element.scrollLeft));
const pageAt = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

/** Drags a finger by so many pixels from a point of the bar that is on the screen. */
async function drag(page: Page, bar: Locator, dx: number, dy: number) {
  const box = (await bar.boundingBox())!;
  const from = { x: dx < 0 ? box.x + box.width - 30 : box.x + 60, y: box.y + box.height / 2 };
  const cdp = await page.context().newCDPSession(page);
  const at = (part: number) => [{ x: from.x + dx * part, y: from.y + dy * part, id: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
  for (let step = 1; step <= 12; step++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(step / 12) });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

for (const [id, dx] of [['many', -200], ['rtl', 200]] as const) {
  test(`B9: a swipe scrolls the bar and selects nothing (${id})`, async ({ page }) => {
    const root = page.getByTestId(id);
    const bar = root.locator('.ads-tabs-scroller');
    await root.evaluate((element) => element.scrollIntoView({ block: 'center' }));
    const before = await pageAt(page);
    await drag(page, bar, dx, 0);
    await expect.poll(async () => Math.abs(await left(bar))).toBeGreaterThan(100);
    expect(await pageAt(page)).toBe(before);
    await expect(root.getByRole('tab', { name: 'Tab 1', exact: true })).toHaveAttribute('aria-selected', 'true');
  });
}

test('B9: a drag up over the bar scrolls the page and not the bar', async ({ page }) => {
  const root = page.getByTestId('many');
  const bar = root.locator('.ads-tabs-scroller');
  await root.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  const before = await pageAt(page);
  await drag(page, bar, 0, -150);
  await expect.poll(() => pageAt(page)).toBeGreaterThan(before + 80);
  expect(await left(bar)).toBe(0);
});

test('B9: a drag along a column scrolls the column', async ({ page }) => {
  const root = page.getByTestId('column');
  const bar = root.locator('.ads-tabs-scroller');
  await root.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  const before = await bar.evaluate((element) => element.scrollTop);
  await drag(page, bar, 0, -70);
  await expect.poll(() => bar.evaluate((element) => element.scrollTop)).toBeGreaterThan(before + 30);
});
