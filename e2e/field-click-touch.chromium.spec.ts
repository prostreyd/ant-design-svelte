// A finger on the box of a field, which only Chromium can drive as a real touch (specs/input.md, "A press on the box
// focuses the field"). Chromium moves a tap that lands just beside the text onto the field by itself, so a plain field
// passes even without the fix; beside a prefix the tap lands on the icon and stays there. Those are the cases tested.
// A real device is not checked.
import { expect, test } from '@playwright/test';

test.use({ hasTouch: true, viewport: { width: 390, height: 800 } });

test.beforeEach(async ({ page }) => {
  await page.goto('/#field-click');
  await expect(page.locator('[data-case="prefix"]')).toBeVisible();
});

test('a tap on the padding beside a prefix, or on the prefix, focuses the field', async ({ page }) => {
  const box = page.locator('[data-case="prefix"] .ads-input');
  const control = box.locator('input');
  await box.scrollIntoViewIfNeeded();
  const points = await box.evaluate((element) => {
    const b = element.getBoundingClientRect();
    const p = element.querySelector('.ads-input-prefix')!.getBoundingClientRect();
    const y = (p.top + p.bottom) / 2;
    return [
      { x: b.left + 4, y },
      { x: (p.left + p.right) / 2, y }
    ];
  });
  for (const point of points) {
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.touchscreen.tap(point.x, point.y);
    await expect(control).toBeFocused();
  }
});
