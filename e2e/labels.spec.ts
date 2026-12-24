import { expect, test } from '@playwright/test';

// Labels and texts with less room than they ask for (`/#labels-tight`), found by the three views check.

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/#labels-tight');
  await expect(page.getByTestId('boxes')).toBeVisible();
});

for (const name of [
  'checkbox',
  'checkbox-group',
  'radio',
  'radio-group',
  'radio-button',
  'space-vertical',
  'space-wrap',
  'compact',
  'symbol',
  'spin',
  'total'
]) {
  test(`${name}: a long text stays in its place`, async ({ page }) => {
    const past = await page.getByTestId(name).evaluate((place) => {
      const edge = place.getBoundingClientRect().right;
      const ends: number[] = [];
      for (const one of place.querySelectorAll('*')) {
        // What is read but not seen, and what an ellipsis hides, is not past the edge.
        if (one.closest('.ads-typography-sr')) continue;
        const cut = one.parentElement?.closest('.ads-btn-content');
        if (!cut) ends.push(one.getBoundingClientRect().right - edge);
        for (const node of one.childNodes) {
          if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim() || one.closest('.ads-btn-content')) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          ends.push(range.getBoundingClientRect().right - edge);
        }
      }
      return Math.round(Math.max(...ends));
    });
    expect(past).toBeLessThanOrEqual(1);
  });
}

test('radio buttons beside a long text do not break a word that has room', async ({ page }) => {
  const heights = await page
    .getByTestId('radio-row')
    .locator('.ads-radio-button')
    .evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().height)));
  expect(new Set(heights).size).toBe(1);
});

test('a round button that loads shows the spinner in place of its icon', async ({ page }) => {
  const button = page.getByTestId('circle');
  await expect(button.locator('.ads-btn-loading-icon')).toBeVisible();
  await expect(button.locator('.ads-btn-icon')).toBeHidden();
  const [outer, inner] = await button.evaluate((one) => {
    const outside = one.getBoundingClientRect();
    const icon = one.querySelector('.ads-btn-loading-icon')!.getBoundingClientRect();
    return [outside.left + outside.width / 2, icon.left + icon.width / 2];
  });
  expect(Math.abs(outer - inner)).toBeLessThanOrEqual(1);
});

test('Drawer: a long extra leaves room for the title, a long footer wraps', async ({ page }) => {
  await page.getByTestId('open-drawer').click();
  const panel = page.locator('.ads-drawer-section');
  await expect(panel).toBeVisible();
  const { title, extra, edge, footer } = await panel.evaluate((one) => {
    const range = document.createRange();
    range.selectNodeContents(one.querySelector('.ads-drawer-footer')!);
    return {
      title: one.querySelector('.ads-drawer-title')!.getBoundingClientRect().right,
      extra: one.querySelector('.ads-drawer-extra')!.getBoundingClientRect(),
      edge: one.getBoundingClientRect().right,
      footer: range.getBoundingClientRect().right
    };
  });
  expect(extra.left).toBeGreaterThanOrEqual(title - 1);
  expect(extra.right).toBeLessThanOrEqual(edge);
  expect(footer).toBeLessThanOrEqual(edge);
});

test('Notification: a long word in the actions breaks inside the card', async ({ page }) => {
  await page.getByTestId('notify').click();
  const card = page.locator('.ads-notification-item');
  await expect(card).toBeVisible();
  const past = await card.evaluate((one) => {
    const range = document.createRange();
    range.selectNodeContents(one.querySelector('.ads-notification-actions')!);
    const text = range.getBoundingClientRect();
    const edge = one.getBoundingClientRect();
    // The row is set to the end, so what does not fit goes past the start.
    return Math.max(text.right - edge.right, edge.left - text.left);
  });
  expect(past).toBeLessThanOrEqual(0);
});

test('TimePicker: a long content of cellRender keeps to its row', async ({ page }) => {
  await page.getByRole('combobox', { name: 'Long numbers' }).click();
  const row = page.locator('.ads-picker-time-item').first();
  await expect(row).toBeVisible();
  const faults = await row.evaluate((one) => {
    const range = document.createRange();
    range.selectNodeContents(one);
    // What is past the row is hidden only when the row cuts it.
    return { oneLine: range.getBoundingClientRect().height <= one.clientHeight, overflow: getComputedStyle(one).overflowX };
  });
  expect(faults).toEqual({ oneLine: true, overflow: 'hidden' });
});

test('a chosen radio button can be read in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const chosen = page.getByTestId('forced').locator('.ads-radio-button-checked');
  await expect
    .poll(() =>
      chosen.evaluate((element) => {
        const { color, backgroundColor } = getComputedStyle(element);
        return color !== backgroundColor;
      })
    )
    .toBe(true);
  // Without it the system draws a plate of its own behind the text. WebKit does not know the property and draws no plate.
  if (await page.evaluate(() => CSS.supports('forced-color-adjust', 'none'))) await expect(chosen).toHaveCSS('forced-color-adjust', 'none');
});
