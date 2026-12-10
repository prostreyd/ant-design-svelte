// A finger on the Table, which only Chromium can drive as a real touch (specs/table.md, Quality matrix): a tap sorts once,
// opens a filter and chooses in it, selects a row, expands a row, and a drag of the resize handle by touch changes the width.
// A real device is not checked.
import { expect, test } from '@playwright/test';

test.use({ hasTouch: true, viewport: { width: 900, height: 800 } });

test.beforeEach(async ({ page }) => {
  await page.goto('/#table');
  await expect(page.getByTestId('basic').getByRole('table')).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('taps sort once, select a row and open and apply a filter', async ({ page }) => {
  const table = page.getByTestId('basic');
  await table.getByRole('button', { name: 'Age', exact: true }).tap();
  await expect(table.getByRole('columnheader').nth(2)).toHaveAttribute('aria-sort', 'ascending');
  await table.getByRole('checkbox', { name: 'Select row' }).first().tap();
  await expect(page.getByTestId('basic-status')).toContainText('1 selected');
  await table.getByRole('button', { name: 'Filter menu: City' }).tap();
  await page.getByRole('menuitemcheckbox', { name: 'Paris' }).tap();
  await page.getByRole('button', { name: 'OK' }).tap();
  await expect(page.getByTestId('basic-status')).toContainText('"city":["Paris"]');
});

test('a tap expands a row', async ({ page }) => {
  const table = page.getByTestId('expand');
  await table.getByRole('button', { name: 'Expand row' }).first().tap();
  await expect(table.getByText('John Brown lives in London.')).toBeVisible();
});

test('a touch drag of the resize handle changes the width', async ({ page }) => {
  const handle = page.getByTestId('resize').getByRole('separator', { name: 'Resize column: Name' });
  await handle.scrollIntoViewIfNeeded();
  const box = (await handle.boundingBox())!;
  const client = await page.context().newCDPSession(page);
  const point = (x: number) => [{ x, y: box.y + box.height / 2 }];
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: point(box.x + box.width / 2) });
  for (let step = 1; step <= 4; step++) {
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: point(box.x + box.width / 2 + step * 10) });
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(handle).toHaveAttribute('aria-valuenow', '200');
});

test('a tap on a sort button sorts without leaving its hint open; the mouse still shows it', async ({ page }) => {
  const table = page.getByTestId('basic');
  const button = table.getByRole('button', { name: 'Age', exact: true });
  await button.tap();
  await expect(table.getByRole('columnheader').nth(2)).toHaveAttribute('aria-sort', 'ascending');
  await page.waitForTimeout(400);
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await table.getByRole('button', { name: 'Name', exact: true }).hover();
  await expect(page.getByRole('tooltip')).toHaveText('Click to sort ascending');
});
