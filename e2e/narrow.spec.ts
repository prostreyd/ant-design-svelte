import { expect, test, type Locator, type Page } from '@playwright/test';

// Controls in less room than they ask for: specs/space.md C15 and C16, specs/input.md (InputOTP), specs/form.md (inline layout, the
// tooltip of a label) and specs/select.md (a list wider than its field). Widths do not animate, so a rect read once is final.

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/#narrow');
  await expect(page.getByTestId('block-narrow')).toBeVisible();
});

async function box(locator: Locator) {
  const rect = await locator.boundingBox();
  if (!rect) throw new Error('the element has no box');
  return rect;
}

/** How far the widest visible descendant of a column ends past it, in px (0 when everything is inside). */
const past = (column: Locator) =>
  column.evaluate((element) => {
    const limit = element.getBoundingClientRect().right;
    const ends = [...element.querySelectorAll('*')]
      .filter((child) => getComputedStyle(child).position !== 'absolute' && child.getClientRects().length > 0)
      .map((child) => child.getBoundingClientRect().right - limit);
    return Math.max(0, Math.round(Math.max(...ends)));
  });

/** The texts in an element that are cut with an ellipsis. */
const cutTexts = (locator: Locator) =>
  locator.evaluate((element) =>
    [element, ...element.querySelectorAll('*')]
      // An inline box has no width of its own (Firefox still gives it a scroll width): the block around it is the one that cuts.
      .filter((child) => getComputedStyle(child).textOverflow === 'ellipsis' && child.clientWidth > 0 && child.scrollWidth > child.clientWidth + 1)
      .map((child) => child.textContent?.trim())
  );

const select = (page: Page, testId: string) => page.getByTestId(testId).locator('.ads-select');
const picker = (page: Page, testId: string) => page.getByTestId(testId).locator('.ads-picker');

test.describe('Space C15: a compact block with less room', () => {
  for (const [kind, id] of [['date', 'block'], ['time', 'time']] as const) {
    test(`${kind}: a Select keeps its value, the picker gives way`, async ({ page }) => {
      expect(await cutTexts(select(page, `${id}-narrow`))).toEqual([]);
      // The three can need a fraction of a px more than there is: the smallest widths of a value, an icon and a button.
      expect(await past(page.getByTestId(`${id}-narrow`))).toBeLessThanOrEqual(1);
      expect((await box(picker(page, `${id}-narrow`))).width).toBeGreaterThanOrEqual(40);
    });

    test(`${kind}: with room, a Select is close to the width it was given and the picker fills the rest`, async ({ page }) => {
      const column = page.getByTestId(`${id}-wide`);
      expect(await cutTexts(select(page, `${id}-wide`))).toEqual([]);
      expect((await box(select(page, `${id}-wide`))).width).toBeGreaterThan(120);
      const button = await box(column.locator('.ads-btn'));
      expect(button.x + button.width).toBeCloseTo((await box(column)).x + 377, 0);
    });
  }
});

test.describe('Space C15: a compact row that is not a block, with room to spare', () => {
  test('a date or a time beside a Select is seen whole, and the Select shows its value', async ({ page }) => {
    // Only the part after `#` changes, which loads nothing by itself.
    await page.goto('/#time-picker');
    await page.reload();
    const rows = page.getByTestId('beside-select');
    await expect(rows).toBeVisible();
    expect(
      await rows.locator('.ads-picker-input').evaluateAll((inputs) =>
        (inputs as HTMLInputElement[]).filter((input) => input.scrollWidth > input.clientWidth).map((input) => `${input.value}: ${input.scrollWidth} in ${input.clientWidth}`)
      )
    ).toEqual([]);
    expect(await cutTexts(rows)).toEqual([]);
    expect(await past(rows)).toBe(0);
  });
});

test.describe('Space C16: a compact row that is not a block', () => {
  test('it is no wider than its container: its controls shrink, and the value of the Select stays', async ({ page }) => {
    expect(await past(page.getByTestId('row-narrow'))).toBe(0);
    expect(await cutTexts(select(page, 'row-narrow'))).toEqual([]);
  });

  test('with room the controls have the widths they were given', async ({ page }) => {
    expect((await box(select(page, 'row-wide'))).width).toBe(90);
    expect((await box(page.getByTestId('row-wide').locator('.ads-input'))).width).toBe(150);
  });
});

test.describe('InputOTP: less room than the cells ask for', () => {
  const cells = (page: Page, id: string) => page.getByTestId(id).locator('.ads-input');

  test('the cells shrink together and the code stays inside', async ({ page }) => {
    expect(await past(page.getByTestId('otp-narrow'))).toBe(0);
    const widths = await cells(page, 'otp-narrow').evaluateAll((all) => all.map((cell) => Math.round(cell.getBoundingClientRect().width)));
    expect(widths).toHaveLength(6);
    expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
    expect(Math.min(...widths)).toBeGreaterThanOrEqual(16);
  });

  test('also as an item of a flex row', async ({ page }) => {
    expect(await past(page.getByTestId('otp-flex'))).toBe(0);
  });

  test('with room a cell is as wide as the field is high', async ({ page }) => {
    for (const cell of await cells(page, 'otp-wide').all()) expect((await box(cell)).width).toBeCloseTo(32, 1);
  });
});

test.describe('Form: an inline layout with less room', () => {
  test('an item that is wider than the form shrinks its control; the label stays beside it', async ({ page }) => {
    const column = page.getByTestId('inline-narrow');
    expect(await past(column)).toBe(0);
    const label = await box(column.locator('label').first());
    const field = await box(column.locator('.ads-input').first());
    // Beside the label (the room after it is part of the label), not under it.
    expect(field.x).toBeGreaterThanOrEqual(label.x + label.width - 0.5);
    expect(field.width).toBeGreaterThan(100);
  });

  test('with room the items stand in a row, as before', async ({ page }) => {
    const items = page.getByTestId('inline-wide').locator('.ads-form-item');
    const first = await box(items.nth(0));
    const second = await box(items.nth(1));
    expect(second.y).toBe(first.y);
    expect(second.x).toBeCloseTo(first.x + first.width + 16, 0);
  });
});

test.describe('Form: the tooltip of a label', () => {
  test('the icon stands before the colon, and does not touch the control', async ({ page }) => {
    const item = page.getByTestId('tooltip').locator('.ads-form-item').first();
    const label = await box(item.locator('label'));
    const icon = await box(item.getByRole('button', { name: 'More information' }));
    const colon = await box(item.locator('.ads-form-item-colon'));
    const control = await box(item.locator('.ads-input'));
    expect(icon.x).toBeGreaterThanOrEqual(label.x + label.width);
    expect(colon.x).toBeGreaterThanOrEqual(icon.x + icon.width);
    expect(control.x - (colon.x + colon.width)).toBeCloseTo(8, 0);
  });

  test('a label without a tooltip ends as far from the control', async ({ page }) => {
    const item = page.getByTestId('tooltip').locator('.ads-form-item').nth(1);
    const colon = await box(item.locator('.ads-form-item-colon'));
    expect((await box(item.locator('.ads-input'))).x - (colon.x + colon.width)).toBeCloseTo(8, 0);
  });
});

test.describe('Select: a list wider than its field', () => {
  test('on a phone of 320 px a list of 320 px is moved into the window', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.getByTestId('popup').getByRole('combobox').click();
    const panel = page.locator('[data-ads-overlay-keep]').filter({ visible: true });
    await expect(panel).toBeVisible();
    await expect.poll(async () => Math.round((await box(panel)).x)).toBe(0);
    expect((await box(panel)).width).toBeLessThanOrEqual(320);
  });
});
