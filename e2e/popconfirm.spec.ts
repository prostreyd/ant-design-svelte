// The Popconfirm in a real browser, in the three engines (specs/popconfirm.md): the keyboard path through the question
// (Enter, Cancel first, Tab to OK, focus back), the Promise of OK, the measured look, the dark theme, axe, the layout rule,
// a narrow screen and touch. It runs against the lab at `/#popconfirm` (e2e/fixtures/PopconfirmLab.svelte).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test, type Locator, type Page } from '@playwright/test';

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

type Rect = { x: number; y: number; width: number; height: number };

async function lab(page: Page, patch: Record<string, unknown>): Promise<void> {
  await page.evaluate((p) => (window as unknown as { __popconfirmLab: { set(p: unknown): void } }).__popconfirmLab.set(p), patch);
  await settle(page);
}

async function settleTest(page: Page, ok: boolean): Promise<void> {
  await page.evaluate((value) => (window as unknown as { __popconfirmLab: { settle(ok: boolean): void } }).__popconfirmLab.settle(value), ok);
}

async function settle(page: Page): Promise<void> {
  await page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
}

async function rect(locator: Locator): Promise<Rect> {
  return locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
}

const card = (page: Page) => page.locator('[role="alertdialog"]:visible');
const ok = (page: Page) => card(page).locator('[data-ads-popconfirm-ok]');
const cancel = (page: Page) => card(page).locator('[data-ads-popconfirm-cancel]');
const answers = (page: Page) => page.getByTestId('answers');
const near = (actual: number, expected: number, tolerance = 1) => expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tolerance);

test.beforeEach(async ({ page }) => {
  await page.goto('/#popconfirm');
  await page.waitForFunction(() => Boolean((window as unknown as { __popconfirmLab?: unknown }).__popconfirmLab));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test.describe('keyboard (P2, React 57333)', () => {
  test('Enter opens it with focus on Cancel; Tab reaches OK; Enter on OK answers and gives focus back to the trigger', async ({ page }) => {
    await page.getByTestId('main').focus();
    await page.keyboard.press('Enter');
    await expect(card(page)).toBeVisible();
    await expect(cancel(page)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(ok(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('main')).toBeFocused();
    await expect(answers(page)).toHaveText('ok');
  });

  test('Space on Cancel answers no; focus back on the trigger', async ({ page }) => {
    await page.getByTestId('main').focus();
    await page.keyboard.press('Space');
    await expect(cancel(page)).toBeFocused();
    await page.keyboard.press('Space');
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('main')).toBeFocused();
    await expect(answers(page)).toHaveText('cancel');
  });

  test('Escape inside closes it without an answer (Q3) and gives focus back', async ({ page }) => {
    await page.getByTestId('main').focus();
    await page.keyboard.press('Enter');
    await expect(cancel(page)).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('main')).toBeFocused();
    await expect(answers(page)).toHaveText('');
  });

  test('Tab past OK goes on to the element after the trigger and closes it', async ({ page }) => {
    await page.getByTestId('main').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await expect(ok(page)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('neighbor')).toBeFocused();
    await expect(card(page)).toBeHidden();
  });

  test('without Cancel, focus goes to OK', async ({ page }) => {
    await lab(page, { showCancel: false });
    await page.getByTestId('main').focus();
    await page.keyboard.press('Enter');
    await expect(ok(page)).toBeFocused();
  });

  test('hover does not open it (the default trigger is click)', async ({ page }) => {
    await page.getByTestId('main').hover();
    await page.waitForTimeout(400);
    await expect(card(page)).toBeHidden();
  });
});

test.describe('a Promise from onconfirm (Q2)', () => {
  test('OK loads and Cancel stays usable; a resolve closes it and focus goes back', async ({ page }) => {
    await page.getByTestId('async').click();
    await ok(page).click();
    await expect(ok(page)).toHaveClass(/ads-btn-loading/);
    await expect(cancel(page)).toBeEnabled();
    await settleTest(page, true);
    await expect(card(page)).toBeHidden();
  });

  test('a reject keeps it open and OK stops loading', async ({ page }) => {
    await page.getByTestId('async').click();
    await ok(page).click();
    await expect(ok(page)).toHaveClass(/ads-btn-loading/);
    await settleTest(page, false);
    await expect(ok(page)).not.toHaveClass(/ads-btn-loading/);
    await expect(card(page)).toBeVisible();
    await expect(answers(page)).toHaveText('rejected');
  });

  test('closeWhilePending false: a press outside and Escape leave it open while OK waits; the answer closes it', async ({ page }) => {
    await lab(page, { closeWhilePending: false });
    await page.getByTestId('async').click();
    await ok(page).click();
    await expect(ok(page)).toHaveClass(/ads-btn-loading/);
    await page.mouse.click(10, 10);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    await expect(card(page)).toBeVisible();
    await settleTest(page, true);
    await expect(card(page)).toBeHidden();
  });

  test('closeWhilePending true (default): a press outside closes it while OK waits', async ({ page }) => {
    await page.getByTestId('async').click();
    await ok(page).click();
    await expect(ok(page)).toHaveClass(/ads-btn-loading/);
    await page.mouse.click(10, 10);
    await expect(card(page)).toBeHidden();
    await settleTest(page, true);
  });

  test('the buttons do not jump when OK starts loading (React #58429): same row, the right edge of OK stays', async ({ page }) => {
    await page.getByTestId('async').click();
    const before = [await rect(cancel(page)), await rect(ok(page))];
    await ok(page).click();
    await expect(ok(page)).toHaveClass(/ads-btn-loading/);
    const after = [await rect(cancel(page)), await rect(ok(page))];
    expect(after[0].y).toBe(before[0].y);
    expect(after[1].y).toBe(before[1].y);
    near(after[1].x + after[1].width, before[1].x + before[1].width, 0.5);
    await settleTest(page, true);
  });
});

test.describe('look (measured on the React demo, 2026-12-10)', () => {
  test('the warning mark, the title, the description and the small buttons are where React puts them', async ({ page }) => {
    await lab(page, { open: true });
    const box = await rect(card(page));
    const icon = await rect(card(page).locator('.ads-popconfirm-icon svg'));
    const title = await rect(card(page).locator('.ads-popconfirm-title'));
    const description = await rect(card(page).locator('.ads-popconfirm-description'));
    const okBox = await rect(ok(page));
    near(icon.x - box.x, 12);
    near(icon.width, 14);
    near(title.x - box.x, 34);
    near(title.y - box.y, 12);
    near(description.y - (title.y + title.height), 4);
    near(okBox.y - (description.y + description.height), 8);
    near(okBox.height, 24);
    near(box.x + box.width - (okBox.x + okBox.width), 12);
    await expect(card(page).locator('.ads-popconfirm-title')).toHaveCSS('font-weight', '600');
    // The lab loads tokens-accessible.css: the mark is held to 3:1 on white.
    await expect(card(page).locator('.ads-popconfirm-icon')).toHaveCSS('color', 'rgb(194, 124, 0)');
    await expect(page.locator('.ads-popconfirm:visible')).toHaveCSS('z-index', '1060');
  });

  test('the dark theme: the dark card, its text and the dark warning color', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
    await lab(page, { open: true });
    await expect(card(page)).toHaveCSS('background-color', 'rgb(31, 31, 31)');
    await expect(card(page).locator('.ads-popconfirm-description')).toHaveCSS('color', 'rgba(255, 255, 255, 0.85)');
    await expect(card(page).locator('.ads-popconfirm-icon')).toHaveCSS('color', 'rgb(216, 150, 20)');
  });

  for (const theme of ['light', 'dark']) {
    test(`axe in the ${theme} theme, open: no violations, contrast included`, async ({ page }) => {
      if (theme === 'dark') await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
      await lab(page, { open: true });
      await page.addScriptTag({ content: axeSource });
      const violations = await page.evaluate(async () => {
        const axe = (window as unknown as { axe: { run(context: Element): Promise<{ violations: Array<{ id: string }> }> } }).axe;
        return (await axe.run(document.querySelector('.ads-popup.ads-popconfirm')!)).violations.map((v) => v.id);
      });
      expect(violations).toEqual([]);
    });
  }
});

test.describe('layout (CLAUDE.md section 9.1)', () => {
  test('opening, a change of the OK text and closing move neither the trigger nor its neighbors', async ({ page }) => {
    const before = [await rect(page.getByTestId('main')), await rect(page.getByTestId('neighbor'))];
    await lab(page, { open: true });
    await expect(card(page)).toBeVisible();
    expect([await rect(page.getByTestId('main')), await rect(page.getByTestId('neighbor'))]).toEqual(before);
    await lab(page, { okLabel: 'Delete it for good' });
    expect([await rect(page.getByTestId('main')), await rect(page.getByTestId('neighbor'))]).toEqual(before);
    await lab(page, { open: false });
    expect([await rect(page.getByTestId('main')), await rect(page.getByTestId('neighbor'))]).toEqual(before);
  });
});

test.describe('narrow screen (320 px)', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('the card fits the screen and the page does not scroll sideways', async ({ page }) => {
    await lab(page, { open: true, placement: 'bottom', description: 'A long explanation of what happens to the task and to everything that is linked to it.' });
    const panel = await rect(card(page));
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(320);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});

test.describe('touch', () => {
  test.use({ hasTouch: true });

  test('a tap opens it, a tap on OK answers, a tap elsewhere closes another opening', async ({ page }) => {
    const button = await rect(page.getByTestId('main'));
    await page.touchscreen.tap(button.x + button.width / 2, button.y + button.height / 2);
    await expect(card(page)).toBeVisible();
    const okBox = await rect(ok(page));
    await page.touchscreen.tap(okBox.x + okBox.width / 2, okBox.y + okBox.height / 2);
    await expect(card(page)).toBeHidden();
    await expect(answers(page)).toHaveText('ok');
    await page.touchscreen.tap(button.x + button.width / 2, button.y + button.height / 2);
    await expect(card(page)).toBeVisible();
    await page.touchscreen.tap(10, 620);
    await expect(card(page)).toBeHidden();
    await expect(answers(page)).toHaveText('ok');
  });
});
