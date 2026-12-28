// The Dropdown in a real browser, in the three engines (specs/dropdown.md): the geometry, the real pointer and keyboard,
// the context menu, the popups of submenus, a dialog, touch and forced colors. It runs against the lab at `/#dropdown`
// (e2e/fixtures/DropdownLab.svelte); the logic is in tests/Dropdown*.test.ts.
import { expect, test, type Locator, type Page } from '@playwright/test';

type Rect = { x: number; y: number; width: number; height: number };

async function settle(page: Page): Promise<void> {
  await page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
}

/** Applies a patch to the lab and waits two frames. */
async function lab(page: Page, patch: Record<string, unknown>): Promise<void> {
  await page.evaluate((p) => (window as unknown as { __dropdownLab: { set(p: unknown): void } }).__dropdownLab.set(p), patch);
  await settle(page);
}

async function rect(locator: Locator): Promise<Rect> {
  return locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
}

const near = (actual: number, expected: number, tolerance = 1) =>
  expect(Math.abs(actual - expected), `${actual} is not ${expected}`).toBeLessThanOrEqual(tolerance);
const main = (page: Page) => page.locator('#main');
/** The root menu of the open panel. */
const menu = (page: Page) => page.locator('.ads-dropdown:visible ul.ads-menu-root');
const panels = (page: Page) => page.locator('.ads-dropdown:visible');
const item = (page: Page, key: string) => page.locator(`.ads-popup:visible [data-ads-key="${key}"]`).first();
const submenus = (page: Page) => page.locator('.ads-popup:visible ul.ads-menu-popup-list');
const log = (page: Page) => page.locator('#log');

async function openByClick(page: Page): Promise<void> {
  await main(page).click();
  await expect(menu(page)).toBeVisible();
  await settle(page);
}

/** Moves the real pointer in small steps, so that it crosses what lies between two places. */
async function glide(page: Page, to: { x: number; y: number }): Promise<void> {
  await page.mouse.move(to.x, to.y, { steps: 8 });
}
const middle = (box: Rect) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 760 });
  await page.goto('/#dropdown');
  await page.waitForFunction(() => Boolean((window as unknown as { __dropdownLab?: unknown }).__dropdownLab));
  // No animation: a rectangle is final right after a change.
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test.describe('geometry (measured on the Ant Design demos)', () => {
  test('the panel is 4px under the trigger, left edges aligned', async ({ page }) => {
    await openByClick(page);
    const trigger = await rect(main(page));
    const list = await rect(menu(page));
    near(list.y, trigger.y + trigger.height + 4);
    near(list.x, trigger.x);
  });

  test('with an arrow the gap is 12px and the arrow is drawn between them, with a shadow to be seen', async ({ page }) => {
    await lab(page, { arrow: true });
    await openByClick(page);
    await expect(page.locator('.ads-dropdown .ads-popup-arrow')).toHaveCSS('filter', /drop-shadow/);
    const trigger = await rect(main(page));
    const list = await rect(menu(page));
    near(list.y, trigger.y + trigger.height + 12);
    const arrow = await rect(page.locator('.ads-dropdown .ads-popup-arrow > span'));
    expect(arrow.y).toBeLessThan(list.y);
    expect(arrow.y).toBeGreaterThanOrEqual(trigger.y + trigger.height);
  });

  test('the sizes of the menu: padding 4, radius 8, items 32px high with a radius of 4, 14px text', async ({ page }) => {
    await openByClick(page);
    await expect(menu(page)).toHaveCSS('padding', '4px');
    await expect(menu(page)).toHaveCSS('border-radius', '8px');
    await expect(menu(page)).toHaveCSS('border-right-width', '0px');
    await expect(menu(page)).toHaveCSS('box-shadow', /rgba\(0, 0, 0, 0\.08\)/);
    const list = await rect(menu(page));
    const copy = await rect(item(page, 'copy'));
    near(copy.height, 32);
    near(copy.x - list.x, 4);
    near(list.x + list.width - (copy.x + copy.width), 4);
    await expect(item(page, 'copy')).toHaveCSS('border-radius', '4px');
    await expect(item(page, 'copy')).toHaveCSS('padding-left', '12px');
    await expect(item(page, 'copy')).toHaveCSS('font-size', '14px');
    // No margin between two items.
    const edit = await rect(item(page, 'edit'));
    near(copy.y, edit.y + edit.height);
  });

  test('hover, danger and disabled colors', async ({ page }) => {
    await openByClick(page);
    await item(page, 'copy').hover();
    await expect(item(page, 'copy')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.04)');
    await expect(item(page, 'delete')).toHaveCSS('color', 'rgb(207, 19, 34)');
    await expect(item(page, 'off')).toHaveCSS('cursor', 'not-allowed');
  });

  test('a group: its title lines up with the items, its items stand 8px in', async ({ page }) => {
    await openByClick(page);
    const text = (locator: Locator) =>
      locator.evaluate((element) => {
        const target = element.querySelector('.ads-menu-item-content') ?? element;
        const range = document.createRange();
        range.selectNodeContents(target);
        return range.getBoundingClientRect().x;
      });
    const copy = await text(item(page, 'share'));
    near(await text(menu(page).locator('.ads-menu-group-title')), copy);
    near(await text(item(page, 'profile')), copy + 8);
  });

  test('the panel is at least as wide as its trigger', async ({ page }) => {
    await lab(page, { width: 420 });
    await openByClick(page);
    near((await rect(menu(page))).width, 420);
  });

  test('a dark menu has a dark panel', async ({ page }) => {
    await lab(page, { menuDark: true });
    await openByClick(page);
    await expect(menu(page)).toHaveCSS('background-color', 'rgb(0, 21, 41)');
  });

  test('on a dark page the panel is dark', async ({ page }) => {
    await lab(page, { dark: true });
    await openByClick(page);
    await expect(menu(page)).toHaveCSS('background-color', 'rgb(31, 31, 31)');
  });

  test('a placement above and to the right', async ({ page }) => {
    await lab(page, { placement: 'topRight', top: 600 });
    await openByClick(page);
    const trigger = await rect(main(page));
    const list = await rect(menu(page));
    near(list.y + list.height, trigger.y - 4);
    near(list.x + list.width, trigger.x + trigger.width);
  });

  test('without room below it flips above', async ({ page }) => {
    await lab(page, { top: 640 });
    await openByClick(page);
    const trigger = await rect(main(page));
    const list = await rect(menu(page));
    expect(list.y + list.height).toBeLessThanOrEqual(trigger.y);
  });

  test('a tall menu stays in the window and scrolls to every item (React 6.4.5)', async ({ page }) => {
    await lab(page, { many: 40, top: 250 });
    await openByClick(page);
    const list = await rect(menu(page));
    expect(list.y).toBeGreaterThanOrEqual(0);
    expect(list.y + list.height).toBeLessThanOrEqual(760);
    await page.keyboard.press('End');
    await expect(item(page, 'x39')).toBeFocused();
    const last = await rect(item(page, 'x39'));
    expect(last.y + last.height).toBeLessThanOrEqual(760);
    expect(last.y).toBeGreaterThanOrEqual(list.y);
    // The page did not scroll for it.
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('a long label at the edge of a narrow window is cut, not pushed out', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 700 });
    await lab(page, { long: true, left: 8 });
    await openByClick(page);
    const list = await rect(menu(page));
    expect(list.x).toBeGreaterThanOrEqual(0);
    expect(list.x + list.width).toBeLessThanOrEqual(360);
    // Below 400 px an item is 30 px high, not 32 (specs/narrow-screens.md, N2).
    near((await rect(item(page, 'edit'))).height, 30);
    expect(await item(page, 'edit').locator('.ads-menu-item-content').evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
  });

  test('near the right edge the panel aligns with the right edge of the trigger', async ({ page }) => {
    await lab(page, { left: 880 });
    await openByClick(page);
    const trigger = await rect(main(page));
    const list = await rect(menu(page));
    near(list.x + list.width, trigger.x + trigger.width);
    expect(list.x).toBeGreaterThanOrEqual(0);
  });

  test('right to left: the placement and the submenu are mirrored', async ({ page }) => {
    await lab(page, { rtl: true, left: 500 });
    await openByClick(page);
    const trigger = await rect(main(page));
    const list = await rect(menu(page));
    near(list.x + list.width, trigger.x + trigger.width);
    await item(page, 'share').hover();
    await expect(submenus(page)).toHaveCount(1);
    await settle(page);
    const sub = await rect(submenus(page).first());
    expect(sub.x + sub.width).toBeLessThanOrEqual(list.x + 8);
  });

  test('the panel follows the trigger while the page scrolls', async ({ page }) => {
    await lab(page, { tall: true, top: 300 });
    await openByClick(page);
    await page.evaluate(() => window.scrollBy(0, 120));
    await expect
      .poll(async () => {
        const trigger = await rect(main(page));
        return Math.round((await rect(menu(page))).y - trigger.y - trigger.height);
      })
      .toBe(4);
  });

  test('opening and closing move nothing on the page', async ({ page }) => {
    const before = [await rect(main(page)), await rect(page.locator('#next')), await rect(page.locator('#area'))];
    await openByClick(page);
    expect([await rect(main(page)), await rect(page.locator('#next')), await rect(page.locator('#area'))]).toEqual(before);
    await page.keyboard.press('Escape');
    await expect(panels(page)).toHaveCount(0);
    expect([await rect(main(page)), await rect(page.locator('#next')), await rect(page.locator('#area'))]).toEqual(before);
  });
});

test.describe('the pointer', () => {
  test('hover opens, the pointer crosses to the panel, leaving closes', async ({ page }) => {
    await lab(page, { trigger: ['hover'] });
    await glide(page, middle(await rect(main(page))));
    await expect(menu(page)).toBeVisible();
    await settle(page);
    await glide(page, middle(await rect(item(page, 'copy'))));
    await page.waitForTimeout(300);
    await expect(menu(page)).toBeVisible();
    await glide(page, { x: 950, y: 700 });
    await expect(panels(page)).toHaveCount(0);
  });

  test('hover into a submenu and back keeps the panel open; leaving it closes both', async ({ page }) => {
    await lab(page, { trigger: ['hover'] });
    await glide(page, middle(await rect(main(page))));
    await expect(menu(page)).toBeVisible();
    await settle(page);
    await glide(page, middle(await rect(item(page, 'share'))));
    await expect(submenus(page)).toHaveCount(1);
    await settle(page);
    await glide(page, middle(await rect(item(page, 'link'))));
    await page.waitForTimeout(400);
    await expect(menu(page)).toBeVisible();
    await expect(item(page, 'link')).toBeVisible();
    await glide(page, middle(await rect(item(page, 'copy'))));
    await page.waitForTimeout(400);
    await expect(menu(page)).toBeVisible();
    await expect(submenus(page)).toHaveCount(0);
    await glide(page, middle(await rect(item(page, 'share'))));
    await expect(submenus(page)).toHaveCount(1);
    await settle(page);
    await glide(page, middle(await rect(item(page, 'link'))));
    await glide(page, { x: 950, y: 700 });
    await expect(panels(page)).toHaveCount(0);
    await expect(submenus(page)).toHaveCount(0);
  });

  test('a choice closes the panel and a resting pointer does not open it again (P4)', async ({ page }) => {
    await lab(page, { trigger: ['hover'] });
    await glide(page, middle(await rect(main(page))));
    await expect(menu(page)).toBeVisible();
    await settle(page);
    const copy = middle(await rect(item(page, 'copy')));
    await glide(page, copy);
    await page.mouse.down();
    await page.mouse.up();
    await expect(panels(page)).toHaveCount(0);
    await page.mouse.move(copy.x + 3, copy.y + 1);
    await page.waitForTimeout(400);
    await expect(panels(page)).toHaveCount(0);
    await expect(log(page)).toHaveText('open:trigger click:copy close:menu');
  });

  test('a click opens, a second click closes, a click outside closes', async ({ page }) => {
    await openByClick(page);
    await main(page).click();
    await expect(panels(page)).toHaveCount(0);
    await openByClick(page);
    await page.mouse.click(950, 700);
    await expect(panels(page)).toHaveCount(0);
  });

  test('a mouse opening focuses the first item without a focus ring', async ({ page }) => {
    await openByClick(page);
    await expect(item(page, 'edit')).toBeFocused();
    await expect(item(page, 'edit')).toHaveCSS('outline-style', 'none');
  });

  test('a hover on the disabled trigger opens nothing', async ({ page }) => {
    await lab(page, { trigger: ['hover'], disabled: true });
    await glide(page, middle(await rect(main(page))));
    await page.waitForTimeout(400);
    await expect(panels(page)).toHaveCount(0);
  });
});

test.describe('the keyboard', () => {
  test('Tab to the trigger, Enter opens with a focus ring on the first item; arrows move; Escape returns', async ({ page }) => {
    await lab(page, { trigger: ['hover'] });
    await main(page).focus();
    await page.keyboard.press('Enter');
    await expect(item(page, 'edit')).toBeFocused();
    await expect(item(page, 'edit')).toHaveCSS('outline-style', 'solid');
    await expect(main(page)).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('ArrowDown');
    await expect(item(page, 'copy')).toBeFocused();
    await page.keyboard.press('ArrowDown');
    // The disabled item is skipped.
    await expect(item(page, 'share')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(panels(page)).toHaveCount(0);
    await expect(main(page)).toBeFocused();
    await expect(main(page)).toHaveAttribute('aria-expanded', 'false');
  });

  test('Space opens, and ArrowUp opens on the last item', async ({ page }) => {
    await main(page).focus();
    await page.keyboard.press('Space');
    await expect(item(page, 'edit')).toBeFocused();
    await page.keyboard.press('Escape');
    await page.keyboard.press('ArrowUp');
    await expect(item(page, 'modal')).toBeFocused();
  });

  for (const key of ['Enter', 'Space']) {
    test(`${key} chooses an item and the panel stays closed after the key is released`, async ({ page }) => {
      await main(page).focus();
      await page.keyboard.press('ArrowDown');
      await expect(item(page, 'edit')).toBeFocused();
      await page.keyboard.press(key);
      await expect(panels(page)).toHaveCount(0);
      await page.waitForTimeout(300);
      await expect(panels(page)).toHaveCount(0);
      await expect(main(page)).toBeFocused();
      await expect(log(page)).toHaveText('open:trigger click:edit close:menu');
    });
  }

  for (const key of ['Enter', 'Space']) {
    test(`${key} on a link item follows the link`, async ({ page }) => {
      await main(page).focus();
      await page.keyboard.press('ArrowDown');
      for (let step = 0; step < 4; step++) await page.keyboard.press('ArrowDown');
      await expect(item(page, 'docs')).toBeFocused();
      await page.keyboard.press(key);
      await expect(page).toHaveURL(/#dropdown-docs$/);
      await expect(log(page)).toContainText('click:docs');
    });
  }

  test('a click on a link item follows it', async ({ page }) => {
    await openByClick(page);
    await item(page, 'docs').click();
    await expect(page).toHaveURL(/#dropdown-docs$/);
    await expect(panels(page)).toHaveCount(0);
  });

  test('Tab from the menu closes it and goes to what follows the trigger', async ({ page }) => {
    await main(page).focus();
    await page.keyboard.press('ArrowDown');
    await expect(item(page, 'edit')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(panels(page)).toHaveCount(0);
    await expect(page.locator('#next')).toBeFocused();
  });

  test('Shift+Tab from the menu goes to what stands before the trigger', async ({ page }) => {
    await page.locator('#written').focus();
    await page.keyboard.press('ArrowDown');
    await expect(item(page, 'one')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(panels(page)).toHaveCount(0);
    await expect(page.locator('#before-written')).toBeFocused();
  });

  test('Tab from the trigger of an open panel goes on in the page, not into the menu', async ({ page }) => {
    await lab(page, { trigger: ['hover'] });
    await main(page).focus();
    await glide(page, middle(await rect(main(page))));
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(panels(page)).toHaveCount(0);
    await expect(page.locator('#next')).toBeFocused();
  });

  test('Tab walks into the controls around the menu, and out at the end', async ({ page }) => {
    await lab(page, { wrap: true });
    await main(page).focus();
    await page.keyboard.press('ArrowDown');
    await expect(item(page, 'edit')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('extra')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(item(page, 'edit')).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(panels(page)).toHaveCount(0);
    await expect(page.locator('#next')).toBeFocused();
  });

  test('into a submenu and out of it; Tab from a submenu leaves the Dropdown', async ({ page }) => {
    await page.locator('#written').focus();
    await page.keyboard.press('ArrowDown');
    await expect(item(page, 'one')).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowRight');
    await expect(item(page, 'deep')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(item(page, 'more')).toBeFocused();
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(item(page, 'deep')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(panels(page)).toHaveCount(0);
    await expect(submenus(page)).toHaveCount(0);
    await expect(page.locator('#in-modal')).toBeFocused();
  });
});

test.describe('a context menu', () => {
  const area = (page: Page) => page.locator('#area');

  test('opens at the pointer, 4px below it, and moves with a second right click', async ({ page }) => {
    const box = await rect(area(page));
    await page.mouse.click(box.x + 40, box.y + 30, { button: 'right' });
    await expect(menu(page)).toBeVisible();
    await settle(page);
    let list = await rect(menu(page));
    near(list.x, box.x + 40);
    near(list.y, box.y + 34);
    await expect(item(page, 'edit')).toBeFocused();
    await page.mouse.click(box.x + 20, box.y + 10, { button: 'right' });
    await expect(panels(page)).toHaveCount(1);
    await expect.poll(async () => Math.round((await rect(menu(page))).x)).toBe(Math.round(box.x + 20));
    list = await rect(menu(page));
    near(list.y, box.y + 14);
    await expect(log(page)).toHaveText('');
  });

  test('a left click and Escape close it', async ({ page }) => {
    const box = await rect(area(page));
    await page.mouse.click(box.x + 40, box.y + 30, { button: 'right' });
    await expect(menu(page)).toBeVisible();
    await page.mouse.click(box.x + 4, box.y + 4);
    await expect(panels(page)).toHaveCount(0);
    await page.mouse.click(box.x + 40, box.y + 30, { button: 'right' });
    await expect(item(page, 'edit')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(panels(page)).toHaveCount(0);
    await expect(area(page)).toBeFocused();
  });

  // The keys themselves make a context menu only in Chromium under automation (dropdown-menu-key.chromium.spec.ts); here
  // the two events a browser sends are dispatched, so that all three engines place the panel and move the focus.
  test('the context menu of a key opens at the element and focuses the first item', async ({ page }) => {
    await area(page).focus();
    await area(page).evaluate((element) => {
      element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ContextMenu', bubbles: true, cancelable: true }));
      const box = element.getBoundingClientRect();
      element.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: box.x + 8, clientY: box.y + 8 }));
    });
    await expect(menu(page)).toBeVisible();
    await settle(page);
    const box = await rect(area(page));
    const list = await rect(menu(page));
    near(list.x, box.x);
    near(list.y, box.y + box.height + 4);
    await expect(item(page, 'edit')).toBeFocused();
  });

  /** Right click at (40, 30) of an element. */
  async function openIn(page: Page, target: Locator): Promise<void> {
    const box = await rect(target);
    await page.mouse.click(box.x + 40, box.y + 30, { button: 'right' });
    await expect(menu(page)).toBeVisible();
    await settle(page);
  }
  /** The menu is 4px under the point (40, 30) of the element. */
  async function atPoint(page: Page, target: Locator): Promise<void> {
    const [box, list] = [await rect(target), await rect(menu(page))];
    near(list.x, box.x + 40);
    near(list.y, box.y + 34);
  }

  test('moves with the element when the page scrolls, with no step in between, and so does its submenu', async ({ page }) => {
    await lab(page, { tall: true });
    await openIn(page, area(page));
    // By the keyboard, with the pointer away: the scroll would put another item under a pointer that rests on the menu.
    await page.mouse.move(2, 2);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await expect(item(page, 'share')).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(submenus(page)).toBeVisible();
    await settle(page);
    const parts = async () => [await rect(area(page)), await rect(menu(page)), await rect(submenus(page))];
    const before = await parts();
    // Read in the task of the scroll: a panel that is placed again a frame later would still be at the old place.
    const moved = await page.evaluate(() => {
      const list = document.querySelector('.ads-dropdown ul.ads-menu-root') as HTMLElement;
      const from = list.getBoundingClientRect().y;
      window.scrollBy(0, 70);
      return list.getBoundingClientRect().y - from;
    });
    near(moved, -70);
    await settle(page);
    const after = await parts();
    for (const [index, box] of after.entries()) near(box.y - before[index].y, -70);
    await page.evaluate(() => window.scrollBy(0, -30));
    await settle(page);
    await atPoint(page, area(page));
    await expect(log(page)).toHaveText('');
  });

  test('a second right click after a scroll moves it to the new point', async ({ page }) => {
    await lab(page, { tall: true });
    await openIn(page, area(page));
    await page.evaluate(() => window.scrollBy(0, 40));
    await settle(page);
    const box = await rect(area(page));
    await page.mouse.click(box.x + 20, box.y + 10, { button: 'right' });
    await settle(page);
    near((await rect(menu(page))).x, box.x + 20);
    near((await rect(menu(page))).y, box.y + 14);
  });

  test('moves with the element when something above it grows', async ({ page }) => {
    await openIn(page, area(page));
    await area(page).evaluate((element) => ((element.parentElement!.parentElement as HTMLElement).style.top = '160px'));
    await settle(page);
    await atPoint(page, area(page));
  });

  test('closes when the point leaves the window; the focus goes back and the page does not jump', async ({ page }) => {
    await lab(page, { tall: true });
    await openIn(page, area(page));
    // The point is 130px from the top: at 120 it is still seen, and so is the menu.
    await page.evaluate(() => window.scrollTo(0, 120));
    await settle(page);
    await expect(menu(page)).toBeVisible();
    // The area is still partly in view, the point is not.
    await page.evaluate(() => window.scrollTo(0, 150));
    await expect(panels(page)).toHaveCount(0);
    await expect(area(page)).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(150);
    // Coming back does not open it again, and a new right click does.
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page);
    await expect(panels(page)).toHaveCount(0);
    await openIn(page, area(page));
    await atPoint(page, area(page));
  });

  test('in a box that scrolls it moves with the element, and closes when the point is scrolled out of the box', async ({ page }) => {
    // Room for the menu under the box, so that it does not open upwards.
    await page.setViewportSize({ width: 1000, height: 1200 });
    await lab(page, { areas: true });
    const target = page.locator('#in-box');
    await openIn(page, target);
    await page.locator('#box').evaluate((box) => (box.scrollTop = 50));
    await settle(page);
    await atPoint(page, target);
    await page.locator('#box').evaluate((box) => (box.scrollTop = 110));
    await expect(panels(page)).toHaveCount(0);
  });

  test('on a fixed element it stays on the screen with it', async ({ page }) => {
    await lab(page, { areas: true, tall: true });
    const target = page.locator('#fixed');
    await openIn(page, target);
    await page.evaluate(() => window.scrollBy(0, 300));
    await settle(page);
    await atPoint(page, target);
  });
});

test.describe('dialogs', () => {
  test('an item opens a dialog: the focus goes in, and back to the trigger when it closes (Vue 5139)', async ({ page }) => {
    await main(page).focus();
    await page.keyboard.press('ArrowUp');
    await expect(item(page, 'modal')).toBeFocused();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Opened from a menu' });
    await expect(dialog).toBeVisible();
    await expect(panels(page)).toHaveCount(0);
    await expect.poll(() => dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(main(page)).toBeFocused();
  });

  test('a Dropdown inside a dialog works with the pointer and the keyboard; Escape closes the menu first', async ({ page }) => {
    await page.locator('#in-modal').click();
    const dialog = page.getByRole('dialog', { name: 'A dialog with a menu' });
    await expect(dialog).toBeVisible();
    await page.locator('#inside').focus();
    await page.keyboard.press('Enter');
    await expect(item(page, 'inside')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(panels(page)).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await expect(page.locator('#inside')).toBeFocused();
    await page.locator('#inside').click();
    await item(page, 'inside').click();
    await expect(log(page)).toContainText('click:inside');
    await expect(dialog).toBeVisible();
  });
});

test.describe('a touch screen', () => {
  test.use({ hasTouch: true });

  const tap = async (page: Page, locator: Locator) => {
    const at = middle(await rect(locator));
    await page.touchscreen.tap(at.x, at.y);
  };

  test('a tap opens a hover Dropdown, a tap on an item chooses it', async ({ page }) => {
    await lab(page, { trigger: ['hover'] });
    await tap(page, main(page));
    await expect(menu(page)).toBeVisible();
    await settle(page);
    await page.waitForTimeout(300);
    await expect(menu(page)).toBeVisible();
    await tap(page, item(page, 'copy'));
    await expect(panels(page)).toHaveCount(0);
    await expect(log(page)).toContainText('click:copy');
  });

  test('a tap opens a click Dropdown and a tap outside closes it', async ({ page }) => {
    await tap(page, main(page));
    await expect(menu(page)).toBeVisible();
    await page.touchscreen.tap(950, 700);
    await expect(panels(page)).toHaveCount(0);
  });

  test('a tap on a title opens its submenu, a tap on its item chooses', async ({ page }) => {
    await tap(page, main(page));
    await expect(menu(page)).toBeVisible();
    await settle(page);
    await tap(page, item(page, 'share'));
    await expect(submenus(page)).toHaveCount(1);
    await settle(page);
    await tap(page, item(page, 'link'));
    await expect(panels(page)).toHaveCount(0);
    await expect(log(page)).toContainText('click:link');
  });
});

test.describe('forced colors', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
  });

  const outline = (locator: Locator, side: string) =>
    locator.evaluate((element, s) => getComputedStyle(element).getPropertyValue(`border-${s}-width`), side);

  test('the panel has a border, and so has the panel around other content', async ({ page }) => {
    await openByClick(page);
    expect(await outline(menu(page), 'top')).toBe('1px');
    await page.keyboard.press('Escape');
    await lab(page, { wrap: true });
    await openByClick(page);
    expect(await outline(page.locator('.ads-dropdown-surface'), 'top')).toBe('1px');
  });

  test('the selected item is marked, and the focused one has an outline', async ({ page }) => {
    await lab(page, { selectable: true });
    await main(page).focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await openByClick(page);
    const bar = (key: string) =>
      item(page, key).evaluate((element) => {
        const style = getComputedStyle(element);
        return `${style.borderLeftWidth} ${style.borderLeftColor}`;
      });
    expect(await bar('copy')).not.toBe(await bar('edit'));
    await page.keyboard.press('ArrowDown');
    await expect(item(page, 'copy')).toHaveCSS('outline-style', 'solid');
  });
});
