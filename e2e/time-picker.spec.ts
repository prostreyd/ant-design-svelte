import { expect, test, type Locator, type Page } from '@playwright/test';

// TimePicker and TimeRangePicker in a real browser (specs/time-picker.md): geometry, the look of the field beside a
// DatePicker, real scrolling, the focus and the keyboard, the panel on the screen, touch. It runs against the lab at
// `/#time-picker` (e2e/fixtures/TimePickerLab.svelte); the logic is in tests/Time*.test.ts.

type Box = { x: number; y: number; width: number; height: number; right: number; bottom: number };
const box = (locator: Locator): Promise<Box> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    const round = (value: number) => Math.round(value * 100) / 100;
    return { x: round(r.x), y: round(r.y), width: round(r.width), height: round(r.height), right: round(r.right), bottom: round(r.bottom) };
  });

const rootOf = (field: Locator) => field.locator('xpath=ancestor::*[contains(concat(" ", normalize-space(@class), " "), " ads-picker ")][1]');
const dialog = (page: Page) => page.locator('.ads-popup:not([hidden]) [role="dialog"]');
const column = (page: Page, name: string) => dialog(page).getByRole('listbox', { name, exact: true });
const option = (page: Page, name: string, text: string) => column(page, name).getByRole('option', { name: text, exact: true });
/** How far the chosen number of a column is from the top of the column, in px. */
const offset = (page: Page, name: string) =>
  column(page, name).evaluate((list) => {
    const item = list.querySelector('[aria-selected="true"]') as HTMLElement;
    return Math.round(item.getBoundingClientRect().top - list.getBoundingClientRect().top);
  });
/** The fields of a part of the lab whose text is longer than the room for it. */
const cut = (page: Page, id: string) =>
  page
    .getByTestId(id)
    .locator('.ads-picker-input')
    .evaluateAll((inputs) =>
      (inputs as HTMLInputElement[]).filter((input) => input.scrollWidth > input.clientWidth).map((input) => `${input.value}: ${input.scrollWidth} in ${input.clientWidth}`)
    );
const focused = (page: Page) =>
  page.evaluate(() => {
    const element = document.activeElement as HTMLElement;
    const list = element.closest('[role="listbox"]')?.getAttribute('aria-label') ?? '';
    return `${list} ${element.getAttribute('aria-label') ?? element.getAttribute('data-testid') ?? element.textContent?.trim()}`.trim();
  });

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#time-picker');
  await expect(page.getByTestId('basic')).toBeVisible();
});

test.describe('the field (F5, F7, F8)', () => {
  for (const [size, height] of [['large', 40], ['medium', 32], ['small', 24]] as const) {
    test(`size ${size} is ${height}px high, as a DatePicker of that size`, async ({ page }) => {
      expect((await box(rootOf(page.getByTestId(`size-${size}`)))).height).toBe(height);
      expect((await box(rootOf(page.getByTestId(`date-${size}`)))).height).toBe(height);
    });
  }

  /** What paints the frame of a field. */
  const frame = (field: Locator) =>
    rootOf(field).evaluate((element) => {
      const style = getComputedStyle(element);
      return [style.borderTopColor, style.borderBottomColor, style.borderTopWidth, style.backgroundColor, style.borderTopLeftRadius, style.boxShadow, style.color];
    });

  for (const name of ['medium', 'large', 'small', 'outlined', 'filled', 'borderless', 'underlined', 'error', 'warning', 'disabled']) {
    test(`F8: "${name}" looks as the same DatePicker, at rest, hovered and focused`, async ({ page }) => {
      const prefix = ['medium', 'large', 'small'].includes(name) ? 'size-' : ['error', 'warning'].includes(name) ? 'status-' : name === 'disabled' ? '' : 'variant-';
      const own = page.getByTestId(`${prefix}${name}`);
      const date = page.getByTestId(`date-${name}`);
      await own.scrollIntoViewIfNeeded();
      expect(await frame(own)).toEqual(await frame(date));
      await rootOf(own).hover();
      const hovered = await frame(own);
      await rootOf(date).hover();
      expect(hovered).toEqual(await frame(date));
      if (name === 'disabled') return;
      await page.mouse.move(0, 0);
      await own.focus();
      const own_focused = await frame(own);
      await date.focus();
      expect(own_focused).toEqual(await frame(date));
    });
  }

  test('F5: the field keeps its size and its neighbors when a value comes and goes', async ({ page }) => {
    const field = page.getByTestId('basic');
    const before = await box(rootOf(field));
    const after = await box(page.getByTestId('after'));
    await field.click();
    await option(page, 'Hour', '14').click();
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(page.getByTestId('value')).toHaveText('14:00:00');
    expect(await box(rootOf(field))).toEqual(before);
    expect(await box(page.getByTestId('after'))).toEqual(after);
    await rootOf(field).getByRole('button', { name: 'Clear' }).click();
    await expect(page.getByTestId('value')).toHaveText('none');
    await expect(dialog(page)).toBeHidden();
    expect(await box(rootOf(field))).toEqual(before);
  });

  test('F8: with 12 hours the whole time is seen in a field of its own width, in every language', async ({ page }) => {
    expect(await cut(page, 'own-width')).toEqual([]);
  });

  test('F8: a field without 12 hours keeps its width', async ({ page }) => {
    const widths = (id: string) => page.getByTestId(id).evaluate((input: HTMLInputElement) => input.size);
    expect(await widths('plain')).toBe(10);
  });

  test('F8: the center of the clear button is 12px or more from the text, as in an Input', async ({ page }) => {
    const away = await page
      .getByTestId('clears')
      .locator('button')
      .evaluateAll((buttons) =>
        buttons.map((button) => {
          const { x, width } = button.getBoundingClientRect();
          const inputs = [...button.parentElement!.querySelectorAll('input')];
          return Math.round((x + width / 2 - inputs[inputs.length - 1]!.getBoundingClientRect().right) * 10) / 10;
        })
      );
    expect(away).toHaveLength(9);
    for (const each of away) expect(each).toBeGreaterThanOrEqual(12);
  });

  test('F7: at the side of the window the panel stays inside it', async ({ page }) => {
    const field = page.getByTestId('edge');
    await field.scrollIntoViewIfNeeded();
    await field.click();
    await expect(dialog(page)).toBeVisible();
    const panel = await box(dialog(page));
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.right).toBeLessThanOrEqual(1000);
  });

  test('C10: in a compact block the field is joined and the panel is not', async ({ page }) => {
    const field = page.getByTestId('compact-time');
    const radius = await rootOf(field).evaluate((element) => [getComputedStyle(element).borderTopLeftRadius, getComputedStyle(element).borderTopRightRadius]);
    expect(radius).toEqual(['6px', '0px']);
    await field.click();
    await expect(dialog(page)).toBeVisible();
    expect(await dialog(page).locator('.ads-picker-popup').evaluate((element) => getComputedStyle(element).borderTopRightRadius)).toBe('8px');
  });
});

test.describe('the columns (T2, T3)', () => {
  test('T2: columns of 56 by 224px with numbers of 28px, no head and no line beside them', async ({ page }) => {
    await page.getByTestId('chosen').click();
    for (const name of ['Hour', 'Minute', 'Second']) {
      const own = await box(column(page, name));
      expect(own.width).toBeCloseTo(56, 0);
      expect(own.height).toBeCloseTo(224, 0);
      expect((await box(option(page, name, '00'))).height).toBeCloseTo(28, 0);
      await expect.poll(() => offset(page, name)).toBe(0);
    }
    await expect(dialog(page).locator('.ads-picker-time-title')).toHaveCount(0);
    // A little room above the numbers (the React demo: a panel 228px high above its foot).
    expect((await box(dialog(page).locator('.ads-picker-time'))).height).toBeCloseTo(228, 0);
    expect((await box(column(page, 'Hour'))).y - (await box(dialog(page).locator('.ads-picker-popup'))).y).toBeCloseTo(4, 0);
    expect(await dialog(page).locator('.ads-picker-time').evaluate((element) => getComputedStyle(element).borderLeftWidth)).toBe('0px');
    // Three columns of 56, the lines between them inside their width (the React demo: 168px).
    expect((await box(dialog(page).locator('.ads-picker-popup'))).width).toBeCloseTo(168, 0);
  });

  test('T2: 12 hours add a fourth column', async ({ page }) => {
    await page.getByTestId('twelve').click();
    await expect(dialog(page).getByRole('listbox')).toHaveCount(4);
    await expect(option(page, 'AM or PM', 'PM')).toHaveAttribute('aria-selected', 'true');
  });

  test('T2: with nothing chosen a column starts at its first number that can be chosen, and a scroll up shows the others', async ({ page }) => {
    // The lab's "Limits": the hours 0 to 3 cannot be chosen.
    await page.getByTestId('limits').click();
    await expect(option(page, 'Hour', '04')).toBeVisible();
    await expect.poll(() => option(page, 'Hour', '04').evaluate((item) => Math.round(item.getBoundingClientRect().top - (item.parentElement as HTMLElement).getBoundingClientRect().top))).toBe(0);
    // The numbers before it are out of view above, and disabled.
    const before = await option(page, 'Hour', '00').evaluate((item) => item.getBoundingClientRect().bottom - (item.parentElement as HTMLElement).getBoundingClientRect().top);
    expect(before).toBeLessThanOrEqual(0);
    await expect(option(page, 'Hour', '00')).toHaveAttribute('aria-disabled', 'true');
    await column(page, 'Hour').hover();
    await page.mouse.wheel(0, -400);
    await expect.poll(() => option(page, 'Hour', '00').evaluate((item) => item.getBoundingClientRect().top >= (item.parentElement as HTMLElement).getBoundingClientRect().top - 0.5)).toBe(true);
    // The keyboard enters at the first number that can be chosen.
    await page.keyboard.press('Escape');
    await page.getByTestId('limits').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 04');
  });

  test('T2: the columns stand at the chosen time each time the panel opens, not only the first one', async ({ page }) => {
    for (const id of ['chosen', 'size-medium', 'range-medium']) {
      for (let opening = 1; opening <= 3; opening++) {
        await page.getByTestId(id).first().click();
        const names = id === 'range-medium' ? ['Hour'] : ['Hour', 'Minute'];
        for (const name of names) await expect.poll(() => offset(page, name), { message: `${id}, ${name}, opening ${opening}` }).toBe(0);
        await page.keyboard.press('Escape');
        await expect(dialog(page)).toBeHidden();
      }
    }
  });

  test('T2: AM and PM both stay in view, whichever is chosen', async ({ page }) => {
    await page.getByTestId('twelve').click();
    const list = column(page, 'AM or PM');
    await expect(option(page, 'AM or PM', 'PM')).toHaveAttribute('aria-selected', 'true');
    const inView = () =>
      list.evaluate((own) => {
        const frame = own.getBoundingClientRect();
        return Array.from(own.querySelectorAll('[role="option"]')).map((item) => {
          const box = item.getBoundingClientRect();
          return box.top >= frame.top - 0.5 && box.bottom <= frame.bottom + 0.5;
        });
      });
    expect(await inView()).toEqual([true, true]);
    expect(await list.evaluate((own) => own.scrollTop)).toBe(0);
    await option(page, 'AM or PM', 'AM').click();
    await expect(option(page, 'AM or PM', 'AM')).toHaveAttribute('aria-selected', 'true');
    await page.waitForTimeout(300);
    expect(await inView()).toEqual([true, true]);
    expect(await list.evaluate((own) => own.scrollTop)).toBe(0);
  });

  test('T2: the last number of a column can stand at its top', async ({ page }) => {
    await page.getByTestId('chosen').click();
    await option(page, 'Hour', '23').click();
    await expect.poll(() => offset(page, 'Hour')).toBe(0);
  });

  test('T2: a scrollbar covers no number', async ({ page }) => {
    await page.getByTestId('chosen').click();
    const inside = await column(page, 'Hour').evaluate((list) => {
      const left = list.getBoundingClientRect().left + list.clientLeft;
      const item = (list.querySelector('[role="option"]') as HTMLElement).getBoundingClientRect();
      return item.left >= left - 0.5 && item.right <= left + list.clientWidth + 0.5;
    });
    expect(inside).toBe(true);
  });

  for (const id of ['hours', 'hours-ru', 'hours-zh']) {
    test(`T3: with one column ("${id}") the panel holds both buttons, and the column fills it`, async ({ page }) => {
      await page.getByTestId(id).click();
      const popup = await box(dialog(page).locator('.ads-picker-popup'));
      for (const button of await dialog(page).locator('.ads-picker-actions button').all()) {
        const own = await box(button);
        expect(own.x).toBeGreaterThanOrEqual(popup.x);
        expect(own.right).toBeLessThanOrEqual(popup.right);
        // One line each: no button wraps its text.
        expect(own.height).toBeLessThanOrEqual(26);
      }
      expect((await box(dialog(page).getByRole('listbox'))).width).toBeCloseTo(popup.width, 0);
    });
  }

  test('T3: a long text under the columns wraps and does not widen the panel', async ({ page }) => {
    await page.getByTestId('footer').click();
    const popup = await box(dialog(page).locator('.ads-picker-popup'));
    expect(popup.width).toBeLessThanOrEqual(130);
    expect((await box(dialog(page).locator('.ads-picker-extra'))).width).toBeCloseTo(popup.width, 0);
    expect((await box(dialog(page).locator('.ads-picker-extra'))).height).toBeGreaterThan(40);
  });

  test('the panel keeps its size while a time is chosen', async ({ page }) => {
    await page.getByTestId('basic').click();
    const size = await box(dialog(page));
    await option(page, 'Hour', '07').click();
    await option(page, 'Minute', '45').click();
    expect(await box(dialog(page))).toEqual(size);
  });
});

test.describe('a double press on a number', () => {
  test('chooses the number that was pressed first, not the one that came under the pointer', async ({ page }) => {
    const field = page.getByTestId('live');
    await field.click();
    await expect.poll(() => offset(page, 'Hour')).toBe(0);
    await option(page, 'Hour', '12').dblclick();
    await expect.poll(() => offset(page, 'Hour')).toBe(0);
    await expect(field).toHaveValue('12:00:00');
    await expect(option(page, 'Hour', '12')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('live-value')).toHaveText('12:00:00');
    await option(page, 'Minute', '05').dblclick();
    await expect(page.getByTestId('live-value')).toHaveText('12:05:00');
  });

  test('two presses one after another on two numbers choose the second', async ({ page }) => {
    await page.getByTestId('live').click();
    await expect.poll(() => offset(page, 'Hour')).toBe(0);
    await option(page, 'Hour', '10').click();
    await option(page, 'Hour', '12').click();
    await option(page, 'Minute', '05').click();
    await option(page, 'Second', '03').click();
    await expect(page.getByTestId('live-value')).toHaveText('12:05:03');
  });
});

test.describe('scrolling (T9, T10)', () => {
  const scrollTop = (page: Page, name: string) => column(page, name).evaluate((list) => Math.round(list.scrollTop));

  test('T9: the wheel scrolls a column, before and after a choice, and never the page', async ({ page }) => {
    await page.getByTestId('basic').click();
    const page_top = () => page.evaluate(() => window.scrollY);
    const before = await page_top();
    await column(page, 'Minute').hover();
    await page.mouse.wheel(0, 200);
    await expect.poll(() => scrollTop(page, 'Minute')).toBeGreaterThan(100);
    await option(page, 'Minute', '10').click();
    await expect.poll(() => offset(page, 'Minute')).toBe(0);
    await column(page, 'Minute').hover();
    await page.mouse.wheel(0, 200);
    await expect.poll(() => scrollTop(page, 'Minute')).toBeGreaterThan(380);
    // To the end and further: the page stays.
    await page.mouse.wheel(0, 20000);
    await page.mouse.wheel(0, 20000);
    await page.waitForTimeout(300);
    expect(await page_top()).toBe(before);
    // A column that scrolls chooses nothing without changeOnScroll.
    await expect(option(page, 'Minute', '10')).toHaveAttribute('aria-selected', 'true');
  });

  test('T10: a column the wheel brought to rest chooses the number at its top and stands on it', async ({ page }) => {
    await page.getByTestId('scroll').click();
    await column(page, 'Hour').hover();
    await page.mouse.wheel(0, 150);
    await expect(page.getByTestId('scroll-value')).not.toHaveText('none');
    // The chosen number is the one the column now stands on.
    await expect.poll(() => offset(page, 'Hour')).toBe(0);
    const chosen = await column(page, 'Hour').locator('[aria-selected="true"]').textContent();
    await expect(page.getByTestId('scroll-value')).toHaveText(`${chosen?.trim()}:00:00`);
    expect(Number(chosen)).toBeGreaterThan(2);
    await expect(dialog(page)).toBeVisible();
  });

  test('T10: with OK asked, the scrolled time waits for it', async ({ page }) => {
    await page.getByTestId('scroll-wait').click();
    await column(page, 'Minute').hover();
    await page.mouse.wheel(0, 150);
    await expect(page.getByTestId('scroll-wait')).not.toHaveValue('');
    await expect(page.getByTestId('wait-value')).toHaveText('none');
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(page.getByTestId('wait-value')).not.toHaveText('none');
  });

  test('T10: what the component scrolls chooses nothing: opening, a press, the arrows', async ({ page }) => {
    const field = page.getByTestId('scroll');
    await field.click();
    await page.waitForTimeout(400);
    await expect(page.getByTestId('scroll-value')).toHaveText('none');
    await option(page, 'Hour', '05').click();
    await expect.poll(() => offset(page, 'Hour')).toBe(0);
    await page.waitForTimeout(400);
    await expect(page.getByTestId('scroll-value')).toHaveText('05:00:00');
    await option(page, 'Hour', '05').focus();
    await page.keyboard.press('End');
    await expect(option(page, 'Hour', '23')).toBeFocused();
    await page.waitForTimeout(400);
    await expect(page.getByTestId('scroll-value')).toHaveText('05:00:00');
  });

  test('T10: a panel closed while a column moves chooses nothing', async ({ page }) => {
    await page.getByTestId('scroll').click();
    await column(page, 'Hour').hover();
    await page.mouse.wheel(0, 150);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    await expect(page.getByTestId('scroll-value')).toHaveText('none');
  });
});

test.describe('the keyboard in a real browser', () => {
  test('Arrow Down goes to the first column; Tab stops once in every column, then at the foot', async ({ page }) => {
    await page.getByTestId('chosen').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 14');
    const stops: string[] = [];
    for (let step = 0; step < 3; step++) {
      await page.keyboard.press('Tab');
      stops.push(await focused(page));
    }
    // OK is disabled until something changes, so the foot gives Now alone.
    expect(stops).toEqual(['Minute 30', 'Second 45', 'Now']);
    await page.keyboard.press('Shift+Tab');
    await expect.poll(() => focused(page)).toBe('Second 45');
  });

  test('Tab past the panel closes it and goes on from the field; Shift+Tab before it returns to the field', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 00');
    await page.keyboard.press('Shift+Tab');
    await expect(field).toBeFocused();
    await expect(dialog(page)).toBeHidden();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 00');
    for (let step = 0; step < 4; step++) await page.keyboard.press('Tab');
    await expect(dialog(page)).toBeHidden();
    await expect(page.getByTestId('value')).toHaveText('none');
  });

  for (const [key, title] of [['Tab', 'past its end'], ['Shift+Tab', 'before its beginning']] as const) {
    test(`F2, F3: without OK ${key} out of the panel, ${title}, takes the typed time; Escape drops it`, async ({ page }) => {
      const field = page.getByTestId('live');
      const enter = async (text: string) => {
        await field.click();
        await field.fill(text);
        await page.keyboard.press('ArrowDown');
        await expect.poll(() => focused(page)).toBe(`Hour ${text.slice(0, 2)}`);
      };
      await enter('11:22:33');
      for (let step = 0; step < 6 && (await dialog(page).isVisible()); step++) await page.keyboard.press(key);
      await expect(dialog(page)).toBeHidden();
      await expect(field).toHaveValue('11:22:33');
      await expect(page.getByTestId('live-value')).toHaveText('11:22:33');
      await enter('13:00:00');
      await page.keyboard.press('Escape');
      await expect(field).toHaveValue('11:22:33');
      await expect(page.getByTestId('live-value')).toHaveText('11:22:33');
    });
  }

  test('R5: without OK Tab out of the panel takes the end that was chosen', async ({ page }) => {
    const inputs = page.getByTestId('live-shift').locator('input');
    await inputs.first().click();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 09');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    for (let step = 0; step < 6 && (await dialog(page).isVisible()); step++) await page.keyboard.press('Tab');
    await expect(dialog(page)).toBeHidden();
    await expect(inputs.first()).toHaveValue('10:00:00');
    await expect(page.getByTestId('live-shift-value')).toHaveText('10:00:00 / 17:00:00');
  });

  for (const id of ['chosen', 'live-shift']) {
    test(`${id}: after a press on the field the number the arrows focus shows its outline`, async ({ page }) => {
      const active = dialog(page).locator('[role="option"]:focus');
      await page.getByTestId(id).first().click();
      await page.keyboard.press('ArrowDown');
      await expect(active).toHaveCSS('outline-style', 'solid');
      await page.keyboard.press('ArrowDown');
      await expect(active).toHaveCSS('outline-style', 'solid');
      await page.keyboard.press('ArrowRight');
      await expect(active).toHaveCSS('outline-style', 'solid');
    });
  }

  test('the arrows walk a column and cross to the next; the focused number stays in view and shows its outline', async ({ page }) => {
    await page.getByTestId('chosen').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 14');
    await page.keyboard.press('End');
    await expect(option(page, 'Hour', '23')).toBeFocused();
    expect(
      await column(page, 'Hour').evaluate((list) => {
        const item = document.activeElement!.getBoundingClientRect();
        const own = list.getBoundingClientRect();
        return item.top >= own.top - 1 && item.bottom <= own.bottom + 1;
      })
    ).toBe(true);
    await expect(option(page, 'Hour', '23')).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('ArrowRight');
    await expect(option(page, 'Minute', '30')).toBeFocused();
  });

  test('Enter twice chooses and confirms, back in the field', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 00');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('value')).toHaveText('01:00:00');
    await expect(field).toBeFocused();
    await expect(dialog(page)).toBeHidden();
  });

  test('F2: Enter in a field of a form opens the panel and sends nothing, also with a text that is not a value', async ({ page }) => {
    const form = page.getByTestId('form');
    // A field of each kind: a time, the start of times, a date, the start of dates.
    for (const index of [0, 1, 3, 4]) {
      const field = form.getByRole('combobox').nth(index);
      await field.focus();
      await page.keyboard.press('Enter');
      await expect(dialog(page)).toBeVisible();
      await field.fill('99');
      await page.keyboard.press('Enter');
      await expect(field).toHaveValue('99');
      await page.keyboard.press('Escape');
      await expect(dialog(page)).toBeHidden();
    }
    // The one submission is the one of the button: a field that sent the form would be counted before it.
    await form.getByRole('button', { name: 'Send' }).press('Enter');
    await expect(page.getByTestId('sent')).toHaveText('1');
  });

  test('typing a time and Enter takes it', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.focus();
    await field.pressSequentially('12:34:56');
    await expect(option(page, 'Minute', '34')).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('value')).toHaveText('12:34:56');
  });

  test('typing a time and pressing OK takes it, and the field keeps the focus', async ({ page }) => {
    const field = page.getByTestId('basic');
    await field.focus();
    await field.pressSequentially('12:34:56');
    const ok = dialog(page).getByRole('button', { name: 'OK' });
    await expect(ok).toBeEnabled();
    await ok.click();
    await expect(page.getByTestId('value')).toHaveText('12:34:56');
    await expect(dialog(page)).toBeHidden();
    await expect(field).toBeFocused();
  });

  test('the focus that leaves the field and its panel closes it', async ({ page }) => {
    await page.getByTestId('basic').click();
    await expect(dialog(page)).toBeVisible();
    await page.getByTestId('after').focus();
    await expect(dialog(page)).toBeHidden();
  });

  test('A5: right-to-left mirrors the panel and the left arrow goes forward', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    await page.getByTestId('chosen').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 14');
    expect((await box(column(page, 'Hour'))).x).toBeGreaterThan((await box(column(page, 'Minute'))).x);
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => focused(page)).toBe('Minute 30');
  });
});

test.describe('the range (R1, R3, R5)', () => {
  const inputs = (page: Page, id: string) => rootOf(page.getByTestId(id).locator('input').first()).locator('input');

  test('R1: the field is as high as the others, with a line under the end that is asked', async ({ page }) => {
    for (const [id, height] of [['range-large', 40], ['range-medium', 32], ['range-small', 24]] as const) {
      expect((await box(rootOf(page.getByTestId(id).locator('input').first()))).height).toBe(height);
    }
    const ends = inputs(page, 'range-medium');
    const line = (index: number) => ends.nth(index).locator('xpath=..').evaluate((element) => getComputedStyle(element, '::after').height);
    await ends.first().click();
    await expect.poll(() => line(0)).toBe('2px');
    expect(await line(1)).toBe('auto');
    await ends.last().click();
    await expect.poll(() => line(1)).toBe('2px');
  });

  test('R3: the start, then the end, with OK for each; the field and its neighbors do not move', async ({ page }) => {
    const ends = inputs(page, 'shift');
    await ends.first().scrollIntoViewIfNeeded();
    const field = await box(rootOf(ends.first()));
    await ends.first().click();
    await option(page, 'Hour', '09').click();
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(ends.last()).toBeFocused();
    await expect(dialog(page)).toHaveAccessibleName('Choose end time');
    await option(page, 'Hour', '17').click();
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(page.getByTestId('shift-value')).toHaveText('09:00:00 / 17:00:00');
    await expect(dialog(page)).toBeHidden();
    expect(await box(rootOf(ends.first()))).toEqual(field);
  });

  test('the keyboard takes both ends, and Tab goes from the start to the end with the panel open, then past the field', async ({ page }) => {
    const ends = inputs(page, 'shift');
    await ends.first().focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toBe('Hour 00');
    for (const key of ['ArrowDown', 'Enter', 'Enter']) await page.keyboard.press(key);
    await expect(ends.last()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => focused(page)).toMatch(/^Hour /);
    for (const key of ['End', 'Enter', 'Enter']) await page.keyboard.press(key);
    await expect(page.getByTestId('shift-value')).toHaveText('01:00:00 / 23:00:00');
    await ends.first().focus();
    await ends.first().click();
    await page.keyboard.press('Tab');
    await expect(ends.last()).toBeFocused();
    await expect(dialog(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(dialog(page)).toBeHidden();
  });

  test('OK takes a typed start, and the end is asked next', async ({ page }) => {
    const ends = inputs(page, 'shift');
    await ends.first().scrollIntoViewIfNeeded();
    await ends.first().click();
    await ends.first().pressSequentially('08:15:00');
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(ends.last()).toBeFocused();
    await ends.last().pressSequentially('09:45:00');
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(page.getByTestId('shift-value')).toHaveText('08:15:00 / 09:45:00');
  });

  test('R5: a press outside after one end restores the value', async ({ page }) => {
    const ends = inputs(page, 'range-medium');
    await ends.first().click();
    await option(page, 'Hour', '11').click();
    await expect(ends.first()).toHaveValue('11:00:00');
    await page.getByTestId('before').click();
    await expect(ends.first()).toHaveValue('09:00:00');
    await expect(dialog(page)).toBeHidden();
  });

  test('R6: a quick choice beside the columns', async ({ page }) => {
    const ends = inputs(page, 'presets');
    await ends.first().click();
    const columns = await box(dialog(page).locator('.ads-picker-time'));
    expect((await box(dialog(page).locator('.ads-picker-presets'))).right).toBeLessThanOrEqual(columns.x + 1);
    await dialog(page).getByRole('button', { name: 'Office hours' }).click();
    await dialog(page).getByRole('button', { name: 'OK' }).click();
    await expect(ends.first()).toHaveValue('09:00:00');
    await expect(ends.last()).toHaveValue('17:30:00');
  });
});

test.describe('touch', () => {
  test.use({ hasTouch: true });

  test('the panel fits a narrow screen and taps choose', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    const field = page.getByTestId('twelve');
    await field.scrollIntoViewIfNeeded();
    await field.tap();
    await expect(dialog(page)).toBeVisible();
    const panel = await box(dialog(page));
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.right).toBeLessThanOrEqual(360);
    expect((await box(column(page, 'Hour'))).height).toBeCloseTo(224, 0);
    await option(page, 'AM or PM', 'AM').tap();
    await dialog(page).getByRole('button', { name: 'OK' }).tap();
    await expect(field).toHaveValue('2:30:45 am');
  });
});
