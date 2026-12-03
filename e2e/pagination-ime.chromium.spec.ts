// Chromium only: the Chrome DevTools Protocol is how a real IME composition is driven. The two number fields of the Pagination
// (specs/pagination.md, R7, R9, Quality matrix IME): Enter during a composition applies nothing, nothing is filtered in the middle of one,
// and what stays after it is the digits. A real keyboard of a person is not checked.
import { expect, test, type Page } from '@playwright/test';

type Lab = { set(patch: Record<string, unknown>): void; log(): string[] };
const lab = (page: Page) => ({
  set: (patch: Record<string, unknown>) => page.evaluate((p) => (window as unknown as { __paginationLab: Lab }).__paginationLab.set(p), patch),
  log: () => page.evaluate(() => (window as unknown as { __paginationLab: Lab }).__paginationLab.log())
});

test.beforeEach(async ({ page }) => {
  await page.goto('/#pagination');
  await page.waitForFunction(() => Boolean((window as unknown as { __paginationLab?: unknown }).__paginationLab));
});

for (const [what, patch, name] of [
  ['the quick jumper', { showQuickJumper: true }, 'Go to'],
  ['the simple form', { simple: true }, 'Page']
] as const) {
  test(`IME in ${what}: the Enter that confirms a composition applies nothing; the Enter after it applies`, async ({ page, context }) => {
    await lab(page).set(patch);
    const field = page.getByRole('navigation', { name: 'Pagination' }).getByRole('textbox', { name, exact: true });
    const session = await context.newCDPSession(page);
    await field.focus();
    await field.fill('');
    await session.send('Input.imeSetComposition', { text: 'よん', selectionStart: 2, selectionEnd: 2 });
    // Nothing is taken out in the middle of a composition.
    await expect(field).toHaveValue('よん');
    await page.keyboard.press('Enter');
    expect(await lab(page).log()).toEqual([]);
    // The composition ends with a full-width digit, which counts as the digit.
    await session.send('Input.insertText', { text: '４' });
    await expect(field).toHaveValue('4');
    await page.keyboard.press('Enter');
    expect(await lab(page).log()).toEqual(['change 4 10']);
  });
}
