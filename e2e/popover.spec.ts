// The Popover in a real browser, in the three engines (specs/popover.md): the real Tab order between the trigger and a card
// that lives elsewhere in the page, focus, the look, the dark theme, touch, a narrow screen and the layout rule. It runs
// against the lab at `/#popover` (e2e/fixtures/PopoverLab.svelte).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test, type Locator, type Page } from '@playwright/test';

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

type Rect = { x: number; y: number; width: number; height: number };

async function lab(page: Page, patch: Record<string, unknown>): Promise<void> {
  await page.evaluate((p) => (window as unknown as { __popoverLab: { set(p: unknown): void } }).__popoverLab.set(p), patch);
  await settle(page);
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

const card = (page: Page) => page.locator('[role="dialog"]:visible');
const near = (actual: number, expected: number, tolerance = 1) => expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tolerance);

test.beforeEach(async ({ page }) => {
  await page.goto('/#popover');
  await page.waitForFunction(() => Boolean((window as unknown as { __popoverLab?: unknown }).__popoverLab));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test.describe('keyboard (Q2, Q5)', () => {
  test('a focus popover: Tab to the trigger opens it and focus stays; Tab goes into the card, through it, and on to the next element', async ({ page }) => {
    await page.getByTestId('before').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('main')).toBeFocused();
    await expect(card(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('first')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('last')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('neighbor')).toBeFocused();
    await expect(card(page)).toBeHidden();
  });

  test('Shift+Tab from the first element of the card goes back to the trigger, and Shift+Tab from there to the element before', async ({ page }) => {
    await page.getByTestId('main').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('first')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(page.getByTestId('main')).toBeFocused();
    await expect(card(page)).toBeVisible();
    await page.keyboard.press('Shift+Tab');
    await expect(page.getByTestId('before')).toBeFocused();
    await expect(card(page)).toBeHidden();
  });

  test('a click popover opened with Enter: focus goes to the first element; Tab past the last goes on after the trigger and closes it', async ({ page }) => {
    await page.getByTestId('click').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('first')).toBeFocused();
    await expect(page.getByTestId('click')).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('after-click')).toBeFocused();
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('click')).toHaveAttribute('aria-expanded', 'false');
  });

  test('opened with Space too', async ({ page }) => {
    await page.getByTestId('click').focus();
    await page.keyboard.press('Space');
    await expect(page.getByTestId('first')).toBeFocused();
  });

  test('Escape from inside the card closes it and gives focus back to the trigger', async ({ page }) => {
    await page.getByTestId('click').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('first')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('click')).toBeFocused();
  });

  test('a focus popover: Escape from inside closes it for good, focus back on the trigger', async ({ page }) => {
    await page.getByTestId('main').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('first')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('main')).toBeFocused();
    await page.waitForTimeout(300);
    await expect(card(page)).toBeHidden();
  });

  test('a button in the card that closes it gives focus back to the trigger', async ({ page }) => {
    await page.getByTestId('click').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('last')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('click')).toBeFocused();
  });

  test('a card with nothing to operate: focus goes to the card, which is named by its title', async ({ page }) => {
    await page.getByTestId('text-click').click();
    const dialog = page.getByRole('dialog', { name: 'Text only' });
    await expect(dialog).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('select-click')).toBeFocused();
  });

  test('a Select in the card: its list opens above the card, a choice keeps the card open, Escape closes the list first', async ({ page }) => {
    await page.getByTestId('select-click').click();
    const select = page.getByRole('combobox', { name: 'Fruit' });
    await expect(select).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.getByRole('option', { name: 'Pear' }).click();
    await expect(card(page)).toBeVisible();
    await select.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toBeHidden();
    await expect(card(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('select-click')).toBeFocused();
  });
});

test.describe('pointer', () => {
  test('hover opens it, the pointer crosses into the card and a link there can be clicked', async ({ page }) => {
    await page.getByTestId('main').hover();
    await expect(card(page)).toBeVisible();
    const panel = await rect(card(page));
    await page.mouse.move(panel.x + panel.width / 2, panel.y + panel.height / 2, { steps: 6 });
    await page.waitForTimeout(300);
    await expect(card(page)).toBeVisible();
    await page.getByTestId('first').click();
    await expect(card(page)).toBeVisible();
    await page.mouse.move(5, 700, { steps: 6 });
    await expect(card(page)).toBeHidden();
  });

  test('a click opens a click popover and moves focus in; a press outside closes it and focus goes where the press put it', async ({ page }) => {
    await page.getByTestId('click').click();
    await expect(page.getByTestId('first')).toBeFocused();
    await page.getByTestId('neighbor').click();
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId('neighbor')).toBeFocused();
  });

  test('a Popover under a Tooltip: both stand at the button', async ({ page }) => {
    const button = await rect(page.getByTestId('stacked'));
    const atButton = (panel: Rect) => {
      near(panel.x + panel.width / 2, button.x + button.width / 2, 2);
      expect(panel.y + panel.height).toBeLessThanOrEqual(button.y);
    };
    await page.getByTestId('stacked').hover();
    await expect(page.locator('[role="tooltip"]:visible')).toBeVisible();
    atButton(await rect(page.locator('[role="tooltip"]:visible')));
    await page.getByTestId('stacked').click();
    await expect(card(page)).toBeVisible();
    atButton(await rect(card(page)));
  });
});

test.describe('look', () => {
  test('the card: white, radius 8, padding 12, the title 600 and at least 177 px, the shadow on the root and the arrow in the card color', async ({ page }) => {
    await lab(page, { open: true });
    const box = card(page);
    await expect(box).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(box).toHaveCSS('border-top-left-radius', '8px');
    await expect(box).toHaveCSS('padding-top', '12px');
    await expect(box).toHaveCSS('color', 'rgba(0, 0, 0, 0.88)');
    const title = box.locator('.ads-popover-title');
    await expect(title).toHaveCSS('font-weight', '600');
    await expect(title).toHaveCSS('margin-bottom', '8px');
    expect((await rect(title)).width).toBeGreaterThanOrEqual(177);
    const root = page.locator('.ads-popup-popover:visible');
    expect(await root.evaluate((element) => getComputedStyle(element).filter)).toContain('drop-shadow');
    await expect(page.locator('.ads-popup-popover:visible .ads-popup-arrow > span')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  });

  test('the dark theme: the card #1f1f1f with 85% white text', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
    await lab(page, { open: true });
    await expect(card(page)).toHaveCSS('background-color', 'rgb(31, 31, 31)');
    await expect(card(page)).toHaveCSS('color', 'rgba(255, 255, 255, 0.85)');
  });

  for (const theme of ['light', 'dark']) {
    test(`axe in the ${theme} theme, open: no violations, contrast included`, async ({ page }) => {
      if (theme === 'dark') await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
      await lab(page, { open: true });
      await page.addScriptTag({ content: axeSource });
      const violations = await page.evaluate(async () => {
        const axe = (window as unknown as { axe: { run(context: Element): Promise<{ violations: Array<{ id: string }> }> } }).axe;
        return (await axe.run(document.querySelector('.ads-popover-content')!.closest('.ads-popup')!)).violations.map((v) => v.id);
      });
      expect(violations).toEqual([]);
    });
  }

  test('a preset color colors the card, the arrow and the text of both parts', async ({ page }) => {
    await lab(page, { open: true, color: 'geekblue' });
    await expect(card(page)).toHaveCSS('background-color', 'rgb(47, 84, 235)');
    await expect(card(page).locator('.ads-popover-title')).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(page.locator('.ads-popup-popover:visible .ads-popup-arrow > span')).toHaveCSS('background-color', 'rgb(47, 84, 235)');
  });

  test('a custom light color gets black text', async ({ page }) => {
    await lab(page, { open: true, color: '#87d068' });
    await expect(card(page)).toHaveCSS('color', 'rgb(0, 0, 0)');
  });

  test('right-to-left: a left-aligned placement mirrors', async ({ page }) => {
    await lab(page, { rtl: true, placement: 'bottomLeft', open: true });
    const button = await rect(page.getByTestId('main'));
    const panel = await rect(card(page));
    near(panel.x + panel.width, button.x + button.width, 1);
  });
});

test.describe('layout (CLAUDE.md section 9.1)', () => {
  test('opening and closing moves neither the trigger nor its neighbors', async ({ page }) => {
    const before = [await rect(page.getByTestId('main')), await rect(page.getByTestId('neighbor'))];
    await lab(page, { open: true });
    await expect(card(page)).toBeVisible();
    expect([await rect(page.getByTestId('main')), await rect(page.getByTestId('neighbor'))]).toEqual(before);
    await lab(page, { open: false });
    expect([await rect(page.getByTestId('main')), await rect(page.getByTestId('neighbor'))]).toEqual(before);
  });
});

test.describe('narrow screen (320 px)', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('a card fits the screen, wide content scrolls inside it rather than the page sideways', async ({ page }) => {
    await lab(page, { open: true, placement: 'bottom' });
    const panel = await rect(card(page));
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(320);
    const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scroll).toBeLessThanOrEqual(320);
  });
});

test.describe('touch', () => {
  test.use({ hasTouch: true });

  test('a tap on a click trigger opens the card, a tap in it keeps it, a tap elsewhere closes it', async ({ page }) => {
    const button = await rect(page.getByTestId('click'));
    await page.touchscreen.tap(button.x + button.width / 2, button.y + button.height / 2);
    await expect(card(page)).toBeVisible();
    const panel = await rect(card(page));
    await page.touchscreen.tap(panel.x + 20, panel.y + 20);
    await page.waitForTimeout(300);
    await expect(card(page)).toBeVisible();
    await page.touchscreen.tap(10, 620);
    await expect(card(page)).toBeHidden();
  });
});

test.describe('autofocus in the card (Q5)', () => {
  test('opened by hover it does not take the focus, neither from the page nor from a field the user is typing in', async ({ page }) => {
    await page.getByTestId('typing').click();
    await page.keyboard.type('abc');
    await page.getByTestId('auto-hover').hover();
    await expect(card(page)).toBeVisible();
    await page.waitForTimeout(300);
    await page.keyboard.type('def');
    await expect(page.getByTestId('typing')).toHaveValue('abcdef');
    await expect(page.getByTestId('auto').first()).toHaveValue('');
  });

  test('opened by hover with nothing focused the page keeps the focus, and the field can be clicked', async ({ page }) => {
    await page.getByTestId('auto-hover').hover();
    await expect(card(page)).toBeVisible();
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
    await card(page).getByTestId('auto').click();
    await expect(card(page).getByTestId('auto')).toBeFocused();
  });

  test('opened by a click the field with autofocus gets the focus, not the first element', async ({ page }) => {
    await page.getByTestId('auto-click').click();
    await expect(card(page).getByTestId('auto')).toBeFocused();
  });
});
