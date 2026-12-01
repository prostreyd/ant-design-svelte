// Chromium only (see the `testIgnore` of the other projects in playwright.config.ts): the Chrome DevTools Protocol is how a
// real IME composition is driven. A time typed with an input method (full-width digits, or the words of AM and PM) must not
// be taken, and the panel must not be entered, while the composition is still going on (specs/time-picker.md, F2).
import { expect, test } from '@playwright/test';

test.describe('TimePicker with a real IME (Chromium)', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/#time-picker');
    await expect(page.getByTestId('basic')).toBeVisible();
  });

  test('IME: the Enter that confirms a composition takes nothing, the Enter after it takes the time', async ({ page, context }) => {
    const field = page.getByTestId('basic');
    const value = page.getByTestId('value');
    const session = await context.newCDPSession(page);
    await field.focus();
    await session.send('Input.imeSetComposition', { text: '12:34:56', selectionStart: 8, selectionEnd: 8 });
    await expect(field).toHaveValue('12:34:56');
    await page.keyboard.press('Enter');
    await expect(value).toHaveText('none');
    await session.send('Input.insertText', { text: '12:34:56' });
    await expect(field).toHaveValue('12:34:56');
    await expect(value).toHaveText('none');
    await page.keyboard.press('Enter');
    await expect(value).toHaveText('12:34:56');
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
    await expect.poll(() => page.evaluate(() => document.activeElement?.getAttribute('role'))).toBe('option');
  });

  test('IME: in a range the Enter of a composition does not go to the other end', async ({ page, context }) => {
    const inputs = page.getByTestId('shift').locator('input');
    const session = await context.newCDPSession(page);
    await inputs.first().focus();
    await session.send('Input.imeSetComposition', { text: '08:00:00', selectionStart: 8, selectionEnd: 8 });
    await page.keyboard.press('Enter');
    await expect(inputs.first()).toBeFocused();
    await session.send('Input.insertText', { text: '08:00:00' });
    await page.keyboard.press('Enter');
    await expect(inputs.last()).toBeFocused();
    await expect(inputs.first()).toHaveValue('08:00:00');
  });
});
