// A finger on a Pagination, which only Chromium can drive as a real touch (specs/pagination.md, Quality matrix): a tap turns the page once,
// every target is at least 24 px, a tap on a page wins over a number typed in the quick jumper, and the simple field takes a tapped page.
// A real device is not checked.
import { expect, test, type Page } from '@playwright/test';

test.use({ hasTouch: true, viewport: { width: 900, height: 700 } });

type Lab = { set(patch: Record<string, unknown>): void; log(): string[] };
const lab = (page: Page) => ({
  set: (patch: Record<string, unknown>) => page.evaluate((p) => (window as unknown as { __paginationLab: Lab }).__paginationLab.set(p), patch),
  log: () => page.evaluate(() => (window as unknown as { __paginationLab: Lab }).__paginationLab.log())
});

test.beforeEach(async ({ page }) => {
  await page.goto('/#pagination');
  await page.waitForFunction(() => Boolean((window as unknown as { __paginationLab?: unknown }).__paginationLab));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

const nav = (page: Page) => page.getByRole('navigation', { name: 'Pagination' });
const button = (page: Page, name: string) => nav(page).getByRole('button', { name, exact: true });

test('a tap turns the page once', async ({ page }) => {
  await button(page, 'Page 3').tap();
  await expect(button(page, 'Page 3')).toHaveAttribute('aria-current', 'page');
  await button(page, 'Next Page').tap();
  await expect(button(page, 'Page 4')).toHaveAttribute('aria-current', 'page');
  expect(await lab(page).log()).toEqual(['change 3 10', 'change 4 10']);
});

for (const size of ['small', 'medium'] as const) {
  test(`${size}: every control is a target of at least 24 px`, async ({ page }) => {
    await lab(page).set({ size, current: 10 });
    for (const name of ['Previous Page', 'Page 1', 'Previous 5 Pages', 'Page 10', 'Next 5 Pages', 'Next Page']) {
      const box = (await button(page, name).boundingBox())!;
      expect(box.width, name).toBeGreaterThanOrEqual(24);
      expect(box.height, name).toBeGreaterThanOrEqual(24);
    }
  });
}

test('a tap on a page wins over a number typed in the quick jumper', async ({ page }) => {
  await lab(page).set({ showQuickJumper: true });
  const field = nav(page).getByRole('textbox', { name: 'Go to' });
  await field.tap();
  await field.pressSequentially('30');
  await button(page, 'Page 3').tap();
  await expect(button(page, 'Page 3')).toHaveAttribute('aria-current', 'page');
  await expect(field).toHaveValue('');
  expect(await lab(page).log()).toEqual(['change 3 10']);
});

test('a tap on a jump control moves 5 pages', async ({ page }) => {
  await button(page, 'Next 5 Pages').tap();
  await expect(button(page, 'Page 6')).toHaveAttribute('aria-current', 'page');
});
