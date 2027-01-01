// Windows High Contrast and the other forced-colors modes replace the author's backgrounds and colors with the
// system's. A state that is drawn only with a background (the track and the handle of a Switch, the bar of an
// indeterminate Checkbox) then disappears. These tests switch the mode on and check that the states stay apart.
import { expect, test, type Locator, type Page } from '@playwright/test';

async function computed(locator: Locator, property: string, pseudo?: string): Promise<string> {
  return locator.evaluate((element, args) => getComputedStyle(element, args.pseudo).getPropertyValue(args.property), {
    property,
    pseudo
  });
}

const trackOf = (testId: string, page: Page) => page.getByTestId(testId);
const handleOf = (testId: string, page: Page) => page.getByTestId(testId).locator('.ads-switch-indicator');
/** The box of a checkbox: the span after its input. */
const boxOf = (testId: string, page: Page) =>
  page.getByTestId(testId).locator('xpath=following-sibling::span[contains(@class, "ads-checkbox-icon")]');

test.describe('Forced colors (Windows High Contrast)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    // If an engine ignored the emulation, every test below would pass for the wrong reason.
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  /** The color the page paints behind the component, as the browser computes it in this mode. */
  const pageColor = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test('switch: an off track is outlined and an on track is filled, so the track is visible in both states', async ({ page }) => {
    const canvas = await pageColor(page);
    const off = trackOf('sw-off', page);
    const on = trackOf('sw-on', page);
    expect(await computed(off, 'border-top-width')).toBe('1px');
    expect(await computed(off, 'border-top-color')).not.toBe(canvas);
    expect(await computed(on, 'background-color')).not.toBe(canvas);
    expect(await computed(off, 'background-color')).toBe(canvas);
  });

  test('switch: the handle differs from the track in both states', async ({ page }) => {
    for (const id of ['sw-off', 'sw-on', 'sw-small-off', 'sw-small-on']) {
      const track = await computed(trackOf(id, page), 'background-color');
      const handle = await computed(handleOf(id, page), 'background-color');
      expect(handle, id).not.toBe(track);
    }
  });

  test('switch: on and off look different', async ({ page }) => {
    const off = await computed(trackOf('sw-off', page), 'background-color');
    const on = await computed(trackOf('sw-on', page), 'background-color');
    expect(on).not.toBe(off);
    const handleOff = await computed(handleOf('sw-off', page), 'background-color');
    const handleOn = await computed(handleOf('sw-on', page), 'background-color');
    expect(handleOn).not.toBe(handleOff);
  });

  test('switch: the handle keeps the same gap to the track on every side, with the border added', async ({ page }) => {
    for (const id of ['sw-off', 'sw-on', 'sw-small-off', 'sw-small-on']) {
      const gaps = await trackOf(id, page).evaluate((track) => {
        const t = track.getBoundingClientRect();
        const h = track.querySelector('.ads-switch-indicator')!.getBoundingClientRect();
        return [h.top - t.top, t.bottom - h.bottom, h.left - t.left, t.right - h.right].map((value) => Math.round(value * 10) / 10);
      });
      // Vertical gaps are equal, and the handle sits 2px from the end it is at.
      expect(gaps[0], `${id} top and bottom`).toBe(gaps[1]);
      expect(Math.min(gaps[2], gaps[3]), `${id} end gap`).toBe(2);
    }
  });

  test('switch: the text of an on switch is opted out of the browser backplate and differs from the track', async ({ page }) => {
    // Chromium paints a page-colored backplate behind forced text; white text on it would be invisible on a filled
    // track. WebKit does not know the property (and has no backplate), so the opt-out is checked where it exists.
    const content = trackOf('sw-text-on', page).locator('.ads-switch-content');
    if (await page.evaluate(() => CSS.supports('forced-color-adjust', 'none'))) {
      expect(await computed(content, 'forced-color-adjust')).toBe('none');
    }
    const item = content.locator('.ads-switch-content-item:not(.ads-switch-content-hidden)');
    expect(await computed(item, 'color')).not.toBe(await computed(trackOf('sw-text-on', page), 'background-color'));
  });

  test('switch: a disabled switch is drawn in the disabled system color, not dimmed', async ({ page }) => {
    const enabled = await computed(trackOf('sw-off', page), 'border-top-color');
    const disabled = trackOf('sw-disabled', page);
    expect(await computed(disabled, 'border-top-color')).not.toBe(enabled);
    expect(await computed(disabled, 'opacity')).toBe('1');
    expect(await computed(trackOf('sw-loading', page), 'opacity')).toBe('1');
  });

  test('checkbox: the bar of an indeterminate box is visible against the box', async ({ page }) => {
    for (const id of ['cb-indeterminate', 'cb-indeterminate-on']) {
      const box = await computed(boxOf(id, page), 'background-color');
      const bar = await computed(boxOf(id, page), 'background-color', '::after');
      expect(bar, id).not.toBe(box);
      expect(bar, id).not.toBe('rgba(0, 0, 0, 0)');
      expect(await computed(boxOf(id, page), 'opacity', '::after'), id).toBe('1');
    }
  });

  test('checkbox: checked, indeterminate and unchecked stay different from each other', async ({ page }) => {
    // The check mark is a border, the bar a background: neither may take the color of the box behind it.
    const box = await computed(boxOf('cb-on', page), 'background-color');
    expect(await computed(boxOf('cb-on', page), 'border-right-color', '::after')).not.toBe(box);
    expect(await computed(boxOf('cb-on', page), 'opacity', '::after')).toBe('1');
    expect(await computed(boxOf('cb-off', page), 'opacity', '::after')).toBe('0');
    expect(await computed(boxOf('cb-indeterminate', page), 'background-color', '::after')).not.toBe(
      await computed(boxOf('cb-off', page), 'background-color', '::after')
    );
  });

  test('checkbox: a disabled box and its label use the disabled system color', async ({ page }) => {
    const enabledBorder = await computed(boxOf('cb-off', page), 'border-top-color');
    const disabledBorder = await computed(boxOf('cb-disabled', page), 'border-top-color');
    expect(disabledBorder).not.toBe(enabledBorder);
    const labelOf = (id: string) => page.getByTestId(id).locator('xpath=ancestor::label');
    expect(await computed(labelOf('cb-disabled'), 'color')).not.toBe(await computed(labelOf('cb-off'), 'color'));
    // A disabled indeterminate bar is still there, and it is not the enabled color.
    const bar = await computed(boxOf('cb-disabled-indeterminate', page), 'background-color', '::after');
    expect(bar).not.toBe(await computed(boxOf('cb-disabled-indeterminate', page), 'background-color'));
    expect(bar).not.toBe(await computed(boxOf('cb-indeterminate', page), 'background-color', '::after'));
  });
});

test.describe('Forced colors: Radio (specs/radio.md)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  /** The mark of a radio: the span after its input. */
  const markOf = (testId: string, page: Page) =>
    page.getByTestId(testId).locator('xpath=following-sibling::span[contains(@class, "ads-radio-icon")]');
  const labelOf = (testId: string, page: Page) => page.getByTestId(testId).locator('xpath=ancestor::label');
  /** The button of a radio button: the label around its input, found by the group and the name. */
  const buttonOf = (page: Page, group: string, name: string) =>
    page.getByRole('radiogroup', { name: group, exact: true }).getByRole('radio', { name, exact: true }).locator('xpath=ancestor::label');

  test('radio: a checked radio shows its dot and an unchecked one does not, and the dot differs from the mark behind it', async ({ page }) => {
    expect(await computed(markOf('rd-on', page), 'opacity', '::after')).toBe('1');
    expect(await computed(markOf('rd-off', page), 'opacity', '::after')).toBe('0');
    const dot = await computed(markOf('rd-on', page), 'background-color', '::after');
    expect(dot).not.toBe(await computed(markOf('rd-on', page), 'background-color'));
    expect(dot).not.toBe('rgba(0, 0, 0, 0)');
  });

  test('radio: the ring of a checked radio differs from the ring of an unchecked one', async ({ page }) => {
    expect(await computed(markOf('rd-on', page), 'border-top-color')).not.toBe(await computed(markOf('rd-off', page), 'border-top-color'));
  });

  test('radio: a disabled radio, its dot and its label use the disabled system color', async ({ page }) => {
    expect(await computed(markOf('rd-disabled', page), 'border-top-color')).not.toBe(await computed(markOf('rd-off', page), 'border-top-color'));
    expect(await computed(labelOf('rd-disabled', page), 'color')).not.toBe(await computed(labelOf('rd-off', page), 'color'));
    // A disabled, checked radio keeps a dot, and it is not the enabled one.
    expect(await computed(markOf('rd-disabled-on', page), 'opacity', '::after')).toBe('1');
    expect(await computed(markOf('rd-disabled-on', page), 'background-color', '::after')).not.toBe(await computed(markOf('rd-on', page), 'background-color', '::after'));
    expect(await computed(markOf('rd-disabled-on', page), 'border-top-color')).not.toBe(await computed(markOf('rd-on', page), 'border-top-color'));
  });

  test('button: a checked button differs from an unchecked one in its background and its text', async ({ page }) => {
    const checked = buttonOf(page, 'Outline', 'Outline B');
    const unchecked = buttonOf(page, 'Outline', 'Outline A');
    expect(await computed(checked, 'background-color')).not.toBe(await computed(unchecked, 'background-color'));
    expect(await computed(checked, 'color')).not.toBe(await computed(checked, 'background-color'));
    const solid = buttonOf(page, 'Solid', 'Solid B');
    expect(await computed(solid, 'background-color')).not.toBe(await computed(buttonOf(page, 'Solid', 'Solid A'), 'background-color'));
  });

  test('button: a disabled button, and a disabled checked one, are different from the enabled ones and from each other', async ({ page }) => {
    const enabled = buttonOf(page, 'Outline', 'Outline A');
    const off = buttonOf(page, 'Disabled buttons', 'Disabled B');
    const on = buttonOf(page, 'Disabled buttons', 'Disabled A');
    expect(await computed(off, 'color')).not.toBe(await computed(enabled, 'color'));
    expect(await computed(off, 'border-top-color')).not.toBe(await computed(enabled, 'border-top-color'));
    expect(await computed(on, 'background-color')).not.toBe(await computed(off, 'background-color'));
    expect(await computed(on, 'background-color')).not.toBe(await computed(buttonOf(page, 'Outline', 'Outline B'), 'background-color'));
  });
});

test.describe('Select in forced colors', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await page.goto('/#select');
    await expect(page.getByTestId('size-medium')).toBeVisible();
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  const rootOf = (field: Locator) =>
    field.locator('xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " ads-select ")][1]');
  const panelOf = (page: Page) => page.locator('.ads-popup:not([hidden])').last();

  test('the focused field and the open field draw an outline, because the border color is not what the system shows', async ({ page }) => {
    const field = page.getByTestId('size-medium');
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await computed(rootOf(field), 'outline-style')).toBe('none');
    await field.focus();
    expect(await computed(rootOf(field), 'outline-style')).toBe('solid');
    expect(await computed(rootOf(field), 'outline-width')).toBe('2px');
    expect(await computed(rootOf(field), 'outline-color')).not.toBe(canvas);
  });

  test('the panel has a border; a highlighted option takes the system highlight; the selected option has a bar; a disabled option is gray', async ({ page }) => {
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await page.getByTestId('single').click();
    const panel = panelOf(page).locator('.ads-select-popup');
    expect(await computed(panel, 'border-top-width')).toBe('1px');
    expect(await computed(panel, 'border-top-color')).not.toBe(canvas);
    const options = panelOf(page).getByRole('option');
    // The first option is highlighted when the list opens.
    const active = options.nth(0);
    const plain = options.nth(1);
    expect(await computed(active, 'background-color')).not.toBe(canvas);
    expect(await computed(active, 'color')).not.toBe(await computed(plain, 'color'));
    expect(await computed(plain, 'background-color')).not.toBe(await computed(active, 'background-color'));
    expect(await computed(options.nth(3), 'color')).not.toBe(await computed(plain, 'color'));
    // No option is selected yet: there is a bar on none of them.
    expect(await computed(plain, 'border-inline-start-color')).toBe(canvas);
    await page.keyboard.press('Escape');
    await page.getByTestId('set-sad').click();
    await page.getByTestId('single').click();
    const selected = panelOf(page).getByRole('option').nth(1);
    const unselected = panelOf(page).getByRole('option').nth(2);
    // The selected option is highlighted as the list opens: its bar is seen on the highlight, and so is its mark.
    expect(await computed(selected, 'border-inline-start-color')).not.toBe(await computed(selected, 'background-color'));
    expect(await computed(selected, 'border-inline-start-width')).toBe('3px');
    await page.keyboard.press('ArrowDown');
    await expect(unselected).toHaveClass(/ads-select-option-active/);
    expect(await computed(selected, 'border-inline-start-color')).not.toBe(canvas);
    expect(await computed(unselected, 'border-inline-start-color')).toBe('rgba(0, 0, 0, 0)');
  });

  test('the text of the highlighted option is seen: it is opted out of the backplate of the browser', async ({ page }) => {
    await page.getByTestId('single').click();
    // Chromium paints a page-colored plate behind a forced text; on it a text of that color is a blank box, with no edges of letters.
    const area = (await panelOf(page).getByRole('option').nth(0).locator('.ads-select-option-content').boundingBox())!;
    const picture = (await page.screenshot({ clip: { ...area, width: 40 } })).toString('base64');
    const shades = await page.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext('2d')!;
      context.drawImage(image, 0, 0);
      return new Set(new Uint32Array(context.getImageData(0, 0, image.width, image.height).data.buffer)).size;
    }, picture);
    expect(shades).toBeGreaterThan(8);
  });

  test('text that an app colors in an option is readable on the system highlight', async ({ page }) => {
    await page.goto('/#select-cases');
    await page.reload();
    const field = page.getByTestId('field');
    await expect(field).toBeVisible();
    await page.evaluate(() => (window as unknown as { __selectCases: { set(patch: unknown): void } }).__selectCases.set({ scene: 'described' }));
    await field.click();
    const active = panelOf(page).locator('.ads-select-option-active');
    const text = await computed(active, 'color');
    await expect(active.locator('span[style]')).toHaveCount(2);
    for (const part of await active.locator('span[style]').all()) {
      expect(await computed(part, 'color')).toBe(text);
      expect(await computed(part, 'background-color')).toBe('rgba(0, 0, 0, 0)');
    }
  });

  test('a disabled field is gray: its text, its border and its arrow', async ({ page }) => {
    const gray = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.style.color = 'GrayText';
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    });
    for (const id of ['disabled-select', 'disabled-multi']) {
      const root = rootOf(page.getByTestId(id));
      expect(await computed(root, 'border-top-color'), id).toBe(gray);
      expect(await computed(root.locator('.ads-select-item, .ads-select-tag-text').first(), 'color'), id).toBe(gray);
      expect(await computed(root.locator('.ads-select-suffix'), 'color'), id).toBe(gray);
    }
    expect(await computed(rootOf(page.getByTestId('size-medium')), 'border-top-color')).not.toBe(gray);
  });

  test('a tag is outlined, so it is a visible chip without its background', async ({ page }) => {
    const tag = rootOf(page.getByTestId('multiple')).locator('.ads-select-tag').first();
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await computed(tag, 'border-top-width')).toBe('1px');
    expect(await computed(tag, 'border-top-color')).not.toBe(canvas);
  });
});

test.describe('TimePicker in forced colors (specs/time-picker.md, A4)', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.goto('/#time-picker');
    await expect(page.getByTestId('basic')).toBeVisible();
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  const dialog = (page: Page) => page.locator('.ads-popup:not([hidden]) [role="dialog"]');
  const canvasOf = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test('the focused field draws an outline, and the panel has a border', async ({ page }) => {
    const root = page.getByTestId('basic').locator('xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " ads-picker ")][1]');
    const canvas = await canvasOf(page);
    expect(await computed(root, 'outline-style')).toBe('none');
    await page.getByTestId('basic').click();
    expect(await computed(root, 'outline-style')).toBe('solid');
    expect(await computed(root, 'outline-color')).not.toBe(canvas);
    const popup = dialog(page).locator('.ads-picker-popup');
    expect(await computed(popup, 'border-top-width')).toBe('1px');
    expect(await computed(popup, 'border-top-color')).not.toBe(canvas);
  });

  test('a chosen number takes the system highlight and a disabled one is gray', async ({ page }) => {
    await page.getByTestId('limits').click();
    const hours = dialog(page).getByRole('listbox', { name: 'Hour' });
    await hours.getByRole('option', { name: '05', exact: true }).click();
    const canvas = await canvasOf(page);
    const chosen = hours.getByRole('option', { name: '05', exact: true });
    const plain = hours.getByRole('option', { name: '07', exact: true });
    const off = hours.getByRole('option', { name: '01', exact: true });
    expect(await computed(chosen, 'background-color')).not.toBe(canvas);
    expect(await computed(chosen, 'color')).not.toBe(await computed(plain, 'color'));
    expect(await computed(off, 'color')).not.toBe(await computed(plain, 'color'));
  });

  test('the end of a range that is asked has its line', async ({ page }) => {
    const start = page.getByTestId('range-medium').locator('input').first();
    await start.scrollIntoViewIfNeeded();
    await start.click();
    const canvas = await canvasOf(page);
    expect(await start.evaluate((input) => getComputedStyle(input.parentElement as HTMLElement, '::after').backgroundColor)).not.toBe(canvas);
  });
});

test.describe('DatePicker in forced colors', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.goto('/#date-picker');
    await expect(page.getByTestId('basic')).toBeVisible();
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  const dialog = (page: Page) => page.locator('.ads-popup:not([hidden]) [role="dialog"]');
  const inner = (page: Page, name: string) => dialog(page).locator(`.ads-picker-cell-in-view[aria-label="${name}"] .ads-picker-cell-inner`);
  const canvasOf = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test('the focused field draws an outline, and the panel has a border', async ({ page }) => {
    const root = page.getByTestId('basic').locator('xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " ads-picker ")][1]');
    const canvas = await canvasOf(page);
    expect(await computed(root, 'outline-style')).toBe('none');
    await page.getByTestId('basic').click();
    expect(await computed(root, 'outline-style')).toBe('solid');
    expect(await computed(root, 'outline-color')).not.toBe(canvas);
    const popup = dialog(page).locator('.ads-picker-popup');
    expect(await computed(popup, 'border-top-width')).toBe('1px');
    expect(await computed(popup, 'border-top-color')).not.toBe(canvas);
  });

  test('a chosen day is filled, today alone is outlined and a day past a limit is gray', async ({ page }) => {
    await page.clock.setFixedTime(new Date(2026, 11, 12));
    await page.reload();
    await page.getByTestId('limits').click();
    const plain = inner(page, 'December 13, 2026');
    await inner(page, 'December 14, 2026').click();
    await page.getByTestId('limits').click();
    const chosen = inner(page, 'December 14, 2026');
    const canvas = await canvasOf(page);
    expect(await computed(chosen, 'background-color')).not.toBe(canvas);
    expect(await computed(chosen, 'color')).not.toBe(await computed(plain, 'color'));
    const disabled = dialog(page).locator('.ads-picker-cell-in-view[aria-label="December 5, 2026"]');
    expect(await computed(disabled, 'color')).not.toBe(await computed(plain, 'color'));
    const outlined = await dialog(page)
      .locator('.ads-picker-cell')
      .evaluateAll(
        (cells, own) =>
          cells
            .filter((cell) => cell.getAttribute('aria-selected') !== 'true' && getComputedStyle(cell.querySelector('.ads-picker-cell-inner')!).borderTopColor !== own)
            .map((cell) => cell.getAttribute('aria-label')),
        canvas
      );
    expect(outlined).toEqual(['December 12, 2026']);
  });

  test('in the chosen week no day has a frame of its own, and the ring of the focused one is seen on the filled row', async ({ page }) => {
    await page.getByTestId('week').focus();
    await page.keyboard.press('ArrowDown');
    const day = inner(page, 'December 15, 2026');
    await expect(day).toHaveCSS('outline-style', 'solid');
    const row = await computed(dialog(page).locator('[aria-label="December 15, 2026"]'), 'background-color');
    expect(await computed(day, 'outline-color')).not.toBe(row);
    expect(await computed(inner(page, 'December 16, 2026'), 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
  });

  test('a range: the ends are filled, the days between are underlined and the end that is asked is marked', async ({ page }) => {
    const start = page.getByTestId('fortnight').locator('input').first();
    await start.scrollIntoViewIfNeeded();
    await start.click();
    const canvas = await canvasOf(page);
    expect(await computed(inner(page, 'December 10, 2026'), 'background-color')).not.toBe(canvas);
    expect(await computed(inner(page, 'December 20, 2026'), 'background-color')).not.toBe(canvas);
    expect(await computed(inner(page, 'December 15, 2026'), 'border-bottom-width')).toBe('2px');
    expect(await computed(inner(page, 'December 15, 2026'), 'border-bottom-color')).not.toBe(canvas);
    expect(await computed(inner(page, 'December 25, 2026'), 'border-bottom-width')).not.toBe('2px');
    const underline = await start.evaluate((input) => getComputedStyle(input.parentElement as HTMLElement, '::after').backgroundColor);
    expect(underline).not.toBe(canvas);
  });

  test('a chosen time takes the system highlight', async ({ page }) => {
    await page.getByTestId('moment').click();
    const hours = dialog(page).getByRole('listbox', { name: 'Hour' });
    const chosen = hours.getByRole('option', { selected: true });
    const plain = hours.getByRole('option', { selected: false }).first();
    expect(await computed(chosen, 'background-color')).not.toBe(await computed(plain, 'background-color'));
  });
});

test.describe('Forced colors: Tooltip (specs/tooltip.md)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#tooltip');
    await page.waitForFunction(() => Boolean((window as unknown as { __tooltipLab?: unknown }).__tooltipLab));
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
    await page.evaluate(() => (window as unknown as { __tooltipLab: { set(p: unknown): void } }).__tooltipLab.set({ open: true }));
    await expect(page.locator('.ads-tooltip:visible')).toBeVisible();
  });

  test('the box has a border in a system color, so it does not melt into the page', async ({ page }) => {
    const box = page.locator('.ads-tooltip:visible');
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await computed(box, 'border-top-width')).toBe('1px');
    expect(await computed(box, 'border-top-style')).toBe('solid');
    expect(await computed(box, 'border-top-color')).not.toBe(canvas);
  });

  test('the arrow is filled with a system color, so it is visible and matches the border of the box', async ({ page }) => {
    const arrow = page.locator('[role="tooltip"]:visible .ads-popup-arrow > span');
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await computed(arrow, 'background-color')).not.toBe(canvas);
    expect(await computed(arrow, 'background-color')).toBe(await computed(page.locator('.ads-tooltip:visible'), 'border-top-color'));
  });

  test('the text differs from the box behind it', async ({ page }) => {
    const box = page.locator('.ads-tooltip:visible');
    expect(await computed(box, 'color')).not.toBe(await computed(box, 'background-color'));
  });
});

test.describe('Forced colors: Popover (specs/popover.md)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#popover');
    await page.waitForFunction(() => Boolean((window as unknown as { __popoverLab?: unknown }).__popoverLab));
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
    await page.evaluate(() => (window as unknown as { __popoverLab: { set(p: unknown): void } }).__popoverLab.set({ open: true }));
    await expect(page.locator('.ads-popover:visible')).toBeVisible();
  });

  test('the card has a border in a system color, so it does not melt into the page', async ({ page }) => {
    const card = page.locator('.ads-popover:visible');
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await computed(card, 'border-top-width')).toBe('1px');
    expect(await computed(card, 'border-top-style')).toBe('solid');
    expect(await computed(card, 'border-top-color')).not.toBe(canvas);
  });

  test('the arrow is filled with the color of the border', async ({ page }) => {
    const arrow = page.locator('.ads-popup-popover:visible .ads-popup-arrow > span');
    expect(await computed(arrow, 'background-color')).toBe(await computed(page.locator('.ads-popover:visible'), 'border-top-color'));
  });
});

test.describe('Forced colors: Popconfirm (specs/popconfirm.md)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#popconfirm');
    await page.waitForFunction(() => Boolean((window as unknown as { __popconfirmLab?: unknown }).__popconfirmLab));
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
    await page.evaluate(() => (window as unknown as { __popconfirmLab: { set(p: unknown): void } }).__popconfirmLab.set({ open: true }));
    await expect(page.locator('.ads-popover:visible')).toBeVisible();
  });

  test('the card has a border and the warning mark is drawn in a system color, not the page color', async ({ page }) => {
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const card = page.locator('.ads-popover:visible');
    expect(await computed(card, 'border-top-style')).toBe('solid');
    expect(await computed(card, 'border-top-color')).not.toBe(canvas);
    expect(await computed(card.locator('.ads-popconfirm-icon svg'), 'fill')).not.toBe(canvas);
    const system = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('span'));
      probe.style.color = 'CanvasText';
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    });
    expect(await computed(card.locator('.ads-popconfirm-icon'), 'color')).toBe(system);
  });
});

test.describe('Forced colors: Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#form');
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    // If an engine ignored the emulation, every test below would pass for the wrong reason.
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  /** The text colour of the page as the browser computes it in this mode. */
  const textColor = (page: Page) => page.evaluate(() => getComputedStyle(document.body).color);

  /** Whether the engine replaces the colours of the author (Chromium and Firefox do; WebKit only matches the media query). */
  const engineAdjustsColors = (page: Page) =>
    page.evaluate(() => {
      const probe = document.createElement('span');
      probe.style.color = 'rgb(1, 2, 3)';
      document.body.append(probe);
      const adjusted = getComputedStyle(probe).color !== 'rgb(1, 2, 3)';
      probe.remove();
      return adjusted;
    });

  test('form: a message, the star and the icons stay visible, in the system text colour where the engine applies it', async ({ page }) => {
    const text = await textColor(page);
    const adjusts = await engineAdjustsColors(page);
    await page.getByTestId('input-user').fill('a');
    await page.getByTestId('input-user').fill('');
    const message = page.getByTestId('item-user').locator('.ads-form-item-help-item');
    await expect(message).toBeVisible();
    // The message is text: it stays readable. Where the engine applies the system palette, it is the system colour and
    // not the danger red; WebKit keeps the author colour (which the accessible tokens keep readable) and is checked as visible.
    if (adjusts) {
      await expect(message).toHaveCSS('color', text);
      expect(await computed(page.getByTestId('item-user').locator('.ads-form-item-mark'), 'color')).toBe(text);
    } else {
      await expect(message).not.toHaveCSS('color', 'rgba(0, 0, 0, 0)');
    }
    for (const status of ['success', 'warning', 'error', 'validating']) {
      const icon = page.getByTestId(`f-item-${status}`).locator('.ads-form-feedback');
      await expect(icon).toBeVisible();
      await expect(icon).toHaveCSS('color', adjusts ? text : await computed(icon, 'color'));
    }
  });

  test('form: the icons of the statuses are told apart by their shape, which does not depend on colour', async ({ page }) => {
    const shapes = new Set<string>();
    for (const status of ['success', 'warning', 'error', 'validating']) {
      shapes.add(await page.getByTestId(`f-item-${status}`).locator('.ads-form-feedback svg').innerHTML());
    }
    expect(shapes.size).toBe(4);
  });

  test('form: the help icon of a label keeps a visible focus ring', async ({ page }) => {
    await page.getByTestId('input-user').focus();
    await page.keyboard.press('Tab');
    const icon = page.getByTestId('item-pass').getByRole('button', { name: 'More information' });
    await expect(icon).toBeFocused();
    expect(await computed(icon, 'outline-style')).toBe('solid');
    expect(await computed(icon, 'outline-width')).not.toBe('0px');
  });
});

// Ant Design's own Spin vanishes in this mode: its dots are backgrounds, which the system replaces with Canvas (found
// 2026-11-17 on their public demo). Ours draws the dots and the ring with system colors (specs/spin.md, A11y).
test.describe('Forced colors: Spin (specs/spin.md)', () => {
  type SpinLab = { set(next: { props: Record<string, unknown>; content: string }): void };
  const mountSpin = (page: Page, props: Record<string, unknown>, content = 'none') =>
    page.evaluate((args) => (window as unknown as { __spinLab: SpinLab }).__spinLab.set(args), { props, content });

  test.beforeEach(async ({ page }) => {
    await page.goto('/#spin');
    await page.waitForFunction(() => Boolean((window as unknown as { __spinLab?: unknown }).__spinLab));
    await page.emulateMedia({ forcedColors: 'active' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  const canvas = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test('the dots are drawn in a system color, not in Canvas, so the indicator stays visible', async ({ page }) => {
    await mountSpin(page, { 'aria-label': 'Loading' });
    const dots = page.locator('.ads-spin-dots > span');
    await expect(dots).toHaveCount(4);
    for (let index = 0; index < 4; index += 1) {
      expect(await computed(dots.nth(index), 'background-color'), `dot ${index}`).not.toBe(await canvas(page));
    }
    // Where the engine knows the property, the dots opt out of the adjustment that would turn them into Canvas.
    if (await page.evaluate(() => CSS.supports('forced-color-adjust', 'none'))) {
      expect(await computed(dots.first(), 'forced-color-adjust')).toBe('none');
    }
  });

  test('the dots of every size and of an embedded Spin stay visible too', async ({ page }) => {
    for (const size of ['small', 'medium', 'large']) {
      await mountSpin(page, { size, 'aria-label': 'Loading' }, size === 'large' ? 'text' : 'none');
      expect(await computed(page.locator('.ads-spin-dots > span').first(), 'background-color'), size).not.toBe(await canvas(page));
    }
  });

  test('the ring: the arc and the track are in system colors that differ from Canvas and from each other', async ({ page }) => {
    await mountSpin(page, { percent: 40, 'aria-label': 'Upload' });
    const arc = await computed(page.locator('.ads-spin-ring-arc'), 'stroke');
    const track = await computed(page.locator('.ads-spin-ring-track'), 'stroke');
    expect(arc).not.toBe(await canvas(page));
    expect(track).not.toBe(await canvas(page));
    expect(arc).not.toBe(track);
  });

  test('fullscreen: the dots and the text differ from the backdrop behind them', async ({ page }) => {
    await mountSpin(page, { fullscreen: true, description: 'Loading' });
    const backdrop = await computed(page.locator('.ads-spin-fullscreen'), 'background-color');
    expect(await computed(page.locator('.ads-spin-dots > span').first(), 'background-color')).not.toBe(backdrop);
    expect(await computed(page.locator('.ads-spin-description'), 'color')).not.toBe(backdrop);
  });
});

test.describe('Forced colors: Typography (specs/typography.md)', () => {
  type TypographyLab = { set(config: { kind: string; text: string; props: Record<string, unknown> }): void };
  const mountPart = (page: Page, props: Record<string, unknown> = {}, kind = 'paragraph') =>
    page.evaluate((args) => (window as unknown as { __typographyLab: TypographyLab }).__typographyLab.set(args), { kind, text: 'Highlighted', props });
  const canvas = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test.beforeEach(async ({ page }) => {
    await page.goto('/#typography');
    await page.waitForFunction(() => Boolean((window as unknown as { __typographyLab?: unknown }).__typographyLab));
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  test('mark keeps a highlight that differs from the page and from its text', async ({ page }) => {
    await mountPart(page, { mark: true });
    const mark = page.locator('#host mark');
    const background = await computed(mark, 'background-color');
    expect(background).not.toBe(await canvas(page));
    expect(await computed(mark, 'color')).not.toBe(background);
  });

  test('code and kbd keep a border that differs from the page', async ({ page }) => {
    for (const [props, tag] of [[{ code: true }, 'code'], [{ keyboard: true }, 'kbd']] as const) {
      await mountPart(page, props);
      const element = page.locator(`#host ${tag}`);
      expect(await computed(element, 'border-top-width'), tag).toBe('1px');
      expect(await computed(element, 'border-top-color'), tag).not.toBe(await canvas(page));
    }
  });

  test('disabled text, a link and a button stay readable against the page', async ({ page }) => {
    await mountPart(page, { disabled: true, copyable: true });
    expect(await computed(page.locator('#host > .ads-typography'), 'color')).not.toBe(await canvas(page));
    expect(await computed(page.getByRole('button', { name: 'Copy' }), 'color')).not.toBe(await canvas(page));
    await mountPart(page, {}, 'link');
    expect(await computed(page.locator('#host > a'), 'color')).not.toBe(await canvas(page));
  });

  test('a plain link of the article has the color of a TypographyLink, the one the system gives to links', async ({ page }) => {
    await mountPart(page, {}, 'article');
    const own = await computed(page.locator('#in a.ads-typography-link[href]'), 'color');
    expect(own).not.toBe(await canvas(page));
    await expect(page.locator('#in .links a[href]')).toHaveCSS('color', own);
    await expect(page.locator('#out a.in-part')).toHaveCSS('color', own);
  });

  test('the shimmer is dropped: the text is painted, not filled with a transparent color', async ({ page }) => {
    await mountPart(page, { shimmer: true }, 'text');
    const part = page.locator('#host > .ads-typography');
    expect(await computed(part, '-webkit-text-fill-color')).not.toBe('rgba(0, 0, 0, 0)');
    expect(await computed(part, 'color')).not.toBe(await canvas(page));
    expect(await computed(part, 'animation-name')).toBe('none');
  });
});

// SVG fills are not replaced by the system in forced colors. The filled default picture of the Empty keeps its fills, which
// stay visible on a light and on a dark canvas; the simple picture is an outline drawing, so its lines are drawn like text.
test.describe('Forced colors: Empty (specs/empty.md)', () => {
  type EmptyLab = { set(next: { props: Record<string, unknown> }): void };
  const mountEmpty = (page: Page, props: Record<string, unknown> = {}) =>
    page.evaluate((args) => (window as unknown as { __emptyLab: EmptyLab }).__emptyLab.set(args), { props });
  const system = (page: Page, keyword: string) =>
    page.evaluate((name) => {
      const probe = document.createElement('div');
      probe.style.forcedColorAdjust = 'none';
      probe.style.color = name;
      document.body.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    }, keyword);

  for (const scheme of ['light', 'dark'] as const) {
    test.describe(`on a ${scheme} canvas`, () => {
      test.beforeEach(async ({ page }) => {
        await page.goto('/#empty');
        await page.waitForFunction(() => Boolean((window as unknown as { __emptyLab?: unknown }).__emptyLab));
        await page.emulateMedia({ forcedColors: 'active', colorScheme: scheme });
        expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
      });

      test('the simple picture is drawn in the text color on the canvas, without its shadow', async ({ page }) => {
        await mountEmpty(page, { image: 'simple' });
        const lines = page.locator('.ads-empty-image-simple .lines');
        expect(await computed(lines, 'stroke')).toBe(await system(page, 'CanvasText'));
        expect(await computed(page.locator('.ads-empty-image-simple .front'), 'fill')).toBe(await system(page, 'Canvas'));
        expect(await computed(page.locator('.ads-empty-image-simple .shadow'), 'fill')).toBe('rgba(0, 0, 0, 0)');
      });

      test('the default picture is still painted, and the text is read in the system color', async ({ page }) => {
        await mountEmpty(page);
        const canvasColor = await system(page, 'Canvas');
        for (const selector of ['.strong', '.line']) {
          expect(await computed(page.locator(`.ads-empty-image-default ${selector}`).first(), 'fill'), selector).not.toBe(canvasColor);
        }
        expect(await computed(page.locator('.ads-empty-description'), 'color')).not.toBe(canvasColor);
      });
    });
  }
});

test.describe('Forced colors: the Tree', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#tree');
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  const item = (page: Page, id: string, name: string) => page.getByTestId(id).getByRole('treeitem', { name, exact: true });

  test('a selected title takes the colors of a selection; lines and the box of a partly checked node stay', async ({ page }) => {
    const apple = item(page, 'main', 'apple').locator('.ads-tree-content');
    const plain = item(page, 'main', 'herb').locator('.ads-tree-content');
    await apple.click();
    await page.mouse.move(0, 0);
    expect(await computed(apple, 'background-color')).not.toBe(await computed(plain, 'background-color'));
    const folder = item(page, 'files', 'herb');
    await folder.locator('.ads-tree-content').click();
    expect(await computed(folder.locator('.ads-tree-content'), 'background-color')).not.toBe(await computed(item(page, 'files', 'grain').locator('.ads-tree-content'), 'background-color'));
    expect(await computed(item(page, 'lines', 'apple').locator('.ads-tree-indent-unit'), 'border-left-style', '::before')).toBe('solid');
    const half = item(page, 'main', 'citrus').locator('.ads-checkbox-icon');
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await computed(half, 'background-color', '::after')).not.toBe(canvas);
  });

  test('the node with focus has an outline, in a directory too', async ({ page }) => {
    for (const id of ['main', 'files']) {
      await item(page, id, 'herb').focus();
      await page.keyboard.press('ArrowUp');
      const outline = await page.evaluate(() => {
        const content = document.activeElement!.querySelector('.ads-tree-content')!;
        const style = getComputedStyle(content);
        return { style: style.outlineStyle, inTree: document.activeElement!.getAttribute('role') };
      });
      expect(outline, id).toEqual({ style: 'solid', inTree: 'treeitem' });
    }
  });
});

test.describe('Forced colors: the Table', () => {
  /** A color of the system as the browser writes it. */
  const systemColor = (page: Page, name: string) =>
    page.evaluate((color) => {
      const probe = document.createElement('i');
      probe.style.setProperty('forced-color-adjust', 'none');
      probe.style.backgroundColor = color;
      document.body.append(probe);
      const written = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return written;
    }, name);

  test.beforeEach(async ({ page }) => {
    await page.goto('/#table');
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  test('a selected row, the active sort caret, an applied filter and the expand mark keep a system color', async ({ page }) => {
    const table = page.getByTestId('basic');
    const row = table.locator('tbody > tr').first();
    const other = table.locator('tbody > tr').nth(1);
    await row.getByRole('checkbox').check();
    await page.mouse.move(0, 0);
    expect(await computed(row.locator('td').nth(1), 'background-color')).not.toBe(await computed(other.locator('td').nth(1), 'background-color'));

    await table.getByRole('button', { name: 'Age', exact: true }).click();
    const up = table.locator('.ads-table-column-sorter-up').nth(1);
    const down = table.locator('.ads-table-column-sorter-down').nth(1);
    expect(await computed(up, 'color')).not.toBe(await computed(down, 'color'));

    const expand = page.getByTestId('expand').getByRole('button', { name: 'Expand row' }).first();
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await computed(expand, 'background-color', '::before')).not.toBe(canvas);
  });

  test('a selected row keeps its colors under the mouse', async ({ page }) => {
    const row = page.getByTestId('basic').locator('tbody > tr').first();
    const cell = row.locator('td').nth(1);
    await row.getByRole('checkbox').check();
    await page.mouse.move(0, 0);
    const highlight = await systemColor(page, 'Highlight');
    const text = await systemColor(page, 'HighlightText');
    await expect(cell).toHaveCSS('background-color', highlight);
    await cell.hover();
    expect(await row.evaluate((element) => element.matches(':hover'))).toBe(true);
    // Past the transition of the hover: the colors have to be these when it is over.
    await page.waitForTimeout(400);
    await expect(cell).toHaveCSS('background-color', highlight);
    await expect(cell).toHaveCSS('color', text);
  });

  test('the links and our text in a selected row have the color of its text; a button or a tag with a fill of its own keeps its colors', async ({ page }) => {
    await page.goto('/?case=links#table-edge');
    const [selected, other] = [page.locator('tbody > tr').first(), page.locator('tbody > tr').nth(1)];
    await page.mouse.move(0, 0);
    const [fill, text] = [await systemColor(page, 'Highlight'), await systemColor(page, 'HighlightText')];
    const lost = ['a[href="#own"]', 'a b', 'a[href="#ours"]', '.ads-btn-link', '.ads-typography-secondary', '.ads-typography-copy', '.ads-typography code'];
    for (const part of lost) {
      await expect(selected.locator(part), part).toHaveCSS('color', text);
      await expect(selected.locator(part), part).toHaveCSS('background-color', fill);
    }
    for (const name of ['button', 'tag']) {
      const link = selected.locator('a').filter({ hasText: name });
      expect(await computed(link, 'color'), name).not.toBe(await computed(link, 'background-color'));
    }
    expect(await computed(other.locator('a').first(), 'background-color')).not.toBe(fill);
  });

  test('the resize handle shows its focus in a system color, and at rest it paints nothing', async ({ page }) => {
    const handle = page.getByTestId('resize').getByRole('separator').first();
    expect(await computed(handle, 'background-color', '::after')).toBe('rgba(0, 0, 0, 0)');
    const highlight = await systemColor(page, 'Highlight');
    await handle.focus();
    await expect.poll(() => computed(handle, 'background-color', '::after')).toBe(highlight);
  });
});

test.describe('Forced colors: Input (specs/input.md)', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await page.goto('/#field-click');
    await expect(page.locator('[data-case="plain"] input')).toBeVisible();
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  const boxOf = (page: Page, name: string) => page.locator(`[data-case="${name}"] .ads-input`).first();

  // At rest the focus is told by the border color and a shadow ring, which this mode replaces and drops.
  test('a focused field, a text area and a code cell draw an outline in a system color; a field at rest does not', async ({ page }) => {
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    for (const name of ['plain', 'prefix', 'textarea', 'otp']) {
      const box = boxOf(page, name);
      expect(await computed(box, 'outline-style'), name).toBe('none');
      await box.locator('input, textarea').first().focus();
      expect(await computed(box, 'outline-style'), name).toBe('solid');
      expect(await computed(box, 'outline-width'), name).toBe('2px');
      expect(await computed(box, 'outline-color'), name).not.toBe(canvas);
    }
  });

  test('a field keeps its border in a system color, so it does not melt into the page', async ({ page }) => {
    const canvas = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const box = boxOf(page, 'plain');
    expect(await computed(box, 'border-top-width')).toBe('1px');
    expect(await computed(box, 'border-top-color')).not.toBe(canvas);
  });
});

// A tag is drawn with a fill the system drops: its border shows instead, a checked CheckableTag is the system highlight and
// an unchecked one is not, a disabled tag is GrayText (specs/tag.md).
test.describe('Forced colors: Tag', () => {
  const system = (page: Page, keyword: string) =>
    page.evaluate((name) => {
      const probe = document.createElement('div');
      probe.style.forcedColorAdjust = 'none';
      probe.style.color = name;
      document.body.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    }, keyword);

  test.beforeEach(async ({ page }) => {
    await page.goto('/#tag');
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  test('a tag shows its border in the text color', async ({ page }) => {
    const tag = page.getByTestId('red');
    expect(await computed(tag, 'border-top-color')).toBe(await system(page, 'CanvasText'));
    expect(await computed(tag, 'border-top-width')).toBe('1px');
  });

  test('a checked CheckableTag is the highlight, an unchecked one is not', async ({ page }) => {
    await page.getByTestId('happy').click();
    await page.mouse.move(0, 0);
    const highlight = await system(page, 'Highlight');
    expect(await computed(page.getByTestId('happy'), 'background-color')).toBe(highlight);
    expect(await computed(page.getByTestId('sad'), 'background-color')).not.toBe(highlight);
    expect(await computed(page.getByTestId('sad'), 'border-top-color')).not.toBe(await system(page, 'Canvas'));
  });

  test('a disabled tag and a disabled CheckableTag are GrayText', async ({ page }) => {
    const gray = await system(page, 'GrayText');
    expect(await computed(page.getByTestId('disabled'), 'color')).toBe(gray);
    expect(await computed(page.getByTestId('chk-disabled'), 'color')).toBe(gray);
  });

  test('a disabled checked CheckableTag is filled with GrayText, a disabled unchecked one is not', async ({ page }) => {
    const gray = await system(page, 'GrayText');
    const canvas = await system(page, 'Canvas');
    const checked = page.getByTestId('chk-disabled-checked');
    expect(await computed(checked, 'background-color')).toBe(gray);
    expect(await computed(checked, 'border-top-color')).toBe(gray);
    expect(await computed(checked, 'color')).toBe(canvas);
    expect(await computed(page.getByTestId('chk-disabled'), 'background-color')).toBe(canvas);
  });
});

// The fill and the ring of a badge are dropped by the system: a border draws the number and the ribbon, and fills a dot
// (specs/badge.md).
test.describe('Forced colors: Badge', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#badge');
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  });

  test('the number and the ribbon have a border in the text color; the size of the number stays', async ({ page }) => {
    const text = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('div'));
      probe.style.color = 'CanvasText';
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    });
    for (const mark of [page.getByTestId('five').locator('.ads-badge-indicator'), page.getByTestId('ribbon').locator('.ads-badge-ribbon-strip')]) {
      expect(await computed(mark, 'border-top-width')).toBe('1px');
      expect(await computed(mark, 'border-top-color')).toBe(text);
    }
    expect((await page.getByTestId('five').locator('.ads-badge-indicator').boundingBox())!.height).toBe(20);
    // The system paints a plate behind a text: it has to stay inside the border, in the small size too.
    for (const id of ['five', 'small']) {
      const inside = await page.getByTestId(id).locator('.ads-badge-indicator').evaluate((mark) => {
        const outer = mark.getBoundingClientRect();
        const text = mark.querySelector('.ads-badge-char')!.getBoundingClientRect();
        return text.top >= outer.top + 1 && text.bottom <= outer.bottom - 1;
      });
      expect(inside, id).toBe(true);
    }
    const dot = page.getByTestId('dot').locator('.ads-badge-indicator');
    expect(await computed(dot, 'border-top-width')).toBe('3px');
    expect(await computed(dot, 'border-top-color')).toBe(text);
  });
});

// The fill of a skeleton is dropped by the system: an outline draws its shapes and takes no room (specs/skeleton.md).
test.describe('Forced colors: Skeleton', () => {
  test('every shape has an outline in a system color, and the light is off', async ({ page }) => {
    await page.goto('/#skeleton');
    await page.emulateMedia({ forcedColors: 'active' });
    const gray = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('div'));
      probe.style.color = 'GrayText';
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    });
    for (const shape of [page.getByTestId('big').locator('.ads-skeleton-title'), page.getByTestId('big').locator('.ads-skeleton-avatar'), page.getByTestId('image')]) {
      expect(await computed(shape, 'outline-style')).toBe('solid');
      expect(await computed(shape, 'outline-width')).toBe('1px');
      expect(await computed(shape, 'outline-color')).toBe(gray);
      expect(await computed(shape, 'background-image')).toBe('none');
    }
    expect((await page.getByTestId('image').boundingBox())!.width).toBe(96);
  });
});

// The selected tab is told by a color, a strip or a background; a hidden state would be no state (specs/tabs.md).
test.describe('Forced colors: Tabs', () => {
  test('the selected tab has a strip, or an outline on a card, in a system color', async ({ page }) => {
    await page.goto('/#tabs');
    await page.emulateMedia({ forcedColors: 'active' });
    const highlight = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('div'));
      probe.style.cssText = 'forced-color-adjust: none; color: Highlight';
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    });
    expect(await computed(page.getByTestId('line-medium').locator('.ads-tabs-indicator'), 'background-color')).toBe(highlight);
    const cards = page.getByTestId('card-medium').getByRole('tab');
    expect(await computed(cards.first(), 'outline-style')).toBe('solid');
    expect(await computed(cards.nth(1), 'outline-style')).toBe('none');
  });
});

// The system drops the shadow of a borderless card and of a raised one: a line stands in its place (specs/card.md).
test.describe('Forced colors: Card', () => {
  test('a borderless card has an outline, a raised card and cell are marked', async ({ page }) => {
    await page.goto('/#card');
    await page.emulateMedia({ forcedColors: 'active' });
    const highlight = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('div'));
      probe.style.cssText = 'forced-color-adjust: none; color: Highlight';
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    });
    await expect(page.getByTestId('borderless')).toHaveCSS('outline-style', 'solid');
    await page.getByTestId('hover').hover();
    await expect(page.getByTestId('hover')).toHaveCSS('border-top-color', highlight);
    await page.getByTestId('hover-borderless').hover();
    await expect(page.getByTestId('hover-borderless')).toHaveCSS('outline-color', highlight);
    const cell = page.getByTestId('cells-plain').locator('.ads-card-grid').first();
    await cell.hover();
    await expect(cell).toHaveCSS('outline-color', highlight);
  });
});

test.describe('Forced colors: Divider (specs/divider.md)', () => {
  type DividerLab = { set(next: Record<string, unknown>): void };
  const show = (page: Page, scene: Record<string, unknown>) =>
    page.evaluate((args) => (window as unknown as { __dividerLab: DividerLab }).__dividerLab.set(args), { props: {}, ...scene });
  const system = (page: Page, keyword: string) =>
    page.evaluate((name) => {
      const probe = document.createElement('div');
      probe.style.forcedColorAdjust = 'none';
      probe.style.color = name;
      document.body.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    }, keyword);

  test.beforeEach(async ({ page }) => {
    await page.goto('/#divider');
    await page.waitForFunction(() => Boolean((window as unknown as { __dividerLab?: unknown }).__dividerLab));
    await page.emulateMedia({ forcedColors: 'active' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  test('every form of the line is drawn in the text color, so it stays visible', async ({ page }) => {
    const text = await system(page, 'CanvasText');
    const divider = page.getByTestId('divider');
    await show(page, {});
    expect(await computed(divider, 'border-top-color')).toBe(text);
    await show(page, { title: 'Title' });
    for (const rail of await divider.locator('.ads-divider-rail').all()) {
      expect(await computed(rail, 'border-top-color')).toBe(text);
    }
    await show(page, { props: { vertical: true }, place: 'paragraph' });
    expect(await computed(divider, 'border-left-color')).toBe(text);
  });
});

test.describe('Forced colors: Alert (specs/alert.md)', () => {
  test('every form keeps a border, and the icon and the cross are drawn in system colors', async ({ page }) => {
    await page.goto('/#alert');
    await page.waitForFunction(() => Boolean((window as unknown as { __alertLab?: unknown }).__alertLab));
    await page.emulateMedia({ forcedColors: 'active' });
    const system = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.style.forcedColorAdjust = 'none';
      probe.style.color = 'CanvasText';
      document.body.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    });
    const alert = page.getByTestId('alert');
    for (const props of [{}, { variant: 'filled' }, { banner: true }]) {
      await page.evaluate(
        (next) => (window as unknown as { __alertLab: { set(value: unknown): void } }).__alertLab.set(next),
        { props: { title: 'Saved', showIcon: true, closable: true, ...props } }
      );
      expect(await computed(alert, 'border-top-width')).toBe('1px');
      expect(await computed(alert, 'border-top-color')).toBe(system);
      expect(await computed(alert.locator('.ads-alert-icon'), 'color')).toBe(system);
    }
  });
});
