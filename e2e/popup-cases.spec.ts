// Popups in the surroundings of an application, in the three engines (specs/popup.md, "Found by reading the code"). It runs
// against `/#popup-cases` (e2e/fixtures/PopupCasesLab.svelte).
import { expect, test, type Locator, type Page } from '@playwright/test';

const card = (page: Page, text: string) => page.locator('.ads-popup:visible').filter({ hasText: text });
const pause = (page: Page) => page.waitForTimeout(400); // longer than the delays: what should stay is still there

/** The pointer goes to the middle of `target` in small steps, as a hand moves it. */
async function glide(page: Page, target: Locator): Promise<void> {
  const box = (await target.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 12 });
}

async function press(page: Page): Promise<void> {
  await page.mouse.down();
  await page.mouse.up();
}

/** The panel is under its trigger, their middles in one line. */
async function expectBelow(panel: Locator, trigger: Locator): Promise<void> {
  await expect
    .poll(async () => {
      const [p, t] = [await panel.boundingBox(), await trigger.boundingBox()];
      if (!p || !t) return 'not shown';
      const at = { across: Math.round(Math.abs(p.x + p.width / 2 - t.x - t.width / 2)), under: p.y - t.y - t.height };
      return at.across <= 2 && at.under > 4 && at.under < 16 ? 'below' : JSON.stringify(at);
    })
    .toBe('below');
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#popup-cases');
  await expect(page.getByTestId('hover')).toBeVisible();
});

test.describe('a popup opened from a hover card (R8, R13)', () => {
  test.beforeEach(async ({ page }) => {
    await glide(page, page.getByTestId('hover'));
    await expect(card(page, 'Filter')).toBeVisible();
    // In one step: the card closes when the pointer stays between the button and the card for 100 ms, and a slow machine
    // takes longer than that for small steps.
    const box = (await card(page, 'Filter').boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  });

  test('an option of a Select in it is chosen with the mouse, and leaving everything closes the card', async ({ page }) => {
    await glide(page, page.getByRole('combobox', { name: 'Fruit' }));
    await press(page);
    const option = page.getByRole('option', { name: 'Plum' });
    await expect(option).toBeVisible();
    await glide(page, option);
    await pause(page);
    await expect(card(page, 'Filter')).toBeVisible();
    await press(page);
    await expect(page.getByTestId('fruit')).toHaveText('c');
    await page.mouse.move(5, 5, { steps: 5 });
    await expect(card(page, 'Filter')).toBeHidden();
  });

  test('a day of a DatePicker in it is reached', async ({ page }) => {
    await glide(page, page.getByRole('combobox', { name: 'Day' }));
    await press(page);
    const day = page.getByRole('gridcell', { name: /15/ }).first();
    await expect(day).toBeVisible();
    await glide(page, day);
    await pause(page);
    await expect(card(page, 'Filter')).toBeVisible();
    await expect(day).toBeVisible();
  });

  test('a card opened from it is reached, and leaving both closes the outer one', async ({ page }) => {
    await glide(page, page.getByTestId('inner-open'));
    await press(page);
    await glide(page, page.getByTestId('inner-button'));
    await pause(page);
    await expect(page.getByTestId('inner-button')).toBeVisible();
    await page.mouse.move(5, 5, { steps: 5 });
    await expect(card(page, 'Filter')).toBeHidden();
  });
});

test.describe('the same with a finger', () => {
  test.use({ hasTouch: true });

  test('a tap on a field, on an inner trigger, and on an option keeps the card open', async ({ page }) => {
    await page.getByTestId('hover').tap();
    await expect(card(page, 'Filter')).toBeVisible();
    // Past the time in which the events of the mouse are taken for those of the first tap.
    await page.waitForTimeout(900);
    await page.getByRole('combobox', { name: 'Fruit' }).tap();
    const option = page.getByRole('option', { name: 'Plum' });
    await expect(option).toBeVisible();
    await page.waitForTimeout(900);
    await expect(option).toBeVisible();
    await option.tap();
    await expect(page.getByTestId('fruit')).toHaveText('c');
    await pause(page);
    await expect(card(page, 'Filter')).toBeVisible();
    await page.waitForTimeout(900);
    await page.getByTestId('inner-open').tap();
    await pause(page);
    await expect(page.getByTestId('inner-button')).toBeVisible();
    await expect(card(page, 'Filter')).toBeVisible();
    await page.touchscreen.tap(5, 5);
    await expect(card(page, 'Filter')).toBeHidden();
  });
});

test.describe('a shadow root (R9)', () => {
  test('a press in the card leaves it open, a second press on its trigger closes it', async ({ page }) => {
    await page.getByTestId('shadow-open').click();
    const inside = page.getByTestId('shadow-button');
    await expect(inside).toBeVisible();
    await inside.click({ delay: 300 });
    await pause(page);
    await expect(inside).toBeVisible();
    await page.getByTestId('shadow-open').click({ delay: 80 });
    await expect(inside).toBeHidden();
  });

  test('an option of a Select is chosen with a press that is not hurried', async ({ page }) => {
    await page.getByRole('combobox', { name: 'In a root' }).click();
    await page.getByRole('option', { name: 'Pear' }).click({ delay: 300 });
    await expect(page.getByTestId('shadow-value')).toHaveText('b');
  });

  test('a press in a web component inside a card is inside the card', async ({ page }) => {
    await page.getByTestId('foreign').click();
    await page.getByRole('button', { name: 'In a web component' }).click({ delay: 300 });
    await pause(page);
    await expect(card(page, 'Foreign')).toBeVisible();
  });
});

test('a Tooltip on an svg: shown over it, and described by it', async ({ page }) => {
  const drawing = page.getByTestId('svg');
  await glide(page, drawing);
  const tip = card(page, 'On a drawing');
  await expect(tip).toBeVisible();
  await expect(drawing).toHaveAttribute('aria-describedby', (await tip.locator('[role="tooltip"]').getAttribute('id'))!);
  await expect
    .poll(async () => {
      const [t, d] = [(await tip.boundingBox())!, (await drawing.boundingBox())!];
      return Math.round(Math.abs(t.x + t.width / 2 - d.x - d.width / 2));
    })
    .toBeLessThanOrEqual(2);
});

test('focus and click together: the first press opens and the next one closes; from the keyboard Enter closes what Tab opened', async ({ page }) => {
  const trigger = page.getByTestId('both');
  await trigger.click({ delay: 80 });
  await pause(page);
  await expect(card(page, 'Both')).toBeVisible();
  await expect(page.getByTestId('log')).toHaveText('true');
  await trigger.click({ delay: 80 });
  await expect(card(page, 'Both')).toBeHidden();
  await expect(page.getByTestId('log')).toHaveText('true,false');
  await page.getByTestId('color').focus();
  await trigger.focus();
  await expect(card(page, 'Both')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(card(page, 'Both')).toBeHidden();
});

test.describe('the theme of a ConfigProvider changes', () => {
  for (const [where, name, inside, root] of [
    ['on the page', 'settings', 'inside-color', '.in-page'],
    ['in a container', 'settings-box', 'inside-color-box', '.in-box']
  ] as const) {
    test(`an open card ${where} stays at its trigger and takes the new color`, async ({ page }) => {
      const trigger = page.getByTestId(name);
      await trigger.click();
      const panel = page.locator(root);
      await expectBelow(panel, trigger);
      const primary = () => panel.evaluate((element) => getComputedStyle(element).getPropertyValue('--ads-color-primary').trim());
      expect(await primary()).toBe('#1677ff');
      for (const color of ['#d4380d', '#1677ff']) {
        await page.getByTestId(inside).click();
        await expect.poll(primary).toBe(color);
        await pause(page);
        await expectBelow(panel, trigger);
      }
    });
  }

  test('the content of a card is drawn with the theme from the first moment: the text of a Tag is read from its color', async ({ page }) => {
    const look = (id: string) => page.getByTestId(id).evaluate((element) => [getComputedStyle(element).backgroundColor, getComputedStyle(element).color]);
    const wanted = await look('tag-outside');
    expect(wanted[0]).toBe('rgb(255, 229, 143)');
    await page.getByTestId('light').click();
    await expect(page.getByTestId('tag')).toBeVisible();
    expect(await look('tag')).toEqual(wanted);
  });

  test('changed while closed: a Popconfirm keeps its layer and its shadow, a Tooltip its zIndex', async ({ page }) => {
    const confirm = page.locator('.ads-popup.ads-popconfirm');
    const tip = page.locator('.ads-popup-tooltip').filter({ hasText: 'Tip' });
    const look = () => confirm.evaluate((element) => [getComputedStyle(element).zIndex, getComputedStyle(element).filter]);
    await page.getByTestId('confirm').click();
    await expect(confirm).toBeVisible();
    const before = await look();
    expect(before[0]).toBe('1060');
    expect(before[1]).toContain('drop-shadow');
    await page.getByTestId('tip').click();
    await expect(tip).toHaveCSS('z-index', '5000');
    await page.getByTestId('color').click();
    await expect(tip).toBeHidden();
    await page.getByTestId('confirm').click();
    await expect(confirm).toBeVisible();
    expect(await look()).toEqual(before);
    await page.getByTestId('tip').click();
    await expect(tip).toBeVisible();
    await expect(tip).toHaveCSS('z-index', '5000');
  });
});

test('a submenu whose key the application keeps stays after a press outside', async ({ page }) => {
  await page.getByTestId('keep-open').click();
  const item = page.locator('[data-ads-key="one"]');
  await expect(item).toBeVisible();
  await page.mouse.click(900, 600);
  await pause(page);
  await expect(page.getByTestId('keys')).toHaveText('sub');
  await expect(page.getByRole('menuitem', { name: 'Sub' })).toHaveAttribute('aria-expanded', 'true');
  await expect(item).toBeVisible();
});

test('a panel that keeps the focus of its field lets a plaintext-only editor take it', async ({ page }) => {
  await page.getByTestId('editor-open').click();
  await page.getByTestId('editor').click();
  await expect(page.getByTestId('editor')).toBeFocused();
});
