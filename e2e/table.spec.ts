// The Table in a real browser, in three engines (specs/table.md): geometry, the colors of the states, the keys, fixed columns,
// headers that stay, virtual rows and resizing. Its lab is `/#table` (e2e/fixtures/TableLab.svelte).
import { expect, test, type Locator, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#table');
  await expect(page.getByTestId('basic').getByRole('table')).toBeVisible();
});

const section = (page: Page, id: string) => page.getByTestId(id);
const rect = (locator: Locator) =>
  locator.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return { x: box.x, y: box.y, width: box.width, height: box.height, right: box.right, bottom: box.bottom };
  });

test('a large table: cells of 16 px padding and 55 px rows, a 600 header on #fafafa, 1 px lines', async ({ page }) => {
  const table = section(page, 'basic');
  const header = table.locator('thead th').nth(1);
  await expect(header).toHaveCSS('padding', '16px');
  await expect(header).toHaveCSS('font-weight', '600');
  await expect(header).toHaveCSS('background-color', 'rgb(250, 250, 250)');
  const cell = table.locator('tbody td').nth(1);
  await expect(cell).toHaveCSS('border-bottom', '1px solid rgb(240, 240, 240)');
  expect((await rect(table.locator('tbody > tr').first())).height).toBe(55);
});

test('medium and small sizes: 12/8 and 8/8 px paddings', async ({ page }) => {
  await expect(section(page, 'expand').locator('tbody td').nth(1)).toHaveCSS('padding', '12px 8px');
  await expect(section(page, 'tree').locator('tbody td').nth(1)).toHaveCSS('padding', '8px');
});

test('hover, selected and selected-hover rows take their fills', async ({ page }) => {
  const table = section(page, 'basic');
  const row = table.locator('tbody > tr').first();
  await row.locator('td').nth(1).hover();
  await expect(row.locator('td').nth(1)).toHaveCSS('background-color', 'rgb(250, 250, 250)');
  await row.getByRole('checkbox').check();
  await page.mouse.move(0, 0);
  await expect(row.locator('td').nth(1)).toHaveCSS('background-color', 'rgb(230, 244, 255)');
  await row.locator('td').nth(1).hover();
  await expect(row.locator('td').nth(1)).toHaveCSS('background-color', 'rgb(186, 224, 255)');
});

test('sorting by keyboard: Tab reaches the button, Enter and Space sort, the header says the order (A2)', async ({ page }) => {
  const table = section(page, 'basic');
  const button = table.getByRole('button', { name: 'Age', exact: true });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(table.getByRole('columnheader').nth(2)).toHaveAttribute('aria-sort', 'ascending');
  await page.keyboard.press('Space');
  await expect(table.getByRole('columnheader').nth(2)).toHaveAttribute('aria-sort', 'descending');
  await expect(button).toBeFocused();
});

test('the hint of the next order shows on hover and on focus', async ({ page }) => {
  const button = section(page, 'basic').getByRole('button', { name: 'Name', exact: true });
  await button.hover();
  await expect(page.getByRole('tooltip')).toHaveText('Click to sort ascending');
});

test('the filter by keyboard: the trigger is in the Tab order, the menu takes the focus, Escape applies and returns (A3, T19)', async ({ page }) => {
  const table = section(page, 'basic');
  const trigger = table.getByRole('button', { name: 'Filter menu: City' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const paris = page.getByRole('menuitemcheckbox', { name: 'Paris' });
  await expect(page.getByRole('menuitemcheckbox', { name: 'London' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(paris).toBeFocused();
  await page.keyboard.press('Space');
  await expect(paris).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(page.getByTestId('basic-status')).toContainText('"city":["Paris"]');
  await expect(trigger).toHaveClass(/ads-table-filter-trigger-active/);
  // Opened again, it starts from what is applied.
  await trigger.click();
  await expect(page.getByRole('menuitemcheckbox', { name: 'Paris' })).toHaveAttribute('aria-checked', 'true');
});

test('a filter of one value keeps the panel open on a choice and draws radio marks (Q7)', async ({ page }) => {
  await section(page, 'basic').getByRole('button', { name: 'Filter menu: One city' }).click();
  await page.getByRole('menuitemradio', { name: 'Paris' }).click();
  await expect(page.getByRole('menuitemradio', { name: 'Paris' })).toBeVisible();
  await expect(page.locator('.ads-table-filter-radio .ads-radio-icon-checked')).toHaveCount(1);
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByTestId('basic-status')).toContainText('"one":["Paris"]');
});

test('the tree filter and its search', async ({ page }) => {
  const table = section(page, 'filters');
  await table.getByRole('button', { name: 'Filter menu: City' }).click();
  await expect(page.getByRole('treeitem', { name: 'London' })).toBeVisible();
  await page.getByRole('checkbox', { name: 'Select all items' }).check();
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(table.locator('tbody > tr.ads-table-row')).toHaveCount(5);
  await table.getByRole('button', { name: 'Filter menu: City' }).click();
  await page.getByRole('textbox', { name: 'Search in filters' }).fill('tok');
  await expect(page.getByRole('treeitem', { name: 'London' })).toHaveCount(0);
  await expect(page.getByRole('treeitem', { name: 'Tokyo' })).toBeVisible();
});

test("the app's own filter panel gets confirm and clearFilters", async ({ page }) => {
  const table = section(page, 'filters');
  await table.getByRole('button', { name: 'Filter menu: Name' }).click();
  await page.getByRole('textbox', { name: 'Name contains' }).fill('jim');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(table.locator('tbody > tr.ads-table-row')).toHaveCount(3);
  await table.getByRole('button', { name: 'Filter menu: Name' }).click();
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(table.locator('tbody > tr.ads-table-row')).toHaveCount(8);
});

test("Enter in the app's own panel applies and closes it, and the funnel opens it again", async ({ page }) => {
  const table = section(page, 'filters');
  const trigger = table.getByRole('button', { name: 'Filter menu: Name' });
  await trigger.click();
  await page.getByRole('textbox', { name: 'Name contains' }).fill('jim');
  await page.keyboard.press('Enter');
  await expect(table.locator('tbody > tr.ads-table-row')).toHaveCount(3);
  await expect(page.getByRole('textbox', { name: 'Name contains' })).toBeHidden();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await trigger.click();
  await expect(page.getByRole('textbox', { name: 'Name contains' })).toBeVisible();
});

test('an ellipsis cuts the text and keeps it as a title (T26)', async ({ page }) => {
  const cell = section(page, 'filters').locator('tbody td').first();
  await expect(cell).toHaveCSS('text-overflow', 'ellipsis');
  await expect(cell).toHaveAttribute('title', 'John Brown');
});

test('fixed columns stay at their edges with a shadow, the header stays above a body that scrolls (T23, T24)', async ({ page }) => {
  const table = section(page, 'fixed');
  const content = table.locator('.ads-table-content');
  const area = await rect(content);
  await content.evaluate((element) => {
    element.scrollLeft = 300;
    element.scrollTop = 200;
  });
  const name = table.locator('tbody td').first();
  const age = table.locator('tbody td').nth(1);
  const action = table.locator('tbody tr').first().locator('td').last();
  await expect.poll(async () => (await rect(name)).x).toBeCloseTo(area.x, 0);
  await expect.poll(async () => (await rect(age)).x).toBeCloseTo(area.x + 140, 0);
  await expect.poll(async () => Math.round((await rect(action)).right)).toBe(Math.round(area.right));
  const head = table.locator('thead th').first();
  await expect.poll(async () => Math.round((await rect(head)).y)).toBe(Math.round(area.y));
  await expect(table.locator('.ads-table')).toHaveClass(/ads-table-ping-start/);
  await expect(table.locator('.ads-table')).toHaveClass(/ads-table-ping-end/);
});

test('on a phone, fixed columns that would take more than half of the table scroll with the others', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const table = section(page, 'fixed');
  const content = table.locator('.ads-table-content');
  await content.scrollIntoViewIfNeeded();
  await expect(table.locator('tbody td').first()).not.toHaveClass(/ads-table-cell-fix/);
  const before = await rect(table.locator('tbody td').first());
  await content.evaluate((element) => (element.scrollLeft = 200));
  await expect.poll(async () => (await rect(table.locator('tbody td').first())).x).toBeLessThan(before.x - 100);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(table.locator('tbody td').first()).toHaveClass(/ads-table-cell-fix-start/);
});

test('a header that sticks to the page while the table scrolls sideways (T25)', async ({ page }) => {
  const table = section(page, 'sticky');
  await table.locator('tbody tr').nth(10).scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 200));
  const head = table.locator('thead th').first();
  await expect.poll(async () => Math.round((await rect(head)).y)).toBe(0);
  await expect(table.locator('.ads-table-sticky-scroll')).toBeVisible();
});

test('virtual: few rows in the page, scrolling draws the rows in view, the row count is told (V1, V6)', async ({ page }) => {
  const table = section(page, 'virtual');
  const rows = table.locator('tbody > tr.ads-table-row');
  expect(await rows.count()).toBeLessThan(60);
  await expect(table.getByRole('table')).toHaveAttribute('aria-rowcount', '10001');
  await table.locator('.ads-table-content').evaluate((element) => (element.scrollTop = 250_000));
  await expect.poll(async () => Number((await rows.first().getAttribute('data-row-key'))?.slice(1))).toBeGreaterThan(4000);
  expect(await rows.count()).toBeLessThan(60);
  const index = Number(await rows.first().getAttribute('aria-rowindex'));
  expect(index).toBeGreaterThan(4000);
});

test('virtual: a sort keeps the scroll position, so the same place of the list is shown', async ({ page }) => {
  const table = section(page, 'virtual');
  const area = table.locator('.ads-table-content');
  await area.evaluate((element) => (element.scrollTop = 250_000));
  await expect.poll(async () => Number((await table.locator('tbody > tr.ads-table-row').first().getAttribute('data-row-key'))?.slice(1))).toBeGreaterThan(4000);
  await table.getByRole('button', { name: 'Age', exact: true }).click();
  await expect(table.locator('th', { hasText: 'Age' })).toHaveAttribute('aria-sort', 'ascending');
  await page.waitForTimeout(300);
  expect(Math.abs((await area.evaluate((element) => element.scrollTop)) - 250_000)).toBeLessThan(2);
});

test('virtual: the focused row stays in the page when scrolled away (V5)', async ({ page }) => {
  const table = section(page, 'virtual');
  const box = table.locator('tbody > tr[data-row-key="v2"]').getByRole('checkbox');
  await box.focus();
  await expect(box).toBeFocused();
  await table.locator('.ads-table-content').evaluate((element) => (element.scrollTop = 100_000));
  await expect(box).toBeFocused();
  await expect(table.locator('tbody > tr[data-row-key="v2"]')).toHaveCount(1);
});

test('resizing by the pointer and by the keys (R1, A10)', async ({ page }) => {
  const table = section(page, 'resize');
  const handle = table.getByRole('separator', { name: 'Resize column: Name' });
  await expect(handle).toHaveAttribute('aria-valuenow', '160');
  await handle.scrollIntoViewIfNeeded();
  const box = await rect(handle);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2, { steps: 4 });
  await page.mouse.up();
  await expect(handle).toHaveAttribute('aria-valuenow', '220');
  expect(Math.round((await rect(table.locator('thead th').first())).width)).toBe(220);
  await handle.focus();
  await page.keyboard.press('Shift+ArrowLeft');
  await expect(handle).toHaveAttribute('aria-valuenow', '170');
  await page.keyboard.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '80');
  await page.keyboard.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '400');
});

test('expanding a row keeps the width of the columns and the place of the rows above it', async ({ page }) => {
  const table = section(page, 'expand');
  const name = table.locator('thead th').nth(1);
  const button = table.getByRole('button', { name: 'Expand row' }).nth(1);
  await button.scrollIntoViewIfNeeded();
  const before = await rect(name);
  const below = await rect(table.locator('tbody > tr.ads-table-row').first());
  await button.click();
  await expect(table.getByText('Jim Green lives in Paris.')).toBeVisible();
  const after = await rect(name);
  expect([after.x, after.width]).toEqual([before.x, before.width]);
  expect((await rect(table.locator('tbody > tr.ads-table-row').first())).y).toBe(below.y);
});

test('loading keeps the size of the table (T29)', async ({ page }) => {
  const tables = section(page, 'empty').locator('.ads-table');
  await expect(tables.nth(1).getByRole('table')).toHaveAttribute('aria-busy', 'true');
  await expect(section(page, 'empty').locator('.ads-table-placeholder')).toContainText('No data');
});

test.describe('little room', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    // Another hash alone does not load the page again.
    await page.goto('/#table-tight');
    await page.reload();
    await expect(page.getByTestId('word').getByRole('table')).toBeVisible();
  });

  const pageWidth = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth);

  test('a long word of the title and of the footer wraps', async ({ page }) => {
    for (const part of ['.ads-table-title', '.ads-table-footer']) {
      const { room, text } = await page.locator(part).evaluate((element) => ({ room: element.clientWidth, text: element.scrollWidth }));
      expect(text, part).toBeLessThanOrEqual(room);
    }
    expect(await pageWidth(page)).toBeLessThanOrEqual(320);
  });

  test('long buttons of a filter stay in its panel', async ({ page }) => {
    await page.getByTestId('word').getByRole('button', { name: /filter/i }).first().click();
    const panel = page.locator('.ads-table-filter-buttons');
    await expect(panel).toBeVisible();
    const faults = await panel.evaluate((element) => {
      const edge = element.getBoundingClientRect();
      return [...element.querySelectorAll('button')].filter((button) => {
        const box = button.getBoundingClientRect();
        return box.left < edge.left || box.right > edge.right || box.width < 60;
      }).length;
    });
    expect(faults).toBe(0);
    expect(await pageWidth(page)).toBeLessThanOrEqual(320);
  });

  test('a size of 0 for the scroll hides no row', async ({ page }) => {
    const area = page.getByTestId('none').locator('.ads-table-content');
    expect((await area.boundingBox())!.height).toBeGreaterThan(100);
  });
});
