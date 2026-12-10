import { expect, test, type Locator, type Page } from '@playwright/test';

/*
 * specs/input.md, "A press on the box focuses the field": a real press inside the box of a field but outside its native
 * control puts the focus in the control, and a focused field keeps its focus and its caret.
 */

const row = (page: Page, name: string) => page.locator(`[data-case="${name}"]`);
/** The bordered box: the field itself, or the first cell of the one-time code. */
const boxOf = (page: Page, name: string) => row(page, name).locator('.ads-input').first();
const controlOf = (box: Locator) => box.locator('input, textarea').first();

type Point = { side: string; x: number; y: number };

/** The middle of every strip of the box that the control does not cover (at least 2 px wide). */
async function stripsOf(box: Locator): Promise<Point[]> {
  // A press by coordinates does not scroll: the box has to be in view first.
  await box.scrollIntoViewIfNeeded();
  return box.evaluate((element) => {
    const control = element.querySelector('input, textarea') as HTMLElement;
    const b = element.getBoundingClientRect();
    const c = control.getBoundingClientRect();
    const style = getComputedStyle(element);
    const top = b.top + parseFloat(style.borderTopWidth);
    const bottom = b.bottom - parseFloat(style.borderBottomWidth);
    const left = b.left + parseFloat(style.borderLeftWidth);
    const right = b.right - parseFloat(style.borderRightWidth);
    const cx = (c.left + c.right) / 2;
    const cy = (c.top + c.bottom) / 2;
    const points: { side: string; x: number; y: number }[] = [];
    if (c.top - top >= 2) points.push({ side: 'top', x: cx, y: (top + c.top) / 2 });
    if (bottom - c.bottom >= 2) points.push({ side: 'bottom', x: cx, y: (c.bottom + bottom) / 2 });
    // The left and right strips are the box's own padding, outside every part.
    const parts = [...element.children].map((child) => child.getBoundingClientRect()).filter((r) => r.width > 0);
    const first = Math.min(...parts.map((r) => r.left));
    const last = Math.max(...parts.map((r) => r.right));
    if (first - left >= 2) points.push({ side: 'left', x: (left + first) / 2, y: cy });
    if (right - last >= 2) points.push({ side: 'right', x: (last + right) / 2, y: cy });
    return points;
  });
}

async function pressAt(page: Page, point: { x: number; y: number }): Promise<void> {
  await page.mouse.click(point.x, point.y);
}

async function leaveFocus(page: Page): Promise<void> {
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await expect(page.locator('body')).toBeFocused();
}

/** Focus by a press on the text itself, then put the caret after the third character. */
async function focusWithCaret(control: Locator): Promise<void> {
  await control.click();
  await control.evaluate((element: HTMLInputElement | HTMLTextAreaElement) => element.setSelectionRange(3, 3));
}

const caretOf = (control: Locator) =>
  control.evaluate((element: HTMLInputElement | HTMLTextAreaElement) => [element.selectionStart, element.selectionEnd]);

test.beforeEach(async ({ page }) => {
  await page.goto('/#field-click');
  await expect(row(page, 'plain')).toBeVisible();
});

const boxed = ['plain', 'large', 'small', 'clear', 'prefix', 'suffix', 'count', 'readonly', 'password', 'search'];

for (const name of boxed) {
  test(`press on the box focuses the field: ${name}`, async ({ page }) => {
    const box = boxOf(page, name);
    const control = controlOf(box);
    const points = await stripsOf(box);
    // Every size has a left and a right padding; the medium and large ones also have a top and a bottom one.
    expect(points.map((p) => p.side)).toEqual(expect.arrayContaining(['left', 'right']));
    if (name !== 'small') expect(points.map((p) => p.side)).toEqual(expect.arrayContaining(['top', 'bottom']));
    for (const point of points) {
      await leaveFocus(page);
      await pressAt(page, point);
      await expect(control, `${name}, ${point.side}`).toBeFocused();
    }
  });

  test(`press on the box keeps the focus and the caret: ${name}`, async ({ page }) => {
    const box = boxOf(page, name);
    const control = controlOf(box);
    for (const point of await stripsOf(box)) {
      await focusWithCaret(control);
      await pressAt(page, point);
      await expect(control, `${name}, ${point.side}`).toBeFocused();
      expect(await caretOf(control), `${name}, ${point.side}`).toEqual([3, 3]);
    }
  });
}

test('press on the prefix, the suffix and the count focuses the field', async ({ page }) => {
  for (const [name, part] of [
    ['prefix', '.ads-input-prefix'],
    ['suffix', '.ads-input-suffix'],
    ['count', '.ads-input-count']
  ] as const) {
    await leaveFocus(page);
    await boxOf(page, name).locator(part).click();
    await expect(controlOf(boxOf(page, name)), name).toBeFocused();
  }
});

test('press on the count row of a text area focuses it and keeps its caret', async ({ page }) => {
  const box = boxOf(page, 'textarea');
  const area = box.locator('textarea');
  const count = box.locator('.ads-input-count');
  await leaveFocus(page);
  await count.click();
  await expect(area).toBeFocused();
  await focusWithCaret(area);
  await count.click();
  await expect(area).toBeFocused();
  expect(await caretOf(area)).toEqual([3, 3]);
  // The strip beside the count, at the bottom left of the box.
  await box.scrollIntoViewIfNeeded();
  const point = await box.evaluate((element) => {
    const b = element.getBoundingClientRect();
    const c = element.querySelector('.ads-input-count')!.getBoundingClientRect();
    return { x: b.left + 4, y: (c.top + c.bottom) / 2 };
  });
  await leaveFocus(page);
  await pressAt(page, point);
  await expect(area).toBeFocused();
});

test('press on the box of a one-time code cell focuses a cell', async ({ page }) => {
  const box = boxOf(page, 'otp');
  const points = await stripsOf(box);
  expect(points.length).toBeGreaterThan(0);
  for (const point of points) {
    await leaveFocus(page);
    await pressAt(page, point);
    await expect(row(page, 'otp').locator('input:focus')).toHaveCount(1);
  }
});

test('the clear button still clears and leaves the focus in the field', async ({ page }) => {
  const box = boxOf(page, 'clear');
  await leaveFocus(page);
  await box.locator('.ads-input-clear').click();
  await expect(controlOf(box)).toHaveValue('');
  await expect(controlOf(box)).toBeFocused();
});

test('the password toggle keeps its own press', async ({ page }) => {
  const box = boxOf(page, 'password');
  const control = controlOf(box);
  await expect(control).toHaveAttribute('type', 'password');
  await box.locator('button').click();
  await expect(control).toHaveAttribute('type', 'text');
});

test('a button of the consumer in the suffix keeps its own press', async ({ page }) => {
  await leaveFocus(page);
  await page.getByTestId('suffix-button').click();
  await expect(page.getByTestId('suffix-presses')).toHaveText('1');
  await expect(controlOf(boxOf(page, 'button'))).not.toBeFocused();
});

test('a disabled field takes no focus from a press on its box', async ({ page }) => {
  const box = boxOf(page, 'disabled');
  for (const point of await stripsOf(box)) {
    await leaveFocus(page);
    await pressAt(page, point);
    await expect(page.locator('body')).toBeFocused();
  }
});

test('a press on an addon does not focus the field', async ({ page }) => {
  await leaveFocus(page);
  await row(page, 'addon').locator('.ads-input-addon').click();
  await expect(controlOf(boxOf(page, 'addon'))).not.toBeFocused();
});
