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

  test('F8: a field of its own width shows the whole text: with a time, with 12 hours, with long names, in a range', async ({ page }) => {
    const cut = await page
      .getByTestId('own-width')
      .locator('.ads-picker-input')
      .evaluateAll((inputs) =>
        (inputs as HTMLInputElement[]).filter((input) => input.scrollWidth > input.clientWidth).map((input) => `${input.value}: ${input.scrollWidth} in ${input.clientWidth}`)
      );
    expect(cut).toEqual([]);
  });

  test('F8: a field that shows only the date keeps its width', async ({ page }) => {
    const sizes = await page.locator('[data-testid="plain"], [data-testid="plain-range"] input').evaluateAll((inputs) => (inputs as HTMLInputElement[]).map((input) => input.size));
    expect(sizes).toEqual([12, 12, 12]);
  });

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
    await cell(page, 'Mar 2027').click();
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('March 2027');
    expect((await box(dialog(page))).width).toBe(size.width);
  });

  /** Two clicks of one series, with a pause between them: what stands under the pointer may change after the first. */
  async function doubleClick(page: Page, target: Locator, pause: number): Promise<void> {
    const at = await box(target);
    await page.mouse.move(at.x + at.width / 2, at.y + at.height / 2);
    await page.mouse.down();
    await page.mouse.up();
    await page.waitForTimeout(pause);
    await page.mouse.down({ clickCount: 2 });
    await page.mouse.up({ clickCount: 2 });
  }

  for (const pause of [0, 120]) {
    test(`P2: a double click on a month or a year opens it and chooses nothing in it (${pause} ms)`, async ({ page }) => {
      await page.getByTestId('basic').click();
      await dialog(page).getByRole('button', { name: 'Dec, Choose a month' }).click();
      await doubleClick(page, cell(page, 'May 2026'), pause);
      await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('May 2026');
      await expect(page.getByTestId('value')).toHaveText('none');
      // The next single press is a choice again.
      await cell(page, 'May 6, 2026').click();
      await expect(page.getByTestId('value')).toHaveText('2026-5-6');

      await page.getByTestId('month').click();
      await dialog(page).getByRole('button', { name: '2026, Choose a year' }).click();
      await doubleClick(page, cell(page, '2024'), pause);
      await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('2024');
      await expect(page.getByTestId('month')).toHaveValue('');
    });

    test(`R2: a double click on a day beside the month chooses that day alone (${pause} ms)`, async ({ page }) => {
      const [start, end] = [page.getByTestId('stay').getByRole('combobox').first(), page.getByTestId('stay').getByRole('combobox').last()];
      await start.click();
      await doubleClick(page, cell(page, 'November 30, 2026').first(), pause);
      await expect(start).toHaveValue('2026-11-30');
      await expect(end).toHaveValue('');
      await expect(end).toBeFocused();
      await expect(dialog(page)).toBeVisible();
      await expect(page.getByTestId('stay-value')).toHaveText('none');
    });
  }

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

  for (const [picker, name, written] of [['month', 'Mar 2026', '2026-03'], ['quarter', 'Q2 2026', '2026-Q2'], ['year', '2024', '2024']] as const) {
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

  for (const id of ['basic', 'stay']) {
    for (const way of ['focus', 'click'] as const) {
      test(`${id}: after a ${way} on the field the cell the arrows focus has a visible ring`, async ({ page }) => {
        // The attribute stands on the input of a DatePicker and on the group of a DateRangePicker.
        await page.locator(`input[data-testid="${id}"], [data-testid="${id}"] input`).first()[way]();
        await page.keyboard.press('ArrowDown');
        await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
        const ring = (name: string) => cell(page, name).locator('.ads-picker-cell-inner');
        await expect(ring('December 15, 2026')).toHaveCSS('outline-style', 'solid');
        await page.keyboard.press('ArrowRight');
        await expect.poll(() => focusedName(page)).toBe('December 16, 2026');
        await expect(ring('December 16, 2026')).toHaveCSS('outline-style', 'solid');
        await expect(ring('December 15, 2026')).toHaveCSS('outline-style', 'none');
      });
    }
  }

  test('a button of the head that is gone after a key gives the ring to the cell that takes the focus', async ({ page }) => {
    await page.getByTestId('basic').click();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    for (let step = 0; step < 6 && (await focusedName(page)) !== 'Dec, Choose a month'; step++) await page.keyboard.press('Shift+Tab');
    await expect.poll(() => focusedName(page)).toBe('Dec, Choose a month');
    await page.keyboard.press('Enter');
    await expect(dialog(page).locator('[role="gridcell"]:focus .ads-picker-cell-inner')).toHaveCSS('outline-style', 'solid');
  });

  test('P1: in the chosen week the ring of the focused day has the color of its text, not of the filled row', async ({ page }) => {
    await page.getByTestId('week').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    const day = cell(page, 'December 15, 2026');
    const inner = day.locator('.ads-picker-cell-inner');
    await expect(inner).toHaveCSS('outline-style', 'solid');
    const colors = () =>
      day.evaluate((element) => {
        const text = getComputedStyle(element.querySelector('.ads-picker-cell-inner')!);
        return { ring: text.outlineColor, text: text.color, row: getComputedStyle(element).backgroundColor };
      });
    await expect.poll(async () => ((now) => now.ring === now.text)(await colors())).toBe(true);
    const { ring, row } = await colors();
    expect(ring).not.toBe(row);
    // In a week that is not chosen the ring is the usual one.
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 22, 2026');
    await expect(cell(page, 'December 22, 2026').locator('.ads-picker-cell-inner')).not.toHaveCSS('outline-color', ring);
  });

  test('a month chosen with the keyboard leaves the focus in the grid of days', async ({ page }) => {
    await page.getByTestId('basic').click();
    await dialog(page).getByRole('button', { name: 'Dec, Choose a month' }).focus();
    await page.keyboard.press('Enter');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('2026');
    await cell(page, 'Dec 2026').focus();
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

  test('F2: Shift+Tab out of the panel takes a typed date; Escape drops it', async ({ page }) => {
    const field = page.getByTestId('basic');
    const enter = async (text: string) => {
      await field.click();
      await field.fill(text);
      await page.keyboard.press('ArrowDown');
      await expect.poll(() => page.evaluate(() => document.activeElement?.getAttribute('role'))).toBe('gridcell');
    };
    await enter('2026-12-20');
    for (let step = 0; step < 8 && (await dialog(page).isVisible()); step++) await page.keyboard.press('Shift+Tab');
    await expect(dialog(page)).toBeHidden();
    await expect(field).toHaveValue('2026-12-20');
    await expect(page.getByTestId('value')).toHaveText('2026-12-20');
    await enter('2026-12-22');
    await page.keyboard.press('Escape');
    await expect(field).toHaveValue('2026-12-20');
    await expect(page.getByTestId('value')).toHaveText('2026-12-20');
  });

  test('typing a date and Enter takes it', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.click();
    await field.pressSequentially('2027-02-14');
    await expect(dialog(page).getByRole('grid')).toHaveAccessibleName('February 2027');
    await field.press('Enter');
    await expect(page.getByTestId('value')).toHaveText('2027-2-14');
  });

  test('typing a date and a time and pressing OK takes them', async ({ page }) => {
    const field = page.getByTestId('moment');
    await field.click();
    await field.fill('2027-03-04 08:15:30');
    const ok = dialog(page).getByRole('button', { name: 'OK' });
    await expect(ok).toBeEnabled();
    await ok.click();
    await expect(field).toHaveValue('2027-03-04 08:15:30');
    await expect(dialog(page)).toBeHidden();
    await expect(field).toBeFocused();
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

  test('T1: the columns stand at the chosen time each time the panel opens, not only the first one', async ({ page }) => {
    for (let opening = 1; opening <= 3; opening++) {
      await page.getByTestId('moment').click();
      for (const name of ['Hour', 'Minute', 'Second']) await expect.poll(() => offset(page, name), { message: `${name}, opening ${opening}` }).toBe(0);
      await page.keyboard.press('Escape');
      await expect(dialog(page)).toBeHidden();
    }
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

  test('T1: AM and PM both stay in view, whichever is chosen', async ({ page }) => {
    await page.getByTestId('twelve').click();
    await column(page, 'AM or PM').getByRole('option', { name: 'PM' }).click();
    await expect(column(page, 'AM or PM').getByRole('option', { name: 'PM' })).toHaveAttribute('aria-selected', 'true');
    await page.waitForTimeout(300);
    const states = await column(page, 'AM or PM').evaluate((own) => {
      const frame = own.getBoundingClientRect();
      return { top: own.scrollTop, inView: Array.from(own.querySelectorAll('[role="option"]')).map((item) => item.getBoundingClientRect().top >= frame.top - 0.5 && item.getBoundingClientRect().bottom <= frame.bottom + 0.5) };
    });
    expect(states).toEqual({ top: 0, inView: [true, true] });
  });

  test('A4: Tab stops once in every column, on the chosen number', async ({ page }) => {
    await page.getByTestId('moment').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    const stops: string[] = [];
    for (let step = 0; step < 4; step++) {
      await page.keyboard.press('Tab');
      stops.push(
        await page.evaluate(() => {
          const element = document.activeElement as HTMLElement;
          return `${element.closest('[role="listbox"]')?.getAttribute('aria-label') ?? ''} ${element.getAttribute('role') ?? element.tagName} ${element.textContent?.trim()}`;
        })
      );
    }
    expect(stops.slice(0, 3)).toEqual(['Hour option 14', 'Minute option 30', 'Second option 45']);
    // After the columns the foot.
    expect(stops[3]).toMatch(/BUTTON Now/);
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

test.describe('the range (R1 to R5)', () => {
  const inputs = (page: Page, id: string) => rootOf(page.getByTestId(id).locator('input').first()).locator('input');
  const grids = (page: Page) => dialog(page).locator('[role="grid"]');
  /** The cell of a date in its own month, not the grey one beside the other month. */
  const own = (page: Page, name: string) => dialog(page).locator(`.ads-picker-cell-in-view[aria-label="${name}"]`);

  test('R1: the field is as high as the others, with a line under the end that is asked', async ({ page }) => {
    for (const [id, height] of [['range-large', 40], ['fortnight', 32], ['range-small', 24]] as const) {
      expect((await box(page.getByTestId(id))).height).toBe(height);
    }
    const field = page.getByTestId('fortnight');
    await field.scrollIntoViewIfNeeded();
    const [start, end] = [inputs(page, 'fortnight').first(), inputs(page, 'fortnight').last()];
    await start.click();
    const line = (input: Locator) =>
      input.evaluate((element) => {
        const holder = element.parentElement as HTMLElement;
        const style = getComputedStyle(holder, '::after');
        return { content: style.content, height: style.height, bottom: holder.getBoundingClientRect().bottom - parseFloat(style.bottom) };
      });
    const frame = await box(field);
    const underline = await line(start);
    expect(underline.height).toBe('2px');
    // It lies on the lower border of the field.
    expect(underline.bottom).toBeCloseTo(frame.bottom, 0);
    expect((await line(end)).content).toBe('none');
    await end.click();
    expect((await line(end)).height).toBe('2px');
    expect((await line(start)).content).toBe('none');
    expect(await box(field)).toEqual(frame);
  });

  test('R1: two months side by side, each 288px; on a phone one', async ({ page }) => {
    const [start] = [inputs(page, 'stay').first()];
    await start.click();
    await expect(grids(page)).toHaveCount(2);
    const panels = dialog(page).locator('.ads-picker-panel');
    const [first, second] = [await box(panels.first()), await box(panels.last())];
    expect([first.width, second.width]).toEqual([288, 288]);
    expect(second.x).toBeCloseTo(first.right, 0);
    expect(second.y).toBe(first.y);
    await page.keyboard.press('Escape');
    await page.setViewportSize({ width: 380, height: 800 });
    await start.click();
    await expect(grids(page)).toHaveCount(1);
    const panel = await box(dialog(page));
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.right).toBeLessThanOrEqual(380);
  });

  test('F7, R1: at the side of the window the panel stays inside it, with one calendar where two have no room', async ({ page }) => {
    const field = page.getByTestId('fortnight');
    const start = inputs(page, 'fortnight').first();
    // The first opening, then openings of a panel that is there already: it must not be drawn at the wrong place for a frame.
    for (const width of [640, 800, 1000, 800]) {
      await page.setViewportSize({ width, height: 800 });
      await field.evaluate((element) => ((element.parentElement as HTMLElement).style.marginInlineStart = 'calc(100vw - 360px)'));
      await start.scrollIntoViewIfNeeded();
      // Where the panel stands in every frame from the press on.
      await page.evaluate(() => {
        const seen: Array<[number, number]> = [];
        (window as unknown as { __places: Array<[number, number]> }).__places = seen;
        let frames = 0;
        const look = () => {
          const panel = document.querySelector('.ads-popup:not([hidden]) [role="dialog"]');
          if (panel) {
            const r = panel.getBoundingClientRect();
            seen.push([Math.round(r.left), Math.round(r.right)]);
          }
          if (++frames < 30) requestAnimationFrame(look);
        };
        requestAnimationFrame(look);
      });
      await start.click();
      await expect(grids(page)).toHaveCount(2);
      const places = () => page.evaluate(() => (window as unknown as { __places: Array<[number, number]> }).__places);
      await expect.poll(async () => (await places()).length, `${width}`).toBeGreaterThan(5);
      const room = await page.evaluate(() => document.documentElement.clientWidth);
      expect((await places()).filter(([left, right]) => left < 0 || right > room), `${width}`).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(dialog(page)).toBeHidden();
    }
    // With quick choices the room for two calendars ends earlier.
    await page.setViewportSize({ width: 700, height: 800 });
    const season = inputs(page, 'season').first();
    await season.scrollIntoViewIfNeeded();
    await season.click();
    await expect(grids(page)).toHaveCount(1);
    const panel = await box(dialog(page));
    expect(panel.right).toBeLessThanOrEqual(700);
  });

  test('R2, R5: the start, then the end, with the range shaded; the field and its neighbors do not move', async ({ page }) => {
    const [start, end] = [inputs(page, 'stay').first(), inputs(page, 'stay').last()];
    await start.scrollIntoViewIfNeeded();
    const frame = await box(page.getByTestId('stay'));
    await start.click();
    await own(page, 'December 24, 2026').click();
    await expect(end).toBeFocused();
    await expect(dialog(page)).toHaveAttribute('aria-label', 'Choose end date');
    await own(page, 'January 5, 2027').hover();
    const band = (name: string) => own(page, name).evaluate((element) => getComputedStyle(element, '::before').content !== 'none');
    await expect.poll(() => band('December 28, 2026')).toBe(true);
    expect(await band('December 20, 2026')).toBe(false);
    // The band leaves the chosen start without a gap.
    expect(await band('December 24, 2026')).toBe(true);
    await expect(page.getByTestId('stay-value')).toHaveText('none');
    await own(page, 'January 5, 2027').click();
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-24 / 2027-1-5');
    await expect(dialog(page)).toBeHidden();
    await expect(end).toBeFocused();
    await expect(start).toHaveValue('2026-12-24');
    expect(await box(page.getByTestId('stay'))).toEqual(frame);
    await start.click();
    await expect.poll(() => band('December 28, 2026')).toBe(true);
    expect(await band('December 20, 2026')).toBe(false);
  });

  test('A: the keyboard: down to the grid, across the months, and back to the input after each end', async ({ page }) => {
    const [start, end] = [inputs(page, 'stay').first(), inputs(page, 'stay').last()];
    await start.focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    await page.keyboard.press('Enter');
    await expect(end).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('December 15, 2026');
    for (let week = 0; week < 3; week++) await page.keyboard.press('ArrowDown');
    await expect.poll(() => focusedName(page)).toBe('January 5, 2027');
    await expect(grids(page).last().locator(':focus')).toHaveCount(1);
    await page.keyboard.press('Space');
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-15 / 2027-1-5');
    await expect(dialog(page)).toBeHidden();
    await expect(end).toBeFocused();
  });

  test('A: Tab goes from the start to the end with the panel open, then past the field with it closed', async ({ page }) => {
    const [start, end] = [inputs(page, 'fortnight').first(), inputs(page, 'fortnight').last()];
    await start.click();
    await expect(dialog(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(end).toBeFocused();
    await expect(dialog(page)).toBeVisible();
    await page.keyboard.press('Shift+Tab');
    await expect(start).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(dialog(page)).toBeHidden();
    // The focus goes on in the field (its clear button) or past it, never into the panel.
    expect(await page.evaluate(() => document.activeElement?.closest('.ads-popup'))).toBeNull();
    await expect(start).not.toBeFocused();
    await expect(end).not.toBeFocused();
  });

  test('R4: a press outside after one end restores the value', async ({ page }) => {
    const start = inputs(page, 'stay').first();
    await start.click();
    await own(page, 'December 24, 2026').click();
    await page.getByTestId('before').click();
    await expect(dialog(page)).toBeHidden();
    await expect(start).toHaveValue('');
    await expect(page.getByTestId('stay-value')).toHaveText('none');
  });

  test('R3, R4: no wrong range stays after the focus leaves: ends out of order swap, one kept from before comes back', async ({ page }) => {
    const [start, end] = [inputs(page, 'stay').first(), inputs(page, 'stay').last()];
    await start.click();
    await start.fill('2026-12-20');
    await end.click();
    await end.fill('2026-12-10');
    await page.getByTestId('before').click();
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-10 / 2026-12-20');
    await expect(start).toHaveValue('2026-12-10');
    await expect(end).toHaveValue('2026-12-20');
    // Now a range is there: an end typed before its start is not kept.
    await end.click();
    await end.fill('2026-12-05');
    await page.getByTestId('before').click();
    await expect(dialog(page)).toBeHidden();
    await expect(start).toHaveValue('2026-12-10');
    await expect(end).toHaveValue('2026-12-20');
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-10 / 2026-12-20');
  });

  test('F2: Shift+Tab out of the panel takes the typed end', async ({ page }) => {
    const inputs = page.getByTestId('stay').locator('input');
    await inputs.first().click();
    await cell(page, 'December 10, 2026').click();
    await cell(page, 'December 12, 2026').click();
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-10 / 2026-12-12');
    await inputs.last().click();
    await inputs.last().fill('2026-12-20');
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => page.evaluate(() => document.activeElement?.getAttribute('role'))).toBe('gridcell');
    for (let step = 0; step < 16 && (await dialog(page).isVisible()); step++) await page.keyboard.press('Shift+Tab');
    await expect(dialog(page)).toBeHidden();
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-10 / 2026-12-20');
  });

  test('F2: a press outside takes the typed ends', async ({ page }) => {
    const [start, end] = [inputs(page, 'stay').first(), inputs(page, 'stay').last()];
    await start.click();
    await start.fill('2026-12-02');
    await end.click();
    await end.fill('2026-12-09');
    await page.getByTestId('before').click();
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-2 / 2026-12-9');
    await expect(dialog(page)).toBeHidden();
  });

  test('P7, T: with a time each end waits for OK, and the foot stays in the panel', async ({ page }) => {
    const [start, end] = [inputs(page, 'shift').first(), inputs(page, 'shift').last()];
    await page.setViewportSize({ width: 1200, height: 800 });
    await start.scrollIntoViewIfNeeded();
    await start.click();
    await expect(grids(page)).toHaveCount(2);
    await expect(dialog(page).getByRole('listbox', { name: 'Hour' })).toBeVisible();
    const ok = dialog(page).getByRole('button', { name: 'OK' });
    const [panel, button] = [await box(dialog(page)), await box(ok)];
    expect(button.right).toBeLessThanOrEqual(panel.right);
    expect(panel.right).toBeLessThanOrEqual(1200);
    await dialog(page).getByRole('listbox', { name: 'Hour' }).getByRole('option', { name: '08', exact: true }).click();
    await ok.click();
    await expect(end).toBeFocused();
    await ok.click();
    await expect(dialog(page)).toBeHidden();
    await expect(start).toHaveValue('2026-12-10 08:00:00');
  });

  test('P8: a quick choice beside two month panels gives both ends', async ({ page }) => {
    const [start, end] = [inputs(page, 'season').first(), inputs(page, 'season').last()];
    await start.scrollIntoViewIfNeeded();
    await start.click();
    await expect(grids(page)).toHaveCount(2);
    await dialog(page).getByRole('button', { name: 'Winter' }).click();
    await expect(start).toHaveValue('2026-12');
    await expect(end).toHaveValue('2027-02');
    await expect(dialog(page)).toBeHidden();
  });

  test('right to left: the second month stands on the left and the separator points back', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    const start = inputs(page, 'fortnight').first();
    await start.scrollIntoViewIfNeeded();
    await start.click();
    const panels = dialog(page).locator('.ads-picker-panel');
    expect((await box(panels.last())).x).toBeLessThan((await box(panels.first())).x);
    expect((await box(start)).x).toBeGreaterThan((await box(inputs(page, 'fortnight').last())).x);
    await expect(rootOf(start).locator('.ads-picker-separator')).toHaveCSS('transform', 'matrix(-1, 0, 0, 1, 0, 0)');
  });
});

test.describe('touch', () => {
  test.use({ hasTouch: true });

  test('R2: two taps make a range', async ({ page }) => {
    await page.setViewportSize({ width: 380, height: 800 });
    const input = page.getByTestId('stay').locator('input').first();
    await input.scrollIntoViewIfNeeded();
    await input.tap();
    const own = (name: string) => dialog(page).locator(`.ads-picker-cell-in-view[aria-label="${name}"]`);
    await own('December 8, 2026').tap();
    await own('December 12, 2026').tap();
    await expect(page.getByTestId('stay-value')).toHaveText('2026-12-8 / 2026-12-12');
    await expect(dialog(page)).toBeHidden();
  });
});

test.describe('a low screen', () => {
  const at = async (page: Page, width: number, height: number, opener?: string) => {
    await page.setViewportSize({ width, height });
    await page.goto('/#date-picker-low');
    await page.reload();
    if (opener) await page.getByRole('button', { name: opener }).click();
  };
  const sides = (one: Locator) => one.evaluate((element) => {
    const { top, bottom } = element.getBoundingClientRect();
    return { top: Math.round(top), bottom: Math.round(bottom) };
  });

  test('P8: in a drawer the panel stays beside the field, its foot is in sight and what is above scrolls', async ({ page }) => {
    await at(page, 320, 568, 'Open the drawer');
    const input = page.getByRole('combobox', { name: 'drawer with a time' });
    await input.click();
    const panel = dialog(page).locator('.ads-picker-popup');
    await expect.poll(async () => (await sides(panel)).bottom).toBe(560);
    expect((await sides(panel)).top).toBeGreaterThan((await sides(input)).bottom);
    await expect(dialog(page).getByRole('button', { name: 'Now' })).toBeInViewport({ ratio: 1 });
    // The last hour is reached by the wheel and by the keys alike.
    await dialog(page).getByRole('grid').hover();
    await page.mouse.wheel(0, 400);
    const row = dialog(page).locator('.ads-picker-body-row');
    await expect.poll(() => row.evaluate((element) => Math.round(element.scrollHeight - element.clientHeight - element.scrollTop))).toBe(0);
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await expect(dialog(page).getByRole('gridcell', { name: 'June 15, 2026' })).toBeFocused();
    const seen = async () => {
      const cell = await sides(page.locator(':focus'));
      const area = await sides(row);
      return cell.top >= area.top && cell.bottom <= area.bottom;
    };
    expect(await seen()).toBe(true);
    for (let week = 0; week < 2; week++) await page.keyboard.press('ArrowDown');
    await expect(dialog(page).getByRole('gridcell', { name: 'June 29, 2026' })).toBeFocused();
    expect(await seen()).toBe(true);
  });

  for (const [name, field, bottom] of [
    ['a range', 'modal range', undefined],
    ['a date with a time', 'modal with a time', 'Now'],
    ['a time', 'modal clock', 'Now']
  ] as const) {
    test(`P8: in a modal with no room on either side the panel goes over the field and is seen whole: ${name}`, async ({ page }) => {
      await at(page, 844, 390, 'Open the modal');
      await page.getByRole('combobox', { name: field, exact: true }).click();
      const panel = dialog(page).locator('.ads-picker-popup');
      await expect(panel).toBeInViewport({ ratio: 1 });
      const { top, bottom: end } = await sides(panel);
      expect(top).toBeGreaterThanOrEqual(8);
      expect(end).toBeLessThanOrEqual(382);
      expect(await panel.locator('.ads-picker-body-row').evaluate((row) => row.scrollHeight - row.clientHeight)).toBe(0);
      if (bottom) await expect(dialog(page).getByRole('button', { name: bottom })).toBeInViewport({ ratio: 1 });
    });
  }

  test('P8: a panel made lower while its box scrolls turns to the other side when the whole of it fits there', async ({ page }) => {
    await at(page, 1000, 800, 'Open the box');
    const input = page.getByRole('combobox', { name: 'boxed with a time' });
    const box = page.getByTestId('box');
    await box.evaluate((element) => (element.scrollTop = 520));
    await input.click();
    const panel = dialog(page).locator('.ads-picker-popup');
    await expect.poll(async () => (await sides(panel)).top).toBeGreaterThan((await sides(input)).bottom);
    const { top, bottom } = await sides(panel);
    // By small steps, as a wheel does, to a place with 270 px below the field: at each the panel could be made a little lower.
    for (let step = 0; step < 19; step++) {
      await box.evaluate((element) => (element.scrollTop -= 6));
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    }
    await expect.poll(async () => (await sides(panel)).bottom).toBeLessThan((await sides(input)).top);
    const turned = await sides(panel);
    expect(turned.bottom - turned.top).toBe(bottom - top);
  });

  test('P8: the next opening finds the room there is then: a screen turned upright shows the whole panel', async ({ page }) => {
    await at(page, 844, 390, 'Open the modal');
    const input = page.getByRole('combobox', { name: 'modal date', exact: true });
    const row = dialog(page).locator('.ads-picker-body-row');
    const hidden = () => row.evaluate((element) => element.scrollHeight - element.clientHeight);
    await input.click();
    await expect.poll(hidden).toBeGreaterThan(0);
    await page.keyboard.press('Escape');
    await expect(dialog(page)).toHaveCount(0);
    await page.setViewportSize({ width: 844, height: 1000 });
    await input.click();
    await expect.poll(hidden).toBe(0);
    // The same while it is open.
    await page.setViewportSize({ width: 844, height: 390 });
    await expect.poll(hidden).toBeGreaterThan(0);
    await page.setViewportSize({ width: 844, height: 1000 });
    await expect.poll(hidden).toBe(0);
  });

  test('P8: on the page, which scrolls, the panel keeps its height', async ({ page }) => {
    await at(page, 320, 568);
    await page.getByRole('combobox', { name: 'page' }).click();
    const panel = dialog(page).locator('.ads-picker-popup');
    await expect.poll(async () => (await sides(panel)).bottom).toBeGreaterThan(600);
    expect(await panel.locator('.ads-picker-body-row').evaluate((row) => row.scrollHeight - row.clientHeight)).toBe(0);
  });

  for (const width of [320, 1100]) {
    test(`P7: a long name of a quick choice is read whole at ${width}px`, async ({ page }) => {
      await at(page, width, 800);
      await page.getByRole('combobox', { name: 'page' }).click();
      const names = dialog(page).locator('.ads-picker-preset');
      await expect(names).toHaveText(['Today', 'The end of the financial year of the company']);
      expect(await names.evaluateAll((all) => all.map((one) => [one.scrollWidth > one.clientWidth, one.scrollHeight > one.clientHeight]))).toEqual([
        [false, false],
        [false, false]
      ]);
    });
  }
});

test.describe('little room and long texts', () => {
  test.beforeEach(async ({ page }) => {
    // Another hash alone does not load the page again.
    await page.goto('/#date-picker-tight');
    await page.reload();
    await expect(page.getByTestId('presets')).toBeVisible();
  });

  /** What goes out of the panel that is open, or out of the window at its side. */
  const outside = (page: Page) =>
    dialog(page).locator('.ads-picker-popup').evaluate((popup) => {
      const edge = popup.getBoundingClientRect();
      const out = [...popup.querySelectorAll('*')]
        // A column of a time and the list of quick choices scroll; the text of a button or a cell is cut by its box.
        .filter((one) => !one.closest('.ads-picker-time-column, .ads-picker-sr, .ads-picker-presets > *, .ads-picker-header-button > *, .ads-picker-cell-inner > *'))
        .filter((one) => {
          const r = one.getBoundingClientRect();
          return r.width > 0 && (r.right > edge.right + 1 || r.left < edge.left - 1 || r.bottom > edge.bottom + 1);
        })
        .map((one) => one.className);
      if (edge.right > innerWidth + 1 || edge.left < -1) out.push('the panel');
      if (document.documentElement.scrollWidth > innerWidth) out.push('the page');
      return out;
    });

  test('F8: a long text beside the date is cut: every part stays inside and the date keeps room', async ({ page }) => {
    const faults = await page.getByTestId('long').evaluate((list) => {
      const out: string[] = [];
      for (const root of list.children) {
        const name = root.getAttribute('aria-label') ?? root.querySelector('input')!.getAttribute('aria-label');
        const edge = root.getBoundingClientRect();
        if (edge.width > 260.5) out.push(`${name}: ${edge.width}px wide`);
        for (const room of root.querySelectorAll('.ads-picker-values, .ads-picker > .ads-picker-input, .ads-picker-end')) {
          const { width } = room.getBoundingClientRect();
          if (width < 67) out.push(`${name}: ${width}px for the date`);
        }
        for (const part of root.querySelectorAll('.ads-picker-prefix, .ads-picker-suffix, .ads-picker-clear, .ads-picker-separator, .ads-picker-end, .ads-picker-values')) {
          const r = part.getBoundingClientRect();
          if (r.left < edge.left - 0.5 || r.right > edge.right + 0.5) out.push(`${name}: ${part.className} is outside`);
        }
      }
      return out;
    });
    expect(faults).toEqual([]);
  });

  test('F8: a short text beside the date stays whole', async ({ page }) => {
    const cut = await page.getByTestId('short').locator('.ads-picker-text').evaluateAll((all) => all.map((one) => [one.textContent, one.scrollWidth > one.clientWidth]));
    expect(cut).toEqual([['from', false], ['UTC', false]]);
  });

  test('F8: a disabled end of a range is gray and the other is not', async ({ page }) => {
    const colors = await page.getByTestId('ends').locator('input').evaluateAll((all) => all.map((one) => getComputedStyle(one).color));
    expect(colors[0]).toBe(colors[3]);
    expect(colors[1]).toBe(colors[2]);
    expect(colors[0]).not.toBe(colors[1]);
  });

  test('F8: a focused field with a status draws the focus outline', async ({ page }) => {
    const fields = page.getByTestId('status').locator('.ads-picker');
    await expect(fields).toHaveCount(12);
    for (const root of await fields.all()) {
      await expect(root).toHaveCSS('outline-style', 'none');
      await root.locator('input').first().focus();
      await expect(root).toHaveCSS('outline-style', 'solid');
      await expect(root).toHaveCSS('outline-width', '2px');
    }
  });

  test('M1: a tag as wide as the field takes one row until something is typed', async ({ page }) => {
    const field = page.getByTestId('one-tag');
    const root = rootOf(field);
    expect((await box(root)).height).toBe(32);
    await field.focus();
    expect((await box(root)).height).toBe(32);
    expect((await box(field)).x).toBeLessThan((await box(root.locator('.ads-picker-suffix'))).x);
    await field.pressSequentially('2026');
    expect((await box(root)).height).toBeGreaterThan(32);
    await field.fill('');
    expect((await box(root)).height).toBe(32);
  });

  test('M2: a long own tag is cut at the end of the field', async ({ page }) => {
    const root = rootOf(page.getByTestId('own-tag'));
    const slot = root.locator('.ads-picker-tag-slot');
    await expect(slot).toHaveCSS('overflow-x', 'clip');
    expect((await box(slot)).right).toBeLessThanOrEqual((await box(root.locator('.ads-picker-suffix'))).x);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1000);
  });

  test('P8: many quick choices scroll beside the panel, which stays as high as its calendar', async ({ page }) => {
    for (const name of ['presets', 'range presets']) {
      await page.getByRole('combobox', { name, exact: true }).click();
      const list = dialog(page).locator('.ads-picker-presets');
      expect((await box(dialog(page).locator('.ads-picker-popup'))).height).toBeLessThan(350);
      expect(await list.evaluate((one) => one.scrollHeight > one.clientHeight * 2)).toBe(true);
      await list.getByRole('button').last().focus();
      // WebKit scrolls to the element that got the focus in a task of its own, a moment after the focus.
      await expect.poll(async () => (await box(list.getByRole('button').last())).bottom - (await box(list)).bottom).toBeLessThanOrEqual(0);
      await page.keyboard.press('Escape');
      await expect(dialog(page)).toBeHidden();
    }
  });

  test('P8: on a phone the quick choices scroll above the calendar and a long one keeps to the panel', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.getByTestId('presets').click();
    const list = await box(dialog(page).locator('.ads-picker-presets'));
    const first = await box(dialog(page).locator('.ads-picker-preset').first());
    expect(list.height).toBeLessThanOrEqual(120);
    expect(first.right).toBeLessThanOrEqual(list.right);
    expect(await outside(page)).toEqual([]);
  });

  test('P9: an own content wider than a cell is cut in the cell', async ({ page }) => {
    await page.getByTestId('cells').click();
    const inner = dialog(page).locator('.ads-picker-cell-inner');
    const widths = await inner.evaluateAll((all) => all.map((one) => one.getBoundingClientRect().width - one.parentElement!.getBoundingClientRect().width));
    expect(Math.max(...widths)).toBeLessThanOrEqual(0.5);
    await expect(dialog(page).locator('.ads-picker-cell').first()).toHaveCSS('overflow-x', 'clip');
  });

  for (const name of ['footer', 'buttons', 'names', 'arrows', 'time-title']) {
    for (const width of [320, 1000]) {
      test(`P9: long texts keep to the panel: ${name} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.getByTestId(name).click();
        expect(await outside(page)).toEqual([]);
        const title = dialog(page).locator('.ads-picker-title');
        expect(await title.evaluate((one) => one.scrollWidth - one.clientWidth)).toBeLessThanOrEqual(0);
        const year = title.locator('.ads-picker-title-year');
        expect(await year.evaluate((one) => one.scrollWidth - one.clientWidth), 'the year is whole').toBeLessThanOrEqual(0);
        const overlaps = await dialog(page).locator('th').evaluateAll((all) => all.some((one) => getComputedStyle(one).overflowX === 'visible'));
        expect(overlaps).toBe(false);
      });
    }
  }

  test('right to left: the arrow between the ends points back, a text between them is not mirrored', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    const separators = page.getByTestId('long').locator('.ads-picker-separator');
    await expect(separators).toHaveCount(3);
    const mirrored = await separators.evaluateAll((all) =>
      all.map((one) => [one.querySelector('svg') ? 'arrow' : 'text', getComputedStyle(one).transform !== 'none'])
    );
    expect(mirrored).toEqual([['arrow', true], ['text', false], ['text', false]]);
  });

  test('Space C15: beside an Input the whole date can be read', async ({ page }) => {
    const rows = page.getByTestId('compact');
    const cut = await rows.locator('.ads-picker-input').evaluateAll((all) => all.map((one) => [one.getAttribute('aria-label'), one.scrollWidth - one.clientWidth]));
    expect(cut).toHaveLength(5);
    expect(cut.filter(([, by]) => Number(by) > 0)).toEqual([]);
    const ends = await rows.locator('.ads-space-compact').evaluateAll((all) => all.map((one) => Math.round(one.lastElementChild!.getBoundingClientRect().right - one.getBoundingClientRect().right)));
    expect(ends).toEqual([0, 0, 0, 0]);
  });
});
