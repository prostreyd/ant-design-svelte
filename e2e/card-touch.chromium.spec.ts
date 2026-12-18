import { expect, test } from '@playwright/test';

// A finger on a Card (specs/card.md, B8). Only Chromium emulates a screen with no mouse (`hover: none`).
test.use({ hasTouch: true, isMobile: true });

test('B8: a tap leaves no raised card and no raised cell behind', async ({ page }) => {
  await page.goto('/#card');
  const card = page.getByTestId('hover');
  await card.tap();
  expect(await card.evaluate((element) => element.matches(':hover'))).toBe(true);
  await expect(card).toHaveCSS('box-shadow', 'none');
  const cell = page.getByTestId('cells').locator('.ads-card-grid').first();
  await cell.tap();
  await expect(cell).toHaveCSS('box-shadow', 'none');
});

test('B9: a tap on a tab changes the content', async ({ page }) => {
  await page.goto('/#card');
  const root = page.getByTestId('tabs');
  await root.getByRole('tab', { name: 'Application' }).tap();
  await expect(root.getByRole('tabpanel', { name: 'Application' })).toHaveText('content b');
});
