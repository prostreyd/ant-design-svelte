import { expect, test, type Locator, type Page } from '@playwright/test';

// Space and its compact block in a real browser (specs/space.md): the gaps, the corners, the overlap and the layers of
// joined controls. It runs against the lab at `/#space` (e2e/fixtures/SpaceLab.svelte); the logic is in tests/Space*.test.ts.

type Box = { x: number; y: number; width: number; height: number; right: number; bottom: number };
const box = (locator: Locator): Promise<Box> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    const round = (value: number) => Math.round(value * 100) / 100;
    return { x: round(r.x), y: round(r.y), width: round(r.width), height: round(r.height), right: round(r.right), bottom: round(r.bottom) };
  });

/** The four corners of an element as `top-left top-right bottom-right bottom-left`, in pixels. */
const corners = (locator: Locator) =>
  locator.evaluate((element) => {
    const style = getComputedStyle(element);
    return [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius]
      .map((value) => parseFloat(value))
      .join(' ');
  });

/**
 * The visible boxes of a block, from the first to the last: of each direct child, the element that draws its border (for
 * an InputSearch both its field and its button).
 */
const parts = (page: Page, block: string) =>
  page.getByTestId(block).locator('.ads-btn, .ads-input, .ads-select, .ads-space-addon').filter({ visible: true });

const cornersOf = async (page: Page, block: string) => {
  const found: string[] = [];
  for (const part of await parts(page, block).all()) found.push(await corners(part));
  return found;
};

/** Whether `first` is what is drawn at the pixel where it and the control after it overlap. */
const onTheSeam = async (first: Locator) => {
  await first.scrollIntoViewIfNeeded();
  return first.evaluate((element) => {
    const r = element.getBoundingClientRect();
    const found = document.elementFromPoint(r.right - 0.5, r.y + r.height / 2);
    if (!found) throw new Error('the seam is outside the window');
    return element === found || element.contains(found);
  });
};

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#space');
  await expect(page.getByTestId('mixed')).toBeVisible();
});

test.describe('Space', () => {
  for (const [name, gap] of [['small', 8], ['medium', 16], ['large', 24], ['zero', 0]] as const) {
    test(`SP3: the gap of size ${name} is ${gap}px`, async ({ page }) => {
      const buttons = page.getByTestId(`gap-${name}`).getByRole('button');
      expect((await box(buttons.nth(1))).x - (await box(buttons.nth(0))).right).toBeCloseTo(gap, 1);
    });
  }

  test('SP3, SP5: a pair sets the gaps between columns and between rows of a row that wraps', async ({ page }) => {
    const row = page.getByTestId('gap-pair');
    expect(await row.evaluate((element) => [getComputedStyle(element).columnGap, getComputedStyle(element).rowGap])).toEqual(['12px', '20px']);
    const buttons = row.getByRole('button');
    const first = await box(buttons.nth(0));
    const second = await box(buttons.nth(1));
    expect(second.y - first.bottom).toBeCloseTo(20, 1);
    expect(second.right).toBeLessThanOrEqual((await box(row)).right + 0.5);
  });

  test('SP4: a row centers its elements, align moves them; an element of a column keeps its width, an item fills it', async ({ page }) => {
    const center = async (testId: string) => {
      const row = page.getByTestId(testId);
      const text = await box(row.locator('span').first());
      const large = await box(row.getByRole('button'));
      return { top: text.y - large.y, middle: text.y + text.height / 2 - (large.y + large.height / 2) };
    };
    expect(Math.abs((await center('centered')).middle)).toBeLessThanOrEqual(0.5);
    expect(Math.abs((await center('top')).top)).toBeLessThanOrEqual(0.5);
    const column = page.getByTestId('column');
    expect((await box(column.getByRole('button'))).width).toBeLessThan(150);
    expect((await box(column.locator('.stripe'))).width).toBeCloseTo(300, 0);
  });

  test('SP6: the separator stands between the items, with the gap at both sides, and not before the first', async ({ page }) => {
    const row = page.getByTestId('separated');
    const separators = row.locator('.ads-space-separator');
    await expect(separators).toHaveCount(3);
    await expect(separators.nth(0)).toBeHidden();
    await expect(separators.nth(1)).toBeVisible();
    const items = row.locator('.ads-space-item');
    const first = await box(items.nth(0));
    expect(first.x).toBeCloseTo((await box(row)).x, 1);
    const between = await box(separators.nth(1));
    expect(between.x - first.right).toBeCloseTo(8, 1);
    expect((await box(items.nth(1))).x - between.right).toBeCloseTo(8, 1);
  });
});

test.describe('SpaceCompact', () => {
  test('C2: only the outer corners of a block are round, in every kind of control', async ({ page }) => {
    // The addon, the input, the select, the field and the button of the search, and the last button.
    expect(await cornersOf(page, 'mixed')).toEqual(['6 0 0 6', '0 0 0 0', '0 0 0 0', '0 0 0 0', '0 0 0 0', '0 6 6 0']);
  });

  for (const block of ['block', 'mixed', 'solid', 'nested', 'wrapped', 'status', 'markup', 'size-large', 'size-small']) {
    test(`C3, C8: the neighbors of the block "${block}" overlap by one border, and nothing moves them apart`, async ({ page }) => {
      const drawn = parts(page, block);
      const count = await drawn.count();
      expect(count).toBeGreaterThan(1);
      for (let index = 1; index < count; index++) {
        // The field and the button of an InputSearch stand end to end, as outside a block (C13).
        const inside = await drawn.nth(index).evaluate((element) => element.matches('.ads-input-search-button'));
        const overlap = inside ? 0 : 1;
        expect((await box(drawn.nth(index))).x, `part ${index}`).toBeCloseTo((await box(drawn.nth(index - 1))).right - overlap, 1);
      }
    });
  }

  test('C4: a joined button inside the wrapper of a Tooltip comes on top under the pointer', async ({ page }) => {
    const first = page.getByTestId('wrapped').getByRole('button', { name: 'Tipped', exact: true });
    expect(await onTheSeam(first)).toBe(false);
    await first.hover();
    await expect.poll(() => onTheSeam(first)).toBe(true);
  });

  test('C1: a block of a parent’s width: the field fills what the button leaves, nothing sticks out', async ({ page }) => {
    const block = page.getByTestId('block');
    expect((await box(block)).width).toBe(360);
    const field = await box(block.locator('.ads-input'));
    const button = block.getByRole('button', { name: 'Send it' });
    const own = await box(button);
    expect(own.right).toBeCloseTo((await box(block)).right, 1);
    expect(field.width + own.width - 1).toBeCloseTo(360, 0);
    expect(await button.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  });

  test('C2: a vertical block rounds the top and the bottom, overlaps downward and gives its controls one width', async ({ page }) => {
    expect(await cornersOf(page, 'stack')).toEqual(['6 6 0 0', '0 0 0 0', '0 0 6 6']);
    const buttons = page.getByTestId('stack').getByRole('button');
    const [first, second, third] = [await box(buttons.nth(0)), await box(buttons.nth(1)), await box(buttons.nth(2))];
    expect(second.y).toBeCloseTo(first.bottom - 1, 1);
    expect(third.y).toBeCloseTo(second.bottom - 1, 1);
    expect([second.width, third.width]).toEqual([first.width, first.width]);
  });

  test('C5: a single control keeps all its corners', async ({ page }) => {
    expect(await cornersOf(page, 'single')).toEqual(['6 6 6 6']);
  });

  test('C6: blocks inside a block are joined as one', async ({ page }) => {
    expect(await cornersOf(page, 'nested')).toEqual(['6 0 0 6', '0 0 0 0', '0 0 0 0', '0 6 6 0']);
  });

  test('C8: controls inside the wrapper of a Tooltip are joined; a round button is square where it meets', async ({ page }) => {
    expect(await cornersOf(page, 'wrapped')).toEqual(['6 0 0 6', '0 0 0 0', '0 6 6 0']);
  });

  test('C2: the options of a Select written as markup do not count as the first control', async ({ page }) => {
    expect(await cornersOf(page, 'markup')).toEqual(['6 0 0 6', '0 6 6 0']);
  });

  test('C9: a button in the list of a joined Select is not joined', async ({ page }) => {
    await page.getByRole('combobox', { name: 'Markup two' }).click();
    const inside = page.getByRole('button', { name: 'In the list' });
    await expect(inside).toBeVisible();
    expect(await corners(inside)).toBe('6 6 6 6');
  });

  for (const [size, height, radius] of [['large', 40, 8], ['small', 24, 4]] as const) {
    test(`C7, A3: size ${size}: every control is ${height}px high, with the outer corners of the size`, async ({ page }) => {
      for (const part of await parts(page, `size-${size}`).all()) expect((await box(part)).height).toBe(height);
      const found = await cornersOf(page, `size-${size}`);
      // A button keeps one radius for every size.
      expect(found).toEqual([`${radius} 0 0 ${radius}`, '0 0 0 0', '0 0 0 0', '0 6 6 0']);
    });
  }

  test('C4, C12: the border of the control in use lies over its neighbors: hovered, then focused', async ({ page }) => {
    const buttons = page.getByTestId('solid').getByRole('button');
    const first = buttons.nth(0);
    expect(await onTheSeam(first), 'at rest the later neighbor lies over it').toBe(false);
    await first.hover();
    await expect.poll(() => onTheSeam(first)).toBe(true);
    // The focused one lies over the hovered one.
    await first.focus();
    await buttons.nth(1).hover();
    await expect.poll(() => onTheSeam(first)).toBe(true);
    const field = page.getByTestId('mixed').locator('.ads-input').first();
    await page.getByRole('textbox', { name: 'Site' }).focus();
    await expect.poll(() => onTheSeam(field)).toBe(true);
  });

  test('C4: a field with a status lies over a plain neighbor', async ({ page }) => {
    const wrong = page.getByTestId('status').locator('.ads-input').first();
    expect(await onTheSeam(wrong)).toBe(true);
  });

  test('C11: a solid button after a solid one has a line of its own at their seam; other seams keep their colors', async ({ page }) => {
    const buttons = page.getByTestId('solid').getByRole('button');
    const colors = () =>
      buttons.evaluateAll((all) => all.map((button) => ({ start: getComputedStyle(button).borderLeftColor, end: getComputedStyle(button).borderRightColor })));
    const found = await colors();
    const line = 'rgba(255, 255, 255, 0.4)';
    expect(found[0].start).not.toBe(line);
    expect(found[1].start).toBe(line);
    expect(found[2].start).toBe(line);
    expect(found[3].start).not.toBe(line);
    expect(found[4].start).not.toBe(line);
    // Under the pointer the line stays.
    await buttons.nth(1).hover();
    await expect(buttons.nth(1)).toHaveCSS('border-left-color', line);
    const stacked = page.getByTestId('stack').getByRole('button');
    await expect(stacked.nth(1)).toHaveCSS('border-top-color', line);
    await expect(stacked.nth(0)).not.toHaveCSS('border-top-color', line);
  });

  test('right-to-left: the first control stands at the right and keeps the corners there', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    expect(await cornersOf(page, 'mixed')).toEqual(['0 6 6 0', '0 0 0 0', '0 0 0 0', '0 0 0 0', '0 0 0 0', '6 0 0 6']);
    const children = page.getByTestId('mixed').locator(':scope > :visible');
    expect((await box(children.nth(1))).right).toBeCloseTo((await box(children.nth(0))).x + 1, 1);
  });

  test('forced colors: every joined control keeps a visible border, and the seams stay one border wide', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    for (const block of ['mixed', 'solid', 'stack']) {
      for (const part of await parts(page, block).all()) {
        const drawn = await part.evaluate((element) => {
          const style = getComputedStyle(element);
          return { style: style.borderTopStyle, width: parseFloat(style.borderTopWidth) };
        });
        expect(drawn, block).toEqual({ style: 'solid', width: 1 });
      }
    }
    const buttons = page.getByTestId('solid').getByRole('button');
    expect((await box(buttons.nth(1))).x).toBeCloseTo((await box(buttons.nth(0))).right - 1, 1);
  });

  test('the keyboard walks the controls in the order of the page', async ({ page, browserName }) => {
    // WebKit gives a button a Tab stop only with Option.
    const tab = () => page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await page.getByRole('combobox', { name: 'Zone' }).focus();
    await tab();
    await expect(page.getByRole('searchbox', { name: 'Find' })).toBeFocused();
    await tab();
    await expect(page.getByTestId('mixed').getByRole('button', { name: 'Go' })).toBeFocused();
    await tab();
    await expect(page.getByTestId('mixed').getByRole('button', { name: 'Last' })).toBeFocused();
  });
});
