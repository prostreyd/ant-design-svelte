// Chromium only (see the `testIgnore` of the other projects in playwright.config.ts): the Chrome DevTools Protocol is how a
// real IME composition is driven. A date typed with an input method (full-width digits, or a month written in its language) must
// not be taken, and the panel must not be entered, while the composition is still going on (specs/date-picker.md, F2).
import { expect, test } from '@playwright/test';

test.describe('DatePicker with a real IME (Chromium)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/#date-picker');
    await expect(page.getByTestId('basic')).toBeVisible();
  });

  test('IME: the Enter that confirms a composition takes nothing, the Enter after it takes the date', async ({ page, context }) => {
    const field = page.getByTestId('basic');
    const value = page.getByTestId('value');
    const session = await context.newCDPSession(page);
    await field.focus();
    await session.send('Input.imeSetComposition', { text: '2026-12-24', selectionStart: 10, selectionEnd: 10 });
    await expect(field).toHaveValue('2026-12-24');
    await page.keyboard.press('Enter');
    await expect(value).toHaveText('none');
    await session.send('Input.insertText', { text: '2026-12-24' });
    await expect(field).toHaveValue('2026-12-24');
    await expect(value).toHaveText('none');
    await page.keyboard.press('Enter');
    await expect(value).toHaveText('2026-12-24');
  });

  test('IME: Arrow Down during a composition stays with the input method', async ({ page, context }) => {
    const field = page.getByTestId('basic');
    const session = await context.newCDPSession(page);
    await field.focus();
    await session.send('Input.imeSetComposition', { text: '12', selectionStart: 2, selectionEnd: 2 });
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(100);
    await expect(field).toBeFocused();
    await session.send('Input.insertText', { text: '12' });
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => page.evaluate(() => document.activeElement?.getAttribute('role'))).toBe('gridcell');
  });

  test('IME: in a range the Enter of a composition does not go to the other end', async ({ page, context }) => {
    const inputs = page.getByTestId('stay').locator('input');
    const session = await context.newCDPSession(page);
    await inputs.first().focus();
    await session.send('Input.imeSetComposition', { text: '2026-12-02', selectionStart: 10, selectionEnd: 10 });
    await page.keyboard.press('Enter');
    await expect(inputs.first()).toBeFocused();
    await session.send('Input.insertText', { text: '2026-12-02' });
    await page.keyboard.press('Enter');
    await expect(inputs.last()).toBeFocused();
    await expect(inputs.first()).toHaveValue('2026-12-02');
  });
});
