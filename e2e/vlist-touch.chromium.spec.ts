// A finger on the virtual list (specs/vlist.md, VL2): the area scrolls as any native one. Only Chromium can drive a real
// swipe (the DevTools protocol).
import { expect, test } from '@playwright/test';

test.use({ hasTouch: true, viewport: { width: 390, height: 700 } });

test('VL2: a swipe scrolls the list, and the rows of the new view are drawn', async ({ page }) => {
  await page.goto('/#vlist');
  const area = page.getByTestId('main').locator('.ads-vlist');
  const box = (await area.boundingBox())!;
  const cdp = await page.context().newCDPSession(page);
  const x = box.x + box.width / 2;
  const at = (y: number) => [{ x, y, id: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(box.y + box.height - 20) });
  for (let step = 1; step <= 10; step++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(box.y + box.height - 20 - 20 * step) });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect.poll(() => area.evaluate((element) => element.scrollTop)).toBeGreaterThan(100);
  // The rows of the new view are there: the one in the middle of the area is not one of the first.
  await expect.poll(() => area.evaluate((element) => { const box = element.getBoundingClientRect(); return document.elementFromPoint(box.x + 20, box.y + box.height / 2)?.getAttribute('data-id'); })).toMatch(/^row ([5-9]|[1-9]\d+)$/);
});
