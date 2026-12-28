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

// Where the parts of the table meet: one case of `/#table-edge` at a time (e2e/fixtures/TableEdgeLab.svelte).
test.describe('the edges of the table', () => {
  const openCase = async (page: Page, name: string, query = '') => {
    await page.goto(`/?case=${name}${query}#table-edge`);
    await expect(page.locator('#before')).toBeVisible();
  };
  const area = (page: Page) => page.locator('.ads-table-content').first();
  const inner = (page: Page) => page.getByRole('table', { name: 'Inner' });
  const scrollTable = (page: Page, options: object) => page.evaluate((given) => (window as unknown as { scrollTable(options: object): void }).scrollTable(given), options);
  /** What the eye sees in the middle of an element: the element, or what lies over it. */
  const seen = (locator: Locator) =>
    locator.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const top = document.elementFromPoint((box.left + box.right) / 2, (box.top + box.bottom) / 2);
      return top !== null && (element.contains(top) || top.contains(element));
    });

  test('in a Modal that opens with an animation, fixed columns and the rows of the header stand side by side (T24)', async ({ page }) => {
    await openCase(page, 'modal');
    await page.getByRole('button', { name: 'Open' }).click();
    const dialog = page.getByRole('dialog', { name: 'Pick' });
    await expect(dialog).toBeVisible();
    await page.waitForFunction(() => document.getAnimations().every((animation) => animation.playState !== 'running'));
    await area(page).evaluate((element) => {
      element.scrollLeft = 400;
      element.scrollTop = 300;
    });
    const gaps = () =>
      page.evaluate(() => {
        const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
        return [
          box('tbody tr:nth-child(8) td:nth-child(2)').left - box('tbody tr:nth-child(8) td:nth-child(1)').right,
          box('thead tr:nth-child(2) th').top - box('thead tr:nth-child(1) th').bottom
        ].map((gap) => Math.round(gap * 2) / 2 + 0);
      });
    await expect.poll(gaps).toEqual([0, 0]);
  });

  test('the scroll area shows its focus around it, on every side', async ({ page }) => {
    for (const name of ['scroll-x', 'scroll-y']) {
      await openCase(page, name);
      await expect(area(page)).toHaveAttribute('tabindex', '0');
      const box = await rect(area(page));
      const strips = {
        top: { x: box.x + 100, y: box.y - 2, width: 60, height: 2 },
        bottom: { x: box.x + 100, y: box.bottom, width: 60, height: 2 },
        left: { x: box.x - 2, y: box.y + 80, width: 2, height: 60 },
        right: { x: box.right, y: box.y + 80, width: 2, height: 60 }
      };
      const shots = async () => Object.fromEntries(await Promise.all(Object.entries(strips).map(async ([side, clip]) => [side, (await page.screenshot({ clip })).toString('base64')])));
      const before = await shots();
      await page.locator('#before').focus();
      await page.keyboard.press('Tab');
      await expect(area(page)).toBeFocused();
      const after = await shots();
      for (const side of Object.keys(strips)) expect(after[side], `${name}, ${side}`).not.toBe(before[side]);
    }
  });

  test('a cut header title ends with an ellipsis before the icons, and the whole resize handle can be pressed (T26, R1)', async ({ page }) => {
    await openCase(page, 'ellipsis');
    const headers = page.locator('thead th');
    for (const index of [0, 1, 2, 3]) {
      const title = headers.nth(index).locator('.ads-table-column-title');
      await expect(title).toHaveCSS('text-overflow', 'ellipsis');
      await expect(title).toHaveCSS('overflow', 'hidden');
      expect(await title.evaluate((element) => element.scrollWidth > element.clientWidth), `title ${index}`).toBe(true);
      const icons = headers.nth(index).locator('.ads-table-column-sorter-inner, .ads-table-filter-trigger');
      for (const icon of await icons.all()) expect((await rect(icon)).x).toBeGreaterThanOrEqual((await rect(title)).right);
    }
    const pressed = await page.getByRole('separator').evaluate((handle) => {
      const box = handle.getBoundingClientRect();
      return [1, 5, 9].map((x) => document.elementFromPoint(box.left + x, box.top + box.height / 2) === handle);
    });
    expect(pressed).toEqual([true, true, true]);
  });

  test('a fixed summary stacks its rows at the edge: the top ones under the header, the others at the bottom (T33)', async ({ page }) => {
    for (const query of ['', '&virtual']) {
      await openCase(page, 'summary-both', query);
      const tops = async () => {
        const start = (await rect(area(page))).y;
        const result: Record<string, number> = {};
        for (const name of ['Name', 'First', 'Second', 'Total', 'Balance']) {
          result[name] = Math.round((await rect(page.getByRole('cell', { name, exact: true }).or(page.getByRole('columnheader', { name })))).y - start);
        }
        return result;
      };
      const wanted = { Name: 0, First: 55, Second: 110, Total: 190, Balance: 245 };
      await expect.poll(tops, `at the top${query}`).toEqual(wanted);
      await area(page).evaluate((element) => (element.scrollTop = 700));
      await expect.poll(tops, `scrolled${query}`).toEqual(wanted);
      for (const name of ['First', 'Second', 'Total', 'Balance']) expect(await seen(page.getByRole('cell', { name, exact: true })), name).toBe(true);
      // The records begin under the top rows and end over the bottom ones.
      for (const [align, edge] of [['start', 165], ['end', 190]] as const) {
        await scrollTable(page, { index: 20, align });
        const row = page.locator('tr[data-row-key="20"]');
        await expect
          .poll(async () => Math.round((await rect(row))[align === 'start' ? 'y' : 'bottom'] - (await rect(area(page))).y), `${align}${query}`)
          .toBe(edge);
      }
    }
  });

  test('a control reached by Shift + Tab, or by Tab, is not under what stays over the rows (WCAG 2.4.11)', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 500 });
    for (const name of ['scroll-y', 'sticky', 'virtual', 'summary-bottom']) {
      await openCase(page, name);
      const boxes = page.locator('tbody').getByRole('checkbox');
      await boxes.nth(3).focus();
      const hidden: string[] = [];
      for (const key of [...Array(18).fill('Tab'), ...Array(14).fill('Shift+Tab')]) {
        await page.keyboard.press(key);
        const label = page.locator('tbody label:focus-within');
        await expect(label).toHaveCount(1);
        if (!(await seen(label))) hidden.push(`${key} ${await label.evaluate((element) => element.closest('tr')!.dataset.rowKey)}`);
      }
      expect(hidden, name).toEqual([]);
    }
  });

  test('a control reached by Tab is not under the fixed columns, in either direction of writing (WCAG 2.4.11)', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 600 });
    for (const query of ['', '&rtl']) {
      await openCase(page, 'scroll-x', query);
      await expect(page.locator('tbody td').first()).toHaveClass(/ads-table-cell-fix-start/);
      const buttons = page.locator('tbody tr').first().getByRole('button');
      await buttons.first().focus();
      for (const [key, places] of [['Tab', [1, 2, 3, 4, 5, 6, 7]], ['Shift+Tab', [6, 5, 4, 3, 2, 1, 0]]] as const) {
        for (const place of places) {
          await page.keyboard.press(key);
          await expect(buttons.nth(place)).toBeFocused();
          const ends = () =>
            buttons.nth(place).evaluate((button) => {
              const box = button.getBoundingClientRect();
              return [box.left + 2, box.right - 2].map((x) => document.elementFromPoint(x, box.top + box.height / 2) === button);
            });
          await expect.poll(ends, `${key} to ${place}${query}`).toEqual([true, true]);
        }
      }
    }
  });

  test('scrollTo stops a row under a header that sticks to the page', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 500 });
    await openCase(page, 'sticky');
    await scrollTable(page, { key: 20, align: 'start' });
    await expect.poll(async () => Math.round((await rect(page.locator('tr[data-row-key="20"]'))).y)).toBe(95);
  });

  test('scrollTo puts a row in the middle, virtual or not', async ({ page }) => {
    for (const [name, key] of [['scroll-y', 20], ['virtual', 150]] as const) {
      await openCase(page, name);
      await scrollTable(page, { key, align: 'center' });
      const off = async () => {
        const [view, head, row] = [await rect(area(page)), await rect(page.locator('thead th').first()), await rect(page.locator(`tr[data-row-key="${key}"]`))];
        return Math.abs((row.y + row.bottom) / 2 - (head.bottom + view.bottom) / 2);
      };
      await expect.poll(off, name).toBeLessThan(2);
    }
  });

  test('scrollTo ends at the row of a virtual table whose rows are not a whole number of pixels high (V7)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await openCase(page, 'virtual');
    const row = page.locator('tr[data-row-key="150"]');
    for (const align of ['start', 'center', 'end'] as const) {
      await scrollTable(page, { index: 0 });
      await scrollTable(page, { key: 150, align });
      const off = async () => {
        const [view, head, place] = [await rect(area(page)), await rect(page.locator('thead th').first()), await rect(row)];
        if (align === 'start') return Math.abs(place.y - head.bottom);
        if (align === 'end') return Math.abs(place.bottom - view.bottom);
        return Math.abs((place.y + place.bottom) / 2 - (head.bottom + view.bottom) / 2);
      };
      await expect.poll(off, align).toBeLessThanOrEqual(1);
    }
    expect((await rect(row)).height % 1).not.toBe(0);
  });

  test('virtual with forceRender: the closed content takes no room in the list', async ({ page }) => {
    await openCase(page, 'force');
    await expect.poll(() => area(page).evaluate((element) => element.scrollHeight)).toBe(201 * 55);
    for (const top of [3000, 9000]) {
      await area(page).evaluate((element, position) => (element.scrollTop = position), top);
      const blank = async () => (await rect(area(page))).bottom - Math.max(...(await page.locator('tr.ads-table-row').evaluateAll((all) => all.map((row) => row.getBoundingClientRect().bottom))));
      await expect.poll(blank, String(top)).toBeLessThanOrEqual(0);
    }
  });

  test('a table inside an open row keeps a look of its own: no lines, no hover, no shadows, its own corners', async ({ page }) => {
    await openCase(page, 'nested-look');
    const cell = inner(page).locator('tbody td').first();
    await expect(cell).toHaveCSS('border-inline-end-width', '0px');
    await expect(inner(page).locator('thead th').first()).toHaveCSS('border-start-start-radius', '8px');
    await expect(page.getByRole('table', { name: 'Outer' }).locator('tbody td').first()).toHaveCSS('border-inline-end-width', '1px');
    await cell.hover();
    await expect(page.locator('tr.ads-table-row:hover')).toHaveCount(1);
    await expect(cell).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await page.mouse.move(0, 0);
    await area(page).evaluate((element) => (element.scrollLeft = 200));
    const shadow = (locator: Locator) => locator.evaluate((element) => getComputedStyle(element, '::after').boxShadow);
    await expect.poll(() => shadow(page.locator('thead th').nth(3))).toContain('inset');
    expect(await shadow(inner(page).locator('thead th').first())).toBe('none');
  });

  test('the header of a table inside a sticky one stays over its own rows (T25)', async ({ page }) => {
    const gap = async () => Math.round((await rect(inner(page).locator('tbody tr').first())).y - (await rect(inner(page).locator('thead'))).bottom);
    const shown = async () => Math.round((await rect(inner(page).locator('thead th').first())).y - (await rect(inner(page).locator('thead'))).y);
    await openCase(page, 'nested-sticky');
    await page.evaluate(() => window.scrollTo(0, 300));
    await expect.poll(async () => Math.round((await rect(page.locator('thead th').first())).y)).toBe(0);
    expect([await gap(), await shown()]).toEqual([0, 0]);
    await openCase(page, 'nested-offset');
    expect([await gap(), await shown()]).toEqual([0, 0]);
  });

  test('on a phone the words of a wide table without rows are in sight, wherever it is scrolled (T30)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    for (const [name, text] of [['error', 'The server did not answer'], ['empty', 'No data']]) {
      await openCase(page, name);
      const words = page.locator('.ads-table-placeholder').getByText(text, { exact: true }).last();
      const place = async () => {
        const { left, right } = await words.evaluate((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          const box = range.getBoundingClientRect();
          return { left: box.left, right: box.right };
        });
        const view = await rect(area(page));
        return Math.abs(left - view.x - (view.right - right)) < 2;
      };
      await expect.poll(place, name).toBe(true);
      await area(page).evaluate((element) => (element.scrollLeft = 600));
      await expect.poll(place, `${name}, scrolled`).toBe(true);
    }
  });

  test('the resize handle of the last column gives the table nothing to scroll (R1, A11)', async ({ page }) => {
    for (const query of ['', '&rtl']) {
      await openCase(page, 'resize-last', query);
      await expect(page.getByRole('separator')).toBeVisible();
      expect(await area(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
      await expect(area(page)).not.toHaveAttribute('tabindex');
    }
  });

  test('on a phone the resize handle tells the width that is drawn, and a changed column gets the width asked for (R1, A10)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await openCase(page, 'squeezed');
    const handle = page.getByRole('separator').first();
    const drawn = async () => String(Math.round((await rect(page.locator('thead th').first())).width));
    const pageWidth = () => page.evaluate(() => document.documentElement.scrollWidth);
    await expect.poll(async () => (await handle.getAttribute('aria-valuenow')) === (await drawn())).toBe(true);
    const start = Number(await drawn());
    expect(start).toBeLessThan(200);
    await handle.focus();
    for (const [key, change] of [['ArrowRight', 10], ['Shift+ArrowRight', 60], ['Shift+ArrowRight', 110], ['Shift+ArrowRight', 160], ['ArrowLeft', 150]] as const) {
      await page.keyboard.press(key);
      await expect(handle).toHaveAttribute('aria-valuenow', String(start + change));
      await expect.poll(drawn, key).toBe(String(start + change));
    }
    expect(await pageWidth()).toBe(390);
  });

  test('a fixed column stays beside the one before it when that one is resized (T24, R1)', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 600 });
    await openCase(page, 'resize-fixed');
    await page.getByRole('separator').focus();
    await page.keyboard.press('Shift+ArrowRight');
    await page.keyboard.press('Shift+ArrowRight');
    await area(page).evaluate((element) => (element.scrollLeft = 400));
    const edges = async () => {
      const [first, second] = [await rect(page.locator('thead th').nth(0)), await rect(page.locator('thead th').nth(1))];
      return [Math.round(first.width), Math.round(second.x - first.x)];
    };
    await expect.poll(edges).toEqual([250, 250]);
  });

  test('sticky: a table wider than its place scrolls by itself, not the page, and the header stays at the top (T25)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 600 });
    await openCase(page, 'sticky-wide');
    const head = page.locator('thead th').first();
    const sideways = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await expect.poll(sideways).toBe(0);
    await page.evaluate(() => scrollTo(0, 700));
    await expect.poll(async () => Math.round((await rect(head)).y)).toBe(0);
    await area(page).evaluate((element) => (element.scrollLeft = 100));
    await expect.poll(async () => Math.round((await rect(head)).x)).toBe(-76);
    // With room for all the columns the header sticks by CSS, and the area is no Tab stop.
    await page.setViewportSize({ width: 1100, height: 600 });
    await expect(area(page)).toHaveClass(/ads-table-content-visible/);
    await expect(area(page)).not.toHaveAttribute('tabindex');
    await expect.poll(async () => Math.round((await rect(head)).y)).toBe(0);
  });

  test('sticky: the filter menu stays at the header of a wide table in every frame of the scroll', async ({ page }) => {
    const button = section(page, 'sticky').getByRole('button', { name: 'Filter menu: Column 1' });
    await section(page, 'sticky').evaluate((element) => window.scrollTo(0, element.getBoundingClientRect().y + window.scrollY + 300));
    await expect.poll(async () => (await rect(section(page, 'sticky').locator('thead th').first())).y).toBe(0);
    await button.click();
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(1);
    // The header is moved by a script and the panel after it: both in the frame of the scroll, so nothing is seen between.
    const seen = await button.evaluate(async (element) => {
      const panel = document.querySelector('.ads-popup:not([hidden])')!;
      const gap = () => panel.getBoundingClientRect().y - element.getBoundingClientRect().y;
      const start = gap();
      const worst = { atOnce: 0, painted: 0, headerLeft: 0 };
      for (let step = 0; step < 12; step++) {
        window.scrollBy(0, 40);
        worst.atOnce = Math.max(worst.atOnce, Math.abs(gap() - start));
        await new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
        worst.painted = Math.max(worst.painted, Math.abs(gap() - start));
        worst.headerLeft = Math.max(worst.headerLeft, Math.abs(element.closest('th')!.getBoundingClientRect().y));
      }
      return worst;
    });
    expect(seen.headerLeft).toBeLessThan(1);
    expect(seen.atOnce).toBeLessThan(0.75);
    expect(seen.painted).toBeLessThan(0.75);
    // Sideways, by the table and by the bar at its bottom, alone and together with the page.
    const sideways = await button.evaluate(async (element) => {
      const root = element.closest('[data-testid="sticky"]')!;
      const panel = document.querySelector('.ads-popup:not([hidden])')!;
      const gap = () => {
        const [a, b] = [panel.getBoundingClientRect(), element.getBoundingClientRect()];
        return { x: a.right - b.right, y: a.y - b.y };
      };
      const start = { ...gap(), left: element.getBoundingClientRect().x };
      const out = { worst: 0, moved: 0 };
      for (const [selector, by, down] of [
        ['.ads-table-content', 25, 0], ['.ads-table-content', 25, 30], ['.ads-table-sticky-scroll', 20, 0],
        ['.ads-table-sticky-scroll', 20, -30], ['.ads-table-content', -40, 0], ['.ads-table-sticky-scroll', -30, 30]
      ] as const) {
        root.querySelector(selector)!.scrollLeft += by;
        window.scrollBy(0, down);
        await new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
        const now = gap();
        out.worst = Math.max(out.worst, Math.abs(now.x - start.x), Math.abs(now.y - start.y));
        out.moved = Math.max(out.moved, start.left - element.getBoundingClientRect().x);
      }
      return out;
    });
    expect(sideways.moved).toBeGreaterThan(80);
    expect(sideways.worst).toBeLessThan(0.75);
  });

  for (const [direction, query, sign] of [['ltr', '', 1], ['rtl', '&rtl', -1]] as const) {
    test(`sticky: a step in every frame, by the table or by the bar, loses nothing of the way in ${direction} (T25)`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 600 });
      await openCase(page, 'sticky-wide', query);
      const bar = page.locator('.ads-table-sticky-scroll');
      await expect(bar).toBeVisible();
      const places = async () => {
        const read = (locator: Locator) => locator.evaluate((element) => Math.round(element.scrollLeft));
        return { table: await read(area(page)), bar: await read(bar) };
      };
      /** Ten steps, one in each frame, as a fast wheel gives them. */
      const run = (locator: Locator, by: number) =>
        locator.evaluate(async (element, step) => {
          for (let count = 0; count < 10; count++) {
            element.scrollLeft += step;
            await new Promise((done) => requestAnimationFrame(done));
          }
          // The answer of the other one comes in a later frame.
          for (let frame = 0; frame < 4; frame++) await new Promise((done) => requestAnimationFrame(done));
        }, by * sign);
      const at = (left: number) => ({ table: left * sign, bar: left * sign });
      await run(area(page), 10);
      expect.soft(await places(), 'the table leads').toEqual(at(100));
      await area(page).evaluate((element, left) => (element.scrollLeft = left), 100 * sign);
      await expect.poll(places).toEqual(at(100));
      await run(bar, 5);
      expect(await places(), 'the bar leads').toEqual(at(150));
      await run(area(page), -5);
      expect(await places(), 'the table leads back').toEqual(at(100));
      // Away with the bar and back to the very place where the table has put it, and the same the other way round.
      await run(bar, -5);
      expect(await places(), 'the bar leads back').toEqual(at(50));
      await run(bar, 5);
      expect(await places(), 'the bar where the table had put it').toEqual(at(100));
      await run(area(page), 5);
      await run(area(page), -5);
      expect(await places(), 'the table where the bar had put it').toEqual(at(100));
    });
  }

  test('sticky: the bar at the bottom reaches the end of a table that got wider (T25, R1)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 600 });
    await openCase(page, 'resize-sticky');
    await page.getByRole('separator').first().focus();
    for (let press = 0; press < 6; press++) await page.keyboard.press('Shift+ArrowRight');
    const bar = page.locator('.ads-table-sticky-scroll');
    const room = (locator: Locator) => locator.evaluate((element) => element.scrollWidth - element.clientWidth);
    await expect.poll(() => room(area(page))).toBeGreaterThan(150);
    const end = await room(area(page));
    await expect.poll(() => room(bar)).toBe(end);
    await area(page).evaluate((element) => (element.scrollLeft = 5000));
    await expect.poll(() => bar.evaluate((element) => Math.round(element.scrollLeft))).toBe(end);
    expect(await area(page).evaluate((element) => Math.round(element.scrollLeft))).toBe(end);
  });

  test('the resize handle is pressed on its whole width in a header that stays and in fixed columns, beside the funnel (R1)', async ({ page }) => {
    for (const [name, width, size] of [['resize-sticky', 1100, 'large'], ['resize-sticky', 390, 'large'], ['resize-y', 1100, 'large'], ['resize-y', 1100, 'small'], ['resize-fixed', 1100, 'large']] as const) {
      await page.setViewportSize({ width, height: 600 });
      await openCase(page, name, `&size=${size}`);
      const handles = page.getByRole('separator');
      await expect(handles.first()).toBeVisible();
      const covered = () =>
        handles.evaluateAll((all) =>
          all.map((handle) => {
            const { x, y, width, height } = handle.getBoundingClientRect();
            const icon = handle.parentElement!.querySelector('.ads-table-filter-trigger svg')?.getBoundingClientRect();
            return {
              points: [1, width / 2, width - 1].map((left) => document.elementFromPoint(x + left, y + height / 2) === handle),
              overIcon: icon !== undefined && icon.right > x + 0.5
            };
          })
        );
      const free = { points: [true, true, true], overIcon: false };
      await expect.poll(covered, `${name}, ${width} px, ${size}`).toEqual(name === 'resize-fixed' ? [free] : [free, free]);
    }
  });

  test('sticky in a box that scrolls: the header of a wide table stays at the top of the box (T25)', async ({ page }) => {
    for (const width of [390, 1100]) {
      await page.setViewportSize({ width, height: 600 });
      await openCase(page, 'sticky-box');
      await page.locator('#box').evaluate((element) => (element.scrollTop = 500));
      // Inside the border and the padding, by hand (390 px) and by CSS (1100 px) alike.
      const top = Math.round((await rect(page.locator('#box'))).y) + 18;
      await expect.poll(async () => Math.round((await rect(page.locator('thead th').first())).y), String(width)).toBe(top);
    }
  });

  test('sticky: a fixed summary, or a table with its own sticky in an open row, still sticks to the page of a phone (T25, T33)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 600 });
    await openCase(page, 'sticky-total');
    await page.evaluate(() => scrollTo(0, 500));
    await expect.poll(async () => Math.round((await rect(page.locator('thead th').first())).y)).toBe(0);
    await expect.poll(async () => Math.round((await rect(page.locator('.ads-table-summary-fixed-bottom').last())).bottom)).toBe(600);

    await openCase(page, 'sticky-inner');
    await page.evaluate(() => scrollTo(0, 700));
    await expect.poll(async () => Math.round((await rect(inner(page).locator('thead th').first())).y)).toBe(0);
  });

  test('a long value of the filter menu is cut with an ellipsis and tells its text (T9)', async ({ page }) => {
    await openCase(page, 'filter-long');
    await page.getByRole('button', { name: 'Filter menu: Name' }).click();
    const text = page.getByRole('menuitemcheckbox').first().locator('.ads-table-filter-text');
    await expect(text).toHaveCSS('text-overflow', 'ellipsis');
    await expect(text).toHaveAttribute('title', /state register$/);
    expect(await text.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
    // Both edges in one frame: the panel still grows while it opens.
    const room = await text.evaluate((element) => element.closest('.ads-table-filter-dropdown')!.getBoundingClientRect().right - element.getBoundingClientRect().right);
    expect(room).toBeGreaterThanOrEqual(0);
  });

  test('locale.emptyText has the color of the description of Empty', async ({ page }) => {
    await openCase(page, 'empty-text');
    const cell = page.locator('.ads-table-placeholder td');
    const wanted = await cell.evaluate((element) => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--ads-empty-description-color)';
      element.append(probe);
      const { color } = getComputedStyle(probe);
      probe.remove();
      return color;
    });
    await expect(cell).toHaveCSS('color', wanted);
  });

  test('a table as wide as its content keeps the text of no data on one line, and grows with it', async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 700 });
    await openCase(page, 'empty-flex');
    const height = async () => (await rect(page.locator('.ads-table-placeholder-content'))).height;
    await expect(page.locator('.ads-table-placeholder')).toHaveText('Own text');
    await page.waitForTimeout(200);
    expect(await height()).toBe(22);
    await page.getByRole('button', { name: 'Longer' }).click();
    await expect(page.locator('.ads-table-placeholder')).toHaveText(/state register/);
    await page.waitForTimeout(200);
    expect(await height()).toBe(22);
  });

  test('a sortIcon that is a text is seen, in the size of the carets, and the header stays 55 px high', async ({ page }) => {
    await openCase(page, 'sort-icon');
    const icon = page.locator('#own-icon');
    await expect(icon).toHaveCSS('font-size', '12px');
    expect((await rect(icon)).width).toBeGreaterThan(10);
    expect((await rect(page.locator('thead tr'))).height).toBe(55);
  });

  test('right to left the funnel stands beside the carets, not over them', async ({ page }) => {
    for (const query of ['', '&rtl']) {
      await openCase(page, 'icons', query);
      const [funnel, carets] = [await rect(page.locator('.ads-table-filter-trigger')), await rect(page.locator('.ads-table-column-sorter-inner'))];
      expect(query ? carets.x - funnel.right : funnel.x - carets.right, query).toBeGreaterThanOrEqual(4);
    }
  });

  test('the header with a box is 55 px high, and the boxes stand in the middle of the line at any size of the text', async ({ page }) => {
    for (const name of ['boxes', 'radios']) {
      await openCase(page, name);
      expect((await rect(page.locator('thead tr'))).height).toBe(55);
      for (const [size, height] of [[14, 55], [20, 64]]) {
        await page.locator('html').evaluate((element, px) => element.style.setProperty('--ads-table-font-size', `${px}px`), size);
        const row = page.locator('tbody tr').first();
        const measured = await row.evaluate((element) => {
          const box = element.querySelector('input')!.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(element.children[1]);
          const text = range.getBoundingClientRect();
          return { off: Math.abs((box.top + box.bottom - text.top - text.bottom) / 2), height: Math.round(element.getBoundingClientRect().height) };
        });
        expect(measured.off, `${name}, ${size} px`).toBeLessThanOrEqual(1);
        expect(measured.height, `${name}, ${size} px`).toBe(height);
      }
    }
  });

  test('a dir changed on the page turns the shadows of the fixed columns at once', async ({ page }) => {
    await openCase(page, 'scroll-x');
    const side = () => page.locator('thead th').nth(1).evaluate((element) => Math.sign(new DOMMatrix(getComputedStyle(element, '::after').transform).m41));
    await expect.poll(side).toBe(1);
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    await expect.poll(side).toBe(-1);
  });
});
