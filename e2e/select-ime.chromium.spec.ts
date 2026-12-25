// Chromium only: the Chrome DevTools Protocol is how a real IME composition is driven. The search field of the Select (specs/select.md,
// Quality matrix IME): a separator does not split a text that is still being composed. A real keyboard of a person is not checked.
import { expect, test } from '@playwright/test';

test('IME: a separator typed inside a composition splits the text only when the composition ends', async ({ page, context }) => {
  await page.goto('/#select-cases');
  const field = page.getByTestId('field');
  await expect(field).toBeVisible();
  await page.evaluate(() =>
    (window as unknown as { __selectCases: { set(patch: unknown): void } }).__selectCases.set({ props: { mode: 'tags', tokenSeparators: [' '], options: [] } })
  );
  const value = page.getByTestId('value');
  const session = await context.newCDPSession(page);
  await field.click();
  for (const text of ['n', 'ni', 'ni ', 'ni h', 'ni ha', 'ni hao']) {
    await session.send('Input.imeSetComposition', { text, selectionStart: text.length, selectionEnd: text.length });
    await expect(field).toHaveValue(text);
  }
  await expect(value).toHaveText('null');
  await session.send('Input.insertText', { text: '你 好' });
  await expect(value).toHaveText('["你","好"]');
  await expect(field).toHaveValue('');
});
