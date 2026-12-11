import { expect, test } from '@playwright/test';

// A phone keeps :hover on what was tapped last. A CheckableTag just unchecked by a tap must look unchecked, not hovered
// (specs/tag.md, C1). Only Chromium emulates a phone (`isMobile`, no hover); the desktop look is in e2e/tag.spec.ts.
test.use({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });

test('C1: on a phone, a CheckableTag unchecked by a tap has no hover look', async ({ page }) => {
  await page.goto('/#tag');
  expect(await page.evaluate(() => matchMedia('(hover: hover)').matches)).toBe(false);
  const happy = page.getByTestId('happy');
  await happy.tap();
  await expect(happy).toHaveAttribute('aria-pressed', 'true');
  await happy.tap();
  await expect(happy).toHaveAttribute('aria-pressed', 'false');
  expect(await happy.evaluate((element) => element.matches(':hover'))).toBe(true);
  await expect(happy).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(happy).toHaveCSS('color', await page.evaluate(() => getComputedStyle(document.body).color));
});
