// The stands draw their text in a font of the repository (e2e/fixtures/font.ts), so that a width measured on one machine
// is the width measured on another. If the font does not load, the stand still opens in a system font: this test says so,
// in one place, instead of a hundred widths being slightly different.
import { expect, test } from '@playwright/test';

test('the stands draw their text in Roboto, three weights in Latin and in Cyrillic', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#app button').first()).toBeVisible();
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((face) => face.family.replace(/["']/g, '') === 'Roboto' && face.status === 'loaded').map((face) => face.weight);
  });
  expect(loaded.sort()).toEqual(['400', '400', '500', '500', '700', '700']);
  await expect(page.locator('body')).toHaveCSS('font-family', /^"?Roboto/);
});

test('a font that does not load does not keep a stand from opening', async ({ page }) => {
  await page.route(/\.woff2?(\?.*)?$/, (route) => route.abort());
  await page.goto('/');
  await expect(page.locator('#app button').first()).toBeVisible();
});
