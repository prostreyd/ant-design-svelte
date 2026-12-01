import { expect, test, type Locator, type Page } from '@playwright/test';

// DatePicker in a real browser (specs/date-picker.md): geometry, the look of the field beside an Input, the focus and the
// keyboard, the panel on the screen, touch. It runs against the lab at `/#date-picker` (e2e/fixtures/DatePickerLab.svelte);
// the logic is in tests/DatePicker*.test.ts.

type Box = { x: number; y: number; width: number; height: number; right: number; bottom: number };
const box = (locator: Locator): Promise<Box> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    const round = (value: number) => Math.round(value * 100) / 100;
    return { x: round(r.x), y: round(r.y), width: round(r.width), height: round(r.height), right: round(r.right), bottom: round(r.bottom) };
  });

const rootOf = (field: Locator) => field.locator('xpath=ancestor::*[contains(concat(" ", normalize-space(@class), " "), " ads-picker ") or contains(concat(" ", normalize-space(@class), " "), " ads-input ")][1]');
const dialog = (page: Page) => page.locator('.ads-popup:not([hidden]) [role="dialog"]');
const cell = (page: Page, name: string) => dialog(page).getByRole('gridcell', { name, exact: true });
const focusedName = (page: Page) => page.evaluate(() => document.activeElement?.getAttribute('aria-label'));

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#date-picker');
  await expect(page.getByTestId('basic')).toBeVisible();
});

test.describe('the field (F5, F8)', () => {
  for (const [size, height] of [['large', 40], ['medium', 32], ['small', 24]] as const) {
    test(`size ${size} is ${height}px high, as an Input of that size`, async ({ page }) => {
      expect((await box(rootOf(page.getByTestId(`size-${size}`)))).height).toBe(height);
      expect((await box(rootOf(page.getByTestId(`input-${size}`)))).height).toBe(height);
    });
  }

  /** What paints the frame of a field. */
  const frame = (field: Locator) =>
    rootOf(field).evaluate((element) => {
      const style = getComputedStyle(element);
      return [style.borderTopColor, style.borderBottomColor, style.borderTopWidth, style.backgroundColor, style.borderTopLeftRadius, style.boxShadow, style.color];
    });

  for (const name of ['medium', 'large', 'small', 'outlined', 'filled', 'borderless', 'underlined', 'error', 'warning', 'disabled']) {
    test(`F8: "${name}" looks as the same Input, at rest, hovered and focused`, async ({ page }) => {
      const prefix = ['medium', 'large', 'small'].includes(name) ? 'size-' : ['error', 'warning'].includes(name) ? 'status-' : name === 'disabled' ? '' : 'variant-';
      const own = page.getByTestId(`${prefix}${name}`);
      const input = page.getByTestId(`input-${name}`);
      await own.scrollIntoViewIfNeeded();
      expect(await frame(own)).toEqual(await frame(input));
      await rootOf(own).hover();
      const hovered = await frame(own);
      await rootOf(input).hover();
      expect(hovered).toEqual(await frame(input));
      if (name === 'disabled') return;
      await page.mouse.move(0, 0);
      await own.focus();
      const focused = await frame(own);
      await input.focus();
      expect(focused).toEqual(await frame(input));
    });
  }

  test('F5: the field keeps its size and its neighbors when a value comes and goes', async ({ page }) => {
    const field = page.getByTestId('basic');
    const before = await box(rootOf(field));
    const after = await box(page.getByTestId('after'));
    await field.click();
    await cell(page, 'December 24, 2026').click();
    await expect(page.getByTestId('value')).toHaveText('2026-12-24');
    expect(await box(rootOf(field))).toEqual(before);
    expect(await box(page.getByTestId('after'))).toEqual(after);
    await rootOf(field).getByRole('button', { name: 'Clear' }).click();
    await expect(page.getByTestId('value')).toHaveText('none');
    await expect(dialog(page)).toBeHidden();
    expect(await box(rootOf(field))).toEqual(before);
  });

  test('C10: in a compact block the field is joined and the panel is not', async ({ page }) => {
    const field = page.getByTestId('compact-day');
    const root = rootOf(field);
    const radius = await root.evaluate((element) => [getComputedStyle(element).borderTopLeftRadius, getComputedStyle(element).borderTopRightRadius]);
    expect(radius).toEqual(['0px', '0px']);
    const block = page.getByTestId('compact');
    const select = await box(block.locator('.ads-select'));
    expect((await box(root)).x).toBeCloseTo(select.right - 1, 1);
    expect((await box(block.getByRole('button', { name: 'Go' }))).x).toBeCloseTo((await box(root)).right - 1, 1);
    await field.click();
    // A button of the panel has all its corners.
    await expect(dialog(page).getByRole('button', { name: 'Today' })).toHaveCSS('border-top-left-radius', '6px');
    await expect(dialog(page).getByRole('button', { name: 'Today' })).toHaveCSS('border-top-right-radius', '6px');
  });
});

test.describe('the panel (P9, F1, F3, F7)', () => {
  test('P9: the sizes of the panel, its header, its cells and its marks', async ({ page }) => {
    await page.getByTestId('basic').click();
    const panel = dialog(page);
    await expect(panel).toBeVisible();
    expect((await box(panel.locator('.ads-picker-panel'))).width).toBe(288);
    expect((await box(panel.locator('.ads-picker-header'))).height).toBe(41);
    const first = cell(page, 'December 1, 2026');
    expect((await box(first)).width).toBeCloseTo(36, 0);
    expect((await box(first)).height).toBeCloseTo(36, 0);
    expect((await box(first.locator('.ads-picker-cell-inner'))).height).toBe(24);
    expect((await box(panel.locator('.ads-picker-footer'))).height).toBe(43);
  });

  test('F1, F3: a press opens it under the field with the focus in the input; a choice closes it', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.click();
    await expect(dialog(page)).toBeVisible();
    await expect(field).toBeFocused();
    const root = await box(rootOf(field));
    const panel = await box(dialog(page));
    expect(panel.y).toBeCloseTo(root.bottom + 4, 0);
    expect(panel.x).toBeCloseTo(root.x, 0);
    await cell(page, 'December 8, 2026').click();
    await expect(dialog(page)).toBeHidden();
    await expect(field).toBeFocused();
    await expect(field).toHaveValue('2026-12-08');
  });

  test('F7: at the bottom of the window the panel opens above', async ({ page }) => {
    const field = page.getByTestId('bottom');
    await field.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await field.click();
    await expect(dialog(page)).toBeVisible();
    const panel = await box(dialog(page));
    expect(panel.bottom).toBeLessThanOrEqual((await box(rootOf(field))).y);
    expect(panel.y).toBeGreaterThanOrEqual(0);
  });

  test('P2: a month and a year chosen in the header lead back to the days, with the panel the same size', async ({ page }) => {
    await page.getByTestId('basic').click();
    const size = await box(dialog(page));
    await dialog(page).getByRole('button', { name: '2026, Choose a year' }).click();
    await cell(page, '2027').click();
    await dialog(page).getByRole('button', { name: 'Dec, Choose a month' }).click();
    expect((await box(dialog(page).locator('.ads-picker-panel'))).width).toBe(288);
    await cell(page, 'March 2027').click();
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('March 2027');
    expect((await box(dialog(page))).width).toBe(size.width);
  });

  test('P3: a week row is filled when chosen', async ({ page }) => {
    await page.getByTestId('week').click();
    const row = dialog(page).locator('.ads-picker-row-selected');
    await expect(row).toHaveCount(1);
    const fill = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.style.backgroundColor = 'var(--ads-picker-selected-bg)';
      document.body.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    });
    await expect(row.locator('.ads-picker-cell').first()).toHaveCSS('background-color', fill);
    await expect(row.locator('.ads-picker-week')).toHaveCSS('background-color', fill);
  });

  for (const [picker, name, written] of [['month', 'March 2026', '2026-03'], ['quarter', 'Q2 2026', '2026-Q2'], ['year', '2024', '2024']] as const) {
    test(`P4: the ${picker} panel chooses and fits its panel`, async ({ page }) => {
      const field = page.getByTestId(picker);
      await field.click();
      const panel = dialog(page).locator('.ads-picker-panel');
      expect((await box(panel)).width).toBe(288);
      expect(await panel.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
      await cell(page, name).click();
      await expect(field).toHaveValue(written);
    });
  }

  test('P7, P8: presets stand beside the panel; needConfirm takes a value on OK', async ({ page }) => {
    const field = page.getByTestId('confirm');
    await field.click();
    const presets = dialog(page).locator('.ads-picker-presets');
    expect((await box(presets)).right).toBeLessThanOrEqual((await box(dialog(page).locator('.ads-picker-panel'))).x + 0.5);
    await expect(dialog(page).locator('.ads-picker-extra')).toHaveText('Holidays are marked');
    await presets.getByRole('button', { name: 'New Year' }).click();
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('January 2027');
    await expect(field).toHaveValue('2027-01-01');
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(field).toHaveValue('2027-01-01');
  });

  test('locale: the Russian panel', async ({ page }) => {
    await page.getByTestId('russian').click();
    await expect(page.getByTestId('russian')).toHaveValue('15 декабря 2026');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('декабрь 2026');
    await expect(dialog(page).locator('thead th').first()).toHaveText('пн');
  });

  test('P6: dates past the limits cannot be pressed', async ({ page }) => {
    const field = page.getByTestId('limits');
    await field.click();
    await cell(page, 'December 5, 2026').click({ force: true });
    await expect(field).toHaveValue('');
    await expect(cell(page, 'December 5, 2026')).toHaveAttribute('aria-disabled', 'true');
  });
});

test.describe('the keyboard in a real browser', () => {
  test('Arrow Down enters the grid, the keys walk it, Enter chooses and returns to the input', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 23, 2026');
    await expect(dialog(page)).toBeVisible();
    await page.keyboard.press('PageDown');
    await expect.poll(() => focusedName(page)).toBe('January 23, 2027');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('January 2027');
    await page.keyboard.press('Enter');
    await expect(field).toBeFocused();
    await expect(dialog(page)).toBeHidden();
    await expect(field).toHaveValue('2027-01-23');
  });

  test('the focused cell has a visible ring', async ({ page }) => {
    await page.getByTestId('basic').focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => focusedName(page)).toBe('December 16, 2026');
    await expect(cell(page, 'December 16, 2026').locator('.ads-picker-cell-inner')).toHaveCSS('outline-style', 'solid');
  });

  test('a month chosen with the keyboard leaves the focus in the grid of days', async ({ page }) => {
    await page.getByTestId('basic').click();
    await dialog(page).getByRole('button', { name: 'Dec, Choose a month' }).focus();
    await page.keyboard.press('Enter');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('2026');
    await cell(page, 'December 2026').focus();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('Enter');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('November 2026');
    await expect.poll(() => page.evaluate(() => Boolean(document.activeElement?.closest('[role="grid"]')))).toBe(true);
    await expect(dialog(page)).toBeVisible();
  });

  test('P6: paging to a limit with the keyboard keeps the panel open', async ({ page }) => {
    await page.getByTestId('limits').click();
    // The limit disables both months beside December: a focused button that becomes disabled must not close the panel.
    await expect(dialog(page).getByRole('button', { name: 'Next month' })).toBeDisabled();
    await dialog(page).getByRole('button', { name: '2026, Choose a year' }).focus();
    await page.keyboard.press('Enter');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('2020-2029');
    await expect.poll(() => page.evaluate(() => Boolean(document.activeElement?.closest('[role="grid"]')))).toBe(true);
    await expect(dialog(page)).toBeVisible();
  });

  test('Escape in the grid returns to the input', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    await page.keyboard.press('Escape');
    await expect(field).toBeFocused();
    await expect(dialog(page)).toBeHidden();
  });

  test('Tab in the input goes to the next element and the panel closes', async ({ page, browserName }) => {
    await page.getByTestId('basic').click();
    await expect(dialog(page)).toBeVisible();
    // WebKit gives a button a Tab stop only with Option.
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(page.getByTestId('after')).toBeFocused();
    await expect(dialog(page)).toBeHidden();
  });

  test('typing a date and Enter takes it', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.click();
    await field.pressSequentially('2027-02-14');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('February 2027');
    await field.press('Enter');
    await expect(page.getByTestId('value')).toHaveText('2027-2-14');
  });

  test('the focus that leaves the field and its panel closes it', async ({ page }) => {
    await page.getByTestId('basic').click();
    await dialog(page).getByRole('button', { name: 'Next month' }).click();
    await expect(dialog(page)).toBeVisible();
    await page.mouse.click(700, 20);
    await expect(dialog(page)).toBeHidden();
  });

  test('right-to-left: the panel mirrors and the left arrow goes forward', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    await page.getByTestId('basic').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    const fifteenth = await box(cell(page, 'December 15, 2026'));
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => focusedName(page)).toBe('December 16, 2026');
    expect((await box(cell(page, 'December 16, 2026'))).x).toBeLessThan(fifteenth.x);
  });
});

test.describe('a time (T1 to T4, A4)', () => {
  const column = (page: Page, name: string) => dialog(page).getByRole('listbox', { name });
  /** How far the selected number of a column is from the top of the column, in px. */
  const offset = (page: Page, name: string) =>
    column(page, name).evaluate((list) => {
      const item = list.querySelector('[aria-selected="true"]') as HTMLElement;
      return Math.round(item.getBoundingClientRect().top - list.getBoundingClientRect().top);
    });

  test('T1: the columns beside the calendar, as high as it, with the chosen numbers at their tops', async ({ page }) => {
    await page.getByTestId('moment').click();
    await expect(dialog(page)).toBeVisible();
    const calendar = await box(dialog(page).locator('.ads-picker-panel'));
    const time = await box(dialog(page).locator('.ads-picker-time'));
    expect(time.x).toBeCloseTo(calendar.right, 0);
    expect(time.height).toBeCloseTo(calendar.height, 0);
    for (const name of ['Hour', 'Minute', 'Second']) {
      const own = await box(column(page, name));
      expect(own.width).toBeCloseTo(56, 0);
      expect(own.height).toBeCloseTo(262, 0);
      await expect.poll(() => offset(page, name)).toBe(0);
    }
    // The footer spans the calendar and the time.
    expect((await box(dialog(page).locator('.ads-picker-footer'))).width).toBeCloseTo(calendar.width + time.width, 0);
  });

  test('T1: the last number of a column can stand at its top', async ({ page }) => {
    await page.getByTestId('moment').click();
    await column(page, 'Hour').getByRole('option', { name: '23', exact: true }).click();
    await expect.poll(() => offset(page, 'Hour')).toBe(0);
    await expect(page.getByTestId('moment')).toHaveValue('2026-12-15 23:30:45');
  });

  test('T3, T4: a date and a time wait for OK; the panel keeps its size', async ({ page }) => {
    const field = page.getByTestId('twelve');
    await field.click();
    const size = await box(dialog(page));
    await cell(page, 'December 24, 2026').click();
    await column(page, 'AM or PM').getByRole('option', { name: 'PM' }).click();
    await column(page, 'Hour').getByRole('option', { name: '07', exact: true }).click();
    await column(page, 'Minute').getByRole('option', { name: '45', exact: true }).click();
    await expect(field).toHaveValue('2026-12-24 07:45 pm');
    expect(await box(dialog(page))).toEqual(size);
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(dialog(page)).toBeHidden();
    await expect(field).toHaveValue('2026-12-24 07:45 pm');
  });

  test('A4: the arrows walk a column and cross to the next, the focused number stays in view', async ({ page }) => {
    await page.getByTestId('moment').click();
    const hours = column(page, 'Hour');
    await hours.getByRole('option', { name: '14', exact: true }).focus();
    await page.keyboard.press('End');
    await expect(hours.getByRole('option', { name: '23', exact: true })).toBeFocused();
    expect(await hours.evaluate((list) => {
      const item = document.activeElement!.getBoundingClientRect();
      const own = list.getBoundingClientRect();
      return item.top >= own.top - 1 && item.bottom <= own.bottom + 1;
    })).toBe(true);
    await page.keyboard.press('ArrowRight');
    await expect(column(page, 'Minute').getByRole('option', { name: '30', exact: true })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(dialog(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('moment')).toBeFocused();
  });

  test('on a narrow screen the columns stand under the calendar and nothing leaves the screen', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    const field = page.getByTestId('moment');
    await field.scrollIntoViewIfNeeded();
    await field.click();
    await expect(dialog(page)).toBeVisible();
    const panel = await box(dialog(page));
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.right).toBeLessThanOrEqual(360);
    expect((await box(dialog(page).locator('.ads-picker-time'))).y).toBeGreaterThanOrEqual((await box(dialog(page).locator('.ads-picker-panel'))).bottom - 1);
  });
});

test.describe('several dates (M1, M2)', () => {
  const tagsOf = (field: Locator) => rootOf(field).locator('.ads-picker-tag:not([data-ads-hidden]):not([data-ads-rest])');

  for (const [testid, height] of [['several', 32], ['several-large', 40], ['several-small', 24]] as const) {
    test(`a row of tags keeps the height of the size (${height}px)`, async ({ page }) => {
      const field = page.getByTestId(testid);
      expect((await box(rootOf(field))).height).toBe(height);
      expect((await box(tagsOf(field).first())).height).toBe(height - 8);
    });
  }

  test('the field grows only by wrapped rows; typing and opening do not change it', async ({ page }) => {
    const field = page.getByTestId('several');
    await field.scrollIntoViewIfNeeded();
    const one = await box(rootOf(field));
    await field.click();
    expect((await box(rootOf(field))).height).toBe(one.height);
    await field.pressSequentially('2026');
    expect((await box(rootOf(field))).height).toBe(one.height);
    await field.fill('');
    for (const name of ['December 8, 2026', 'December 16, 2026', 'December 24, 2026']) await cell(page, name).click();
    await expect(tagsOf(field)).toHaveCount(4);
    const grown = await box(rootOf(field));
    // Rows of 24px with 4px between them.
    expect((grown.height - one.height) % 28).toBe(0);
    expect(grown.height).toBeGreaterThan(one.height);
    // The panel follows the field that grew.
    await expect.poll(async () => (await box(dialog(page))).y).toBeCloseTo(grown.bottom + 4, 0);
    await rootOf(field).getByRole('button', { name: 'Remove 2026-12-08' }).click();
    await expect(tagsOf(field)).toHaveCount(3);
    await expect(field).toBeFocused();
    await expect(dialog(page)).toBeVisible();
  });

  test('responsive: one row that shows as many tags as fit, inside the field', async ({ page }) => {
    const field = page.getByTestId('row');
    await field.scrollIntoViewIfNeeded();
    const root = rootOf(field);
    expect((await box(root)).height).toBe(32);
    const shown = await tagsOf(field).count();
    expect(shown).toBeGreaterThan(0);
    expect(shown).toBeLessThan(6);
    await expect(root.locator('[data-ads-rest]')).toHaveText(`+ ${6 - shown} ...`);
    const end = (await box(root)).right;
    for (const part of await root.locator('.ads-picker-tag:not([data-ads-hidden]), .ads-picker-search').all()) {
      expect((await box(part)).right).toBeLessThanOrEqual(end);
    }
    await field.click();
    await field.pressSequentially('2026-12-3');
    await expect.poll(() => tagsOf(field).count()).toBeLessThanOrEqual(shown);
    expect((await box(root)).height).toBe(32);
  });
});

test.describe('a phone', () => {
  test.use({ hasTouch: true });

  test('the panel fits a narrow screen and a tap chooses', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    const field = page.getByTestId('confirm');
    await field.scrollIntoViewIfNeeded();
    await field.tap();
    await expect(dialog(page)).toBeVisible();
    const panel = await box(dialog(page));
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.right).toBeLessThanOrEqual(360);
    await cell(page, 'December 24, 2026').tap();
    await dialog(page).getByRole('button', { name: 'OK' }).tap();
    await expect(field).toHaveValue('2026-12-24');
  });
});
