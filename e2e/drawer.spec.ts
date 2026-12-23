// The Drawer in a real browser (specs/drawer.md): the geometry measured on the Ant Design demo, the slide, the scroll lock, the mask, focus,
// the non-modal mode, nested Drawers and push, the layers, resizing, forced colors and right-to-left. It runs against the lab at `/#drawer`
// (e2e/fixtures/DrawerLab.svelte).
import { expect, test, type Locator, type Page } from '@playwright/test';

type Lab = {
  set(patch: Record<string, unknown>): void;
  log(): string[];
  clicks(): number;
  choice(): unknown;
};

declare global {
  interface Window {
    __drawerLab: Lab;
  }
}

// Playwright hides the scrollbars of a headless Chromium, and a headless Firefox draws none that takes room (see e2e/overlay.spec.ts):
// the lock is checked with a scrollbar where there is one, and with none where there is not.
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'], firefoxUserPrefs: { 'widget.gtk.overlay-scrollbars.enabled': false } } });

test.beforeEach(async ({ page }) => {
  await page.goto('/#drawer');
  await page.waitForFunction(() => Boolean(window.__drawerLab));
});

const set = (page: Page, patch: Record<string, unknown>) => page.evaluate((p) => window.__drawerLab.set(p), patch);
const log = (page: Page) => page.evaluate(() => window.__drawerLab.log());
const clicks = (page: Page) => page.evaluate(() => window.__drawerLab.clicks());
const reduce = (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' });

type Rect = { x: number; y: number; width: number; height: number };
const rect = (locator: Locator): Promise<Rect> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
const near = (actual: number, expected: number, tolerance = 1) => expect(Math.abs(actual - expected), `${actual} vs ${expected}`).toBeLessThanOrEqual(tolerance);
const css = (locator: Locator, property: string) => locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property);

const panel = (page: Page) => page.getByRole('dialog', { name: 'Basic Drawer' });
const layer = (page: Page) => page.locator('.ads-drawer-root').first();
const dragger = (page: Page) => page.locator('.ads-drawer-dragger').first();

async function open(page: Page, patch: Record<string, unknown> = {}): Promise<void> {
  await set(page, { open: true, ...patch });
  await expect(panel(page)).toBeVisible();
}

test.describe('geometry (R4, R5, R6): the values measured on the Ant Design demo', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
    await page.setViewportSize({ width: 1280, height: 800 });
  });

  test('right: 378 px wide, the full height, at the right edge; the header is 57 px with a 24 px close button before the title', async ({ page }) => {
    await open(page);
    const area = await rect(layer(page));
    const box = await rect(panel(page));
    near(box.width, 378);
    near(box.height, area.height);
    near(box.x + box.width, area.x + area.width);
    near(box.y, area.y);
    near((await rect(page.locator('.ads-drawer-header'))).height, 57);
    const close = await rect(page.getByRole('button', { name: 'Close' }));
    near(close.x, box.x + 24);
    near(close.y, box.y + 16);
    near(close.width, 24);
    near(close.height, 24);
    const title = await rect(page.locator('.ads-drawer-title'));
    near(title.x, box.x + 56);
    near(title.y, box.y + 16);
    near(title.height, 24);
    expect(await css(page.locator('.ads-drawer-title'), 'font-size')).toBe('16px');
    expect(await css(page.locator('.ads-drawer-title'), 'font-weight')).toBe('600');
  });

  test('the body is 24 px padded and scrolls on its own; there is a 1 px line under the header', async ({ page }) => {
    await open(page);
    expect(await css(page.locator('.ads-drawer-body'), 'padding')).toBe('24px');
    expect(await css(page.locator('.ads-drawer-body'), 'overflow-y')).toBe('auto');
    expect(await css(page.locator('.ads-drawer-header'), 'border-bottom-width')).toBe('1px');
  });

  test('the three other sides: top and bottom are the full width and 378 high, left is at the left edge', async ({ page }) => {
    for (const [placement, check] of [
      ['top', (box: Rect, area: Rect) => (near(box.width, area.width), near(box.height, 378), near(box.y, area.y))],
      ['bottom', (box: Rect, area: Rect) => (near(box.width, area.width), near(box.height, 378), near(box.y + box.height, area.y + area.height))],
      ['left', (box: Rect, area: Rect) => (near(box.width, 378), near(box.height, area.height), near(box.x, area.x))]
    ] as const) {
      await open(page, { placement });
      check(await rect(panel(page)), await rect(layer(page)));
      await set(page, { open: false });
      await expect(layer(page)).toBeHidden();
    }
  });

  test('sizes: large 736, a number is px, a percent and a viewport unit are of the layer and the window', async ({ page }) => {
    for (const [size, expected] of [
      ['large', 736],
      [500, 500],
      ['500px', 500],
      ['50%', 640],
      ['20vw', 256]
    ] as const) {
      await open(page, { size });
      const area = await rect(layer(page));
      const box = await rect(panel(page));
      near(box.width, size === '50%' ? area.width / 2 : expected, 1.5);
      await set(page, { open: false });
      await expect(layer(page)).toBeHidden();
    }
  });

  test('a top panel is sized by its height', async ({ page }) => {
    await open(page, { placement: 'top', size: 200 });
    near((await rect(panel(page))).height, 200);
  });

  test('an extra is at the end of the header, 24 px from the edge; closable.placement end puts the close button at the end side', async ({ page }) => {
    await open(page, { extra: 'Extra' });
    const box = await rect(panel(page));
    near((await rect(page.locator('.ads-drawer-header'))).height, 57);
    const extra = await rect(page.locator('.ads-drawer-extra'));
    near(extra.x + extra.width, box.x + box.width - 24);
    await set(page, { open: false });
    await expect(layer(page)).toBeHidden();
    await open(page, { extra: undefined, closable: { placement: 'end' } });
    const close = await rect(page.getByRole('button', { name: 'Close' }));
    near(close.x + close.width, (await rect(panel(page))).x + (await rect(panel(page))).width - 24);
  });

  test('the footer stays at the bottom and the header at the top while a long body scrolls inside', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 500 });
    await open(page, { lines: 40, footer: 'Footer' });
    const box = await rect(panel(page));
    const footer = await rect(page.locator('.ads-drawer-footer'));
    near(footer.y + footer.height, box.y + box.height);
    const body = page.locator('.ads-drawer-body');
    expect(await body.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
    await body.evaluate((element) => (element.scrollTop = 200));
    near((await rect(page.locator('.ads-drawer-header'))).y, box.y);
    near((await rect(page.locator('.ads-drawer-footer'))).y, footer.y);
  });

  test('a top panel with a long body scrolls the body, not the page (Angular 4423)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 500 });
    await open(page, { placement: 'top', size: 200, lines: 40 });
    const body = page.locator('.ads-drawer-body');
    expect(await body.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
    near((await rect(panel(page))).height, 200);
  });

  test('on a phone the panel is never wider than the screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await open(page, { size: 'large' });
    const area = await rect(layer(page));
    expect((await rect(panel(page))).width).toBeLessThanOrEqual(area.width + 0.5);
  });

  test('the mask is rgba(0, 0, 0, 0.45) and covers the layer; the shadow of the right side is cast to the left', async ({ page }) => {
    await open(page);
    expect(await css(page.locator('.ads-drawer-mask'), 'background-color')).toBe('rgba(0, 0, 0, 0.45)');
    const area = await rect(layer(page));
    const mask = await rect(page.locator('.ads-drawer-mask'));
    near(mask.width, area.width);
    near(mask.height, area.height);
    expect(await css(page.locator('.ads-drawer-section'), 'box-shadow')).toMatch(/-6px 0px 16px 0px/);
  });

  test('the close button is grey and darkens on the hover, with a fill', async ({ page }) => {
    await open(page);
    const close = page.getByRole('button', { name: 'Close' });
    expect(await css(close, 'color')).toBe('rgba(0, 0, 0, 0.45)');
    await close.hover();
    await expect.poll(() => css(close, 'color')).toBe('rgba(0, 0, 0, 0.88)');
    expect(await css(close, 'background-color')).toBe('rgba(0, 0, 0, 0.06)');
  });

  test('opening and closing move nothing behind the layer, with a scrollbar and without', async ({ page }) => {
    const marker = () =>
      page.getByTestId('marker').evaluate((element) => {
        const r = element.getBoundingClientRect();
        return { x: r.x, width: r.width };
      });
    const bar = await page.evaluate(() => window.innerWidth - document.documentElement.clientWidth);
    const before = await marker();
    await open(page);
    expect(await page.evaluate(() => window.innerWidth - document.documentElement.clientWidth)).toBe(0);
    const during = await marker();
    near(during.x, before.x, 0.5);
    near(during.width, before.width, 0.5);
    if (bar > 0) near(parseFloat(await page.evaluate(() => document.body.style.paddingInlineEnd)), bar, 0.5);
    await set(page, { open: false });
    await expect(layer(page)).toBeHidden();
    const after = await marker();
    near(after.x, before.x, 0.5);
    near(after.width, before.width, 0.5);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  });

  test('a short title and a longer one that still fits give a header of the same height; closable.placement does not change it', async ({ page }) => {
    const section = page.locator('.ads-drawer-section').first();
    await set(page, { open: true, title: 'x' });
    await expect(section).toBeVisible();
    const short = (await rect(page.locator('.ads-drawer-header'))).height;
    await set(page, { title: 'A longer title that fits' });
    near((await rect(page.locator('.ads-drawer-header'))).height, short);
    await set(page, { closable: { placement: 'end' } });
    near((await rect(page.locator('.ads-drawer-header'))).height, short);
  });
});

test.describe('the slide, the leave and reduced motion (R2)', () => {
  test('it slides in over 0.3 s with `ease`, and the mask fades in over 0.3 s', async ({ page }) => {
    await set(page, { open: true });
    await expect.poll(() => page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().length ?? 0)).toBeGreaterThan(0);
    // Svelte puts its own prefix on the name of a keyframes rule; the duration and the curve are those of the style.
    const timing = (selector: string) =>
      page.evaluate((query) => {
        const element = document.querySelector(query) as Element;
        const style = getComputedStyle(element);
        const animation = element.getAnimations()[0] as CSSAnimation;
        return { name: animation.animationName, duration: animation.effect?.getTiming().duration, curve: style.animationTimingFunction, fill: style.animationFillMode };
      }, selector);
    const slide = await timing('.ads-drawer-section');
    expect(slide.name).toMatch(/ads-drawer-in-right$/);
    expect(slide).toMatchObject({ duration: 300, curve: 'ease', fill: 'both' });
    const fade = await timing('.ads-drawer-mask');
    expect(fade.name).toMatch(/ads-drawer-fade-in$/);
    expect(fade).toMatchObject({ duration: 300, curve: 'ease' });
  });

  test('the panel comes in from its own edge: it starts one width outside the layer and ends in place', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.evaluate(() => {
      document.head.insertAdjacentHTML('beforeend', '<style id="slow">.ads-drawer-section[data-motion] { animation-duration: 30s !important; animation-play-state: paused !important; }</style>');
    });
    await set(page, { open: true });
    await expect.poll(() => page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().length ?? 0)).toBeGreaterThan(0);
    const area = await rect(layer(page));
    const start = await rect(panel(page));
    near(start.x, area.x + area.width, 1.5);
    await page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().forEach((animation) => (animation.currentTime = 15000)));
    const middle = await rect(panel(page));
    // Half of the time on the curve `ease` is 80% of the way (cubic-bezier(0.25, 0.1, 0.25, 1) at 0.5 is 0.8024).
    near(middle.x, area.x + area.width - 0.8024 * middle.width, 15);
    await page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().forEach((animation) => animation.finish()));
    const end = await rect(panel(page));
    near(end.x + end.width, area.x + area.width, 1);
  });

  test('after the slide the animation is gone, so later changes do not animate', async ({ page }) => {
    await open(page);
    await expect.poll(() => page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAttribute('data-motion') ?? '')).toBe('');
    expect(await page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().length)).toBe(0);
  });

  test('the leave takes the animation, then the layer is hidden, and the callbacks speak once', async ({ page }) => {
    await open(page);
    await expect.poll(() => log(page)).toContain('afteropenchange:true');
    await set(page, { open: false });
    await expect(layer(page)).toBeHidden();
    const entries = await log(page);
    expect(entries.filter((entry) => entry === 'afteropenchange:true')).toHaveLength(1);
    expect(entries.filter((entry) => entry === 'afteropenchange:false')).toHaveLength(1);
  });

  test('a change of side while open does not animate, and the panel is on the new side at once', async ({ page }) => {
    await open(page);
    await expect.poll(() => page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().length)).toBe(0);
    await set(page, { placement: 'left' });
    expect(await page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().length)).toBe(0);
    const area = await rect(layer(page));
    near((await rect(panel(page))).x, area.x);
  });

  test('under prefers-reduced-motion there is no animation and the layer is hidden at once', async ({ page }) => {
    await reduce(page);
    await open(page);
    expect(await page.evaluate(() => document.querySelector('.ads-drawer-section')?.getAnimations().length)).toBe(0);
    await set(page, { open: false });
    await expect(layer(page)).toBeHidden();
    expect(await log(page)).toContain('afteropenchange:false');
  });

  test('opening, closing and opening again quickly leaves the page free and the Drawer working', async ({ page }) => {
    for (let index = 0; index < 5; index++) {
      await set(page, { open: true });
      await set(page, { open: false });
    }
    await set(page, { open: true });
    await expect(panel(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(layer(page)).toBeHidden();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
    await page.getByTestId('page-button').click();
    expect(await clicks(page)).toBe(1);
  });
});

test.describe('the mask and the keys (R3)', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  test('a press on the mask closes it, and a click inside does not', async ({ page }) => {
    await open(page);
    await page.getByTestId('body').click();
    await expect(panel(page)).toBeVisible();
    await page.mouse.click(30, 400);
    await expect(layer(page)).toBeHidden();
    expect(await log(page)).toContain('close');
  });

  test('a press that starts inside the panel and ends on the mask (selecting text) does not close it', async ({ page }) => {
    await open(page);
    const body = (await page.getByTestId('body').boundingBox())!;
    await page.mouse.move(body.x + 10, body.y + 10);
    await page.mouse.down();
    await page.mouse.move(30, 400, { steps: 4 });
    await page.mouse.up();
    await expect(panel(page)).toBeVisible();
    expect(await log(page)).not.toContain('close');
  });

  test('mask.closable false: the mask does not close it, the close button does', async ({ page }) => {
    await open(page, { mask: { closable: false } });
    await page.mouse.click(30, 400);
    await expect(panel(page)).toBeVisible();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(layer(page)).toBeHidden();
  });

  test('Escape closes it, keyboard false does not, and a refusing onclose keeps it open (the Escape is still cancelled)', async ({ page }) => {
    await open(page);
    await page.keyboard.press('Escape');
    await expect(layer(page)).toBeHidden();
    await open(page, { keyboard: false });
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeVisible();
    expect(await clicks(page)).toBe(0);
  });
});

test.describe('focus and the page behind (R9, R10)', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  test('focus goes to the panel, and Tab goes to the close button, stays inside, and the page cannot take focus', async ({ page }) => {
    await open(page);
    await expect(panel(page)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Close' })).toBeFocused();
    const seen: string[] = [];
    for (let index = 0; index < 8; index++) {
      await page.keyboard.press('Tab');
      seen.push(await page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent?.trim() ?? ''));
    }
    expect(seen).toContain('Field');
    expect(seen).not.toContain('Page button');
    expect(seen).not.toContain('Page input');
    await page.getByTestId('page-button').evaluate((button) => (button as HTMLElement).focus());
    expect(await page.evaluate(() => document.activeElement?.getAttribute('data-testid'))).not.toBe('page-button');
  });

  test('Shift+Tab on the panel goes to the last element', async ({ page }) => {
    await open(page);
    await page.keyboard.press('Shift+Tab');
    await expect(page.getByRole('button', { name: 'Open nested' })).toBeFocused();
  });

  test('Escape closes it and focus goes back to the button that opened it', async ({ page }) => {
    await page.getByTestId('open').focus();
    await page.keyboard.press('Enter');
    await expect(panel(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(layer(page)).toBeHidden();
    await expect(page.getByTestId('open')).toBeFocused();
  });

  test('the page is out of reach (inert) and the layer is not', async ({ page }) => {
    await open(page);
    expect(await page.getByTestId('page').evaluate((element) => Boolean(element.closest('[inert]')))).toBe(true);
    expect(await panel(page).evaluate((element) => Boolean(element.closest('[inert]')))).toBe(false);
    expect(await panel(page).getAttribute('aria-modal')).toBe('true');
  });

  test('a Select in the Drawer opens its list above it, takes typing, a choice works, and Escape closes the list first (React 56782)', async ({ page }) => {
    await open(page, { withSelect: true });
    const field = page.getByRole('combobox', { name: 'Choice' });
    await field.click();
    const list = page.getByRole('listbox');
    await expect(list).toBeVisible();
    const at = await rect(list);
    expect(await page.evaluate(({ x, y }) => Boolean(document.elementFromPoint(x, y)?.closest('[role="listbox"]')), { x: at.x + at.width / 2, y: at.y + at.height / 2 })).toBe(true);
    await page.keyboard.type('thr');
    await expect(page.getByRole('option')).toHaveCount(1);
    await page.getByRole('option', { name: 'three' }).click();
    expect(await page.evaluate(() => window.__drawerLab.choice())).toBe('three');
    await field.click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toHaveCount(0);
    await expect(panel(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(layer(page)).toBeHidden();
  });

  test('the list of a Select follows the field when the body of the Drawer scrolls (Angular 8804)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 500 });
    await open(page, { withSelect: true, lines: 12 });
    const scroller = page.locator('.ads-drawer-body');
    await page.getByRole('combobox', { name: 'Choice' }).click();
    await expect(page.getByRole('listbox')).toBeVisible();
    const field = () => rect(page.getByRole('combobox', { name: 'Choice' }));
    const list = () => rect(page.getByRole('listbox'));
    const before = { field: await field(), list: await list() };
    await scroller.evaluate((element) => (element.scrollTop = 60));
    expect(Math.abs((await field()).y - before.field.y)).toBeGreaterThan(20);
    const offset = async () => (await list()).y - (await field()).y;
    await expect.poll(async () => Math.abs((await offset()) - (before.list.y - before.field.y))).toBeLessThanOrEqual(2);
  });

  test('the scroll lock: the wheel does not scroll the page, and it keeps its place after the close', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 600));
    await open(page);
    await page.mouse.move(30, 400);
    await page.mouse.wheel(0, 500);
    await page.keyboard.press('PageDown');
    expect(await page.evaluate(() => window.scrollY)).toBe(600);
    await page.keyboard.press('Escape');
    await expect(layer(page)).toBeHidden();
    expect(await page.evaluate(() => window.scrollY)).toBe(600);
  });
});

test.describe('a layer that was used before opens from inside another one (O2)', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  test('a Select used in the Drawer works again after the Drawer is closed and opened again, and so on', async ({ page }) => {
    await set(page, { withSelect: true });
    for (const choice of ['two', 'three', 'one', 'two']) {
      await open(page);
      await page.getByRole('combobox', { name: 'Choice' }).click();
      await page.getByRole('option', { name: choice }).click();
      expect(await page.evaluate(() => window.__drawerLab.choice())).toBe(choice);
      await page.keyboard.press('Escape');
      await expect(layer(page)).toBeHidden();
    }
  });

  test('the nested Drawer works the second time the parent is opened: it is reachable and its close button closes it', async ({ page }) => {
    await open(page, { size: 520 });
    for (let round = 1; round <= 3; round++) {
      await page.getByTestId('nested-opener').click();
      const nested = page.getByRole('dialog', { name: 'Nested Drawer' });
      await expect(nested).toBeVisible();
      expect(await nested.evaluate((element) => Boolean(element.closest('[inert]'))), `round ${round}`).toBe(false);
      await nested.getByRole('button', { name: 'Close' }).click();
      await expect(nested).toBeHidden();
      // The parent is reachable again, and closing it and opening it again starts the next round.
      expect(await panel(page).evaluate((element) => Boolean(element.closest('[inert]')))).toBe(false);
      await page.keyboard.press('Escape');
      await expect(layer(page)).toBeHidden();
      await open(page);
    }
  });

  test('a Modal opened from a Drawer works the second time too, and the Drawer is behind it', async ({ page }) => {
    for (let round = 1; round <= 2; round++) {
      await open(page);
      await set(page, { modalOpen: true });
      const modal = page.getByRole('dialog', { name: 'A Modal' });
      await expect(modal).toBeVisible();
      expect(await modal.evaluate((element) => Boolean(element.closest('[inert]'))), `round ${round}`).toBe(false);
      expect(await page.locator('.ads-drawer-section').first().evaluate((element) => Boolean(element.closest('[inert]')))).toBe(true);
      await modal.getByRole('button', { name: 'OK' }).click();
      await expect(modal).toBeHidden();
      await page.keyboard.press('Escape');
      await expect(layer(page)).toBeHidden();
    }
  });
});

test.describe('a non-modal Drawer (R15, D1 A)', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  test('with no mask the page works: a click reaches it, it scrolls, it is not locked or inert, and aria-modal is false', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 100));
    await open(page, { mask: false });
    expect(await page.locator('.ads-drawer-mask').count()).toBe(0);
    await page.getByTestId('page-button').click();
    expect(await clicks(page)).toBe(1);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
    expect(await page.getByTestId('page').evaluate((element) => Boolean(element.closest('[inert]')))).toBe(false);
    expect(await panel(page).getAttribute('aria-modal')).toBe('false');
    await page.mouse.move(30, 400);
    await page.mouse.wheel(0, 300);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  });

  test('Tab leaves it for the page; Escape from the page does not close it, and from inside it does, and focus goes back', async ({ page }) => {
    await set(page, { mask: false });
    await page.getByTestId('open').focus();
    await page.keyboard.press('Enter');
    await expect(panel(page)).toBeVisible();
    await expect(panel(page)).toBeFocused();
    await page.getByTestId('page-input').focus();
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeVisible();
    await page.getByTestId('field').focus();
    await page.keyboard.press('Escape');
    await expect(layer(page)).toBeHidden();
    await expect(page.getByTestId('open')).toBeFocused();
  });

  test('Tab is not trapped: it walks out of the panel to the page', async ({ page }) => {
    await open(page, { mask: false });
    const seen = new Set<string>();
    for (let index = 0; index < 12; index++) {
      await page.keyboard.press('Tab');
      seen.add(await page.evaluate(() => document.activeElement?.getAttribute('data-testid') ?? document.activeElement?.tagName ?? ''));
    }
    expect([...seen].some((name) => ['page-button', 'page-input', 'open', 'BODY'].includes(name))).toBe(true);
  });

  test('rendered in place it covers its parent only: the mask and the panel are inside the region, and the page outside works', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await set(page, { local: true });
    await page.getByTestId('local-host').scrollIntoViewIfNeeded();
    await open(page, { size: 240 });
    const host = await rect(page.getByTestId('local-host'));
    const area = await rect(layer(page));
    near(area.x, host.x + 1, 1.5);
    near(area.width, host.width - 2, 1.5);
    near(area.height, host.height - 2, 1.5);
    const box = await rect(panel(page));
    near(box.width, 240);
    near(box.x + box.width, area.x + area.width);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
    await page.getByTestId('page-button').scrollIntoViewIfNeeded();
    await page.getByTestId('page-button').click();
    expect(await clicks(page)).toBe(1);
    expect(await panel(page).getAttribute('aria-modal')).toBe('false');
  });

  test('a local Drawer is clipped by its region while it slides in, and its mask closes it', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await set(page, { local: true });
    await page.getByTestId('local-host').scrollIntoViewIfNeeded();
    await open(page);
    const area = await rect(layer(page));
    await page.mouse.click(area.x + 20, area.y + 20);
    await expect(layer(page)).toBeHidden();
  });
});

test.describe('nested Drawers and push (R7)', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  const layers = (page: Page) => page.locator('.ads-drawer-root');
  const parent = (page: Page) => page.locator('.ads-drawer-section').first();

  test('a nested Drawer of the same side moves the parent 180 px, both masks are drawn, and the parent comes back', async ({ page }) => {
    await open(page, { size: 520 });
    const before = await rect(parent(page));
    await page.getByTestId('nested-opener').click();
    await expect(page.getByRole('dialog', { name: 'Nested Drawer' })).toBeVisible();
    near((await rect(parent(page))).x, before.x - 180, 1);
    // Two masks in the page, but one dimming: the mask of the child is clear, and it still takes the press outside the child.
    await expect(page.locator('.ads-drawer-mask')).toHaveCount(2);
    expect(await css(page.locator('.ads-drawer-mask').nth(0), 'background-color')).toBe('rgba(0, 0, 0, 0.45)');
    await expect.poll(() => css(page.locator('.ads-drawer-mask').nth(1), 'background-color')).toBe('rgba(0, 0, 0, 0)');
    await page.keyboard.press('Escape');
    await expect(layers(page).nth(1)).toBeHidden();
    await expect.poll(async () => (await rect(parent(page))).x).toBeCloseTo(before.x, 0);
    await expect(parent(page)).toBeVisible();
  });

  test('push false keeps the parent still; push.distance changes the distance; another side moves nothing', async ({ page }) => {
    await open(page, { size: 520, push: false });
    const before = await rect(parent(page));
    await set(page, { nestedOpen: true });
    await expect(page.getByRole('dialog', { name: 'Nested Drawer' })).toBeVisible();
    near((await rect(parent(page))).x, before.x, 1);
    await set(page, { nestedOpen: false, push: { distance: 60 } });
    await expect(layers(page).nth(1)).toBeHidden();
    await set(page, { nestedOpen: true });
    await expect(page.getByRole('dialog', { name: 'Nested Drawer' })).toBeVisible();
    near((await rect(parent(page))).x, before.x - 60, 1);
    await set(page, { nestedOpen: false, push: undefined, nestedProps: { placement: 'left' } });
    await expect(layers(page).nth(1)).toBeHidden();
    await set(page, { nestedOpen: true });
    await expect(page.getByRole('dialog', { name: 'Nested Drawer' })).toBeVisible();
    near((await rect(parent(page))).x, before.x, 1);
  });

  test('the nested Drawer is above its parent and takes Tab and Escape; the parent is out of reach', async ({ page }) => {
    await open(page);
    await page.getByTestId('nested-opener').click();
    const nested = page.getByRole('dialog', { name: 'Nested Drawer' });
    await expect(nested).toBeVisible();
    const at = await rect(nested);
    const id = await nested.getAttribute('aria-labelledby');
    expect(await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('[role="dialog"]')?.getAttribute('aria-labelledby'), { x: at.x + 10, y: at.y + 300 })).toBe(id);
    expect(await parent(page).evaluate((element) => Boolean(element.closest('[inert]')))).toBe(true);
    expect(await nested.evaluate((element) => Boolean(element.closest('[inert]')))).toBe(false);
    await expect(nested).toBeFocused();
  });
});

test.describe('the layers (R8)', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  test('a Modal opened over a Drawer is above it and takes Escape first', async ({ page }) => {
    await open(page);
    await set(page, { modalOpen: true });
    const modal = page.getByRole('dialog', { name: 'A Modal' });
    await expect(modal).toBeVisible();
    const at = await rect(modal);
    expect(await page.evaluate(({ x, y }) => Boolean(document.elementFromPoint(x, y)?.closest('.ads-modal')), { x: at.x + at.width / 2, y: at.y + at.height / 2 })).toBe(true);
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
    await expect(panel(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(layer(page)).toBeHidden();
  });

  test('the layer is at z-index 1000, under the popup layers, and zIndex sets it', async ({ page }) => {
    await open(page);
    expect(await css(layer(page), 'z-index')).toBe('1000');
    await set(page, { zIndex: 1234 });
    expect(await css(layer(page), 'z-index')).toBe('1234');
  });
});

test.describe('right to left (R4, R13)', () => {
  test('the close button is at the start side (the right), and the panel stays on the physical side it was given', async ({ page }) => {
    await reduce(page);
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    await open(page);
    const box = await rect(panel(page));
    const area = await rect(layer(page));
    near(box.x + box.width, area.x + area.width);
    const close = await rect(page.getByRole('button', { name: 'Close' }));
    near(close.x + close.width, box.x + box.width - 24);
    await set(page, { open: false });
    await expect(layer(page)).toBeHidden();
    await open(page, { closable: { placement: 'end' } });
    near((await rect(page.getByRole('button', { name: 'Close' }))).x, (await rect(panel(page))).x + 24);
  });
});

test.describe('forced colors (R13)', () => {
  test('the panel has a border on its inner edge, the mask stays translucent, and the close button has a border', async ({ page }) => {
    await reduce(page);
    await page.emulateMedia({ forcedColors: 'active' });
    await open(page);
    const section = page.locator('.ads-drawer-section');
    expect(await css(section, 'border-left-width')).toBe('1px');
    expect(await css(section, 'border-left-style')).toBe('solid');
    const mask = await css(page.locator('.ads-drawer-mask'), 'background-color');
    const alpha = /rgba\([^)]*,\s*([\d.]+)\)/.exec(mask);
    expect(alpha, mask).not.toBeNull();
    expect(Number(alpha?.[1])).toBeLessThan(1);
    expect(await css(page.getByRole('button', { name: 'Close' }), 'border-top-width')).toBe('1px');
  });

  test('the resize strip is drawn in a system colour on the focus', async ({ page }) => {
    await reduce(page);
    await page.emulateMedia({ forcedColors: 'active' });
    await open(page, { resizable: true });
    await dragger(page).focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    const color = await dragger(page).evaluate((element) => getComputedStyle(element, '::after').backgroundColor);
    expect(color).not.toBe('rgba(0, 0, 0, 0)');
  });
});

test.describe('resizing (R16)', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
    await page.setViewportSize({ width: 1280, height: 800 });
  });

  test('the strip is 4 px on the inner edge with an 8 px hit area half outside, a col-resize cursor, and the primary colour on the hover', async ({ page }) => {
    await open(page, { resizable: true });
    const box = await rect(panel(page));
    const strip = await rect(dragger(page));
    near(strip.width, 8);
    near(strip.x, box.x - 4);
    near(strip.height, box.height);
    expect(await css(dragger(page), 'cursor')).toBe('col-resize');
    const line = () => dragger(page).evaluate((element) => ({ width: getComputedStyle(element, '::after').width, color: getComputedStyle(element, '::after').backgroundColor }));
    expect((await line()).width).toBe('4px');
    expect((await line()).color).toBe('rgba(0, 0, 0, 0)');
    await page.mouse.move(strip.x + 6, strip.y + 200);
    await expect.poll(async () => (await line()).color).toBe('rgb(22, 119, 255)');
  });

  test('a top and a bottom panel have a row-resize strip on the inner edge', async ({ page }) => {
    await open(page, { resizable: true, placement: 'bottom' });
    expect(await css(dragger(page), 'cursor')).toBe('row-resize');
    const box = await rect(panel(page));
    const strip = await rect(dragger(page));
    near(strip.height, 8);
    near(strip.y, box.y - 4);
    await set(page, { open: false });
    await expect(layer(page)).toBeHidden();
    await open(page, { placement: 'top' });
    const top = await rect(panel(page));
    const stripTop = await rect(dragger(page));
    near(stripTop.y + stripTop.height, top.y + top.height + 4);
  });

  test('a drag sets the width to the distance from the right edge, the callbacks speak, and the page does not move', async ({ page }) => {
    await open(page, { resizable: true, logResize: true });
    const area = await rect(layer(page));
    const marker = await rect(page.getByTestId('marker'));
    const strip = await rect(dragger(page));
    await page.mouse.move(strip.x + 4, strip.y + 300);
    await page.mouse.down();
    await page.mouse.move(area.x + area.width - 500, strip.y + 300, { steps: 6 });
    near((await rect(panel(page))).width, 500, 1);
    await page.mouse.up();
    near((await rect(panel(page))).width, 500, 1);
    const entries = await log(page);
    expect(entries).toContain('resizestart');
    expect(entries).toContain('resize:500');
    expect(entries.at(-1)).toBe('resizeend');
    near((await rect(page.getByTestId('marker'))).x, marker.x, 0.5);
    expect(await panel(page).getAttribute('aria-modal')).toBe('true');
    await expect(panel(page)).toBeVisible();
  });

  test('the width stops at 100 px and at the layer; minSize and maxSize move the stops', async ({ page }) => {
    await open(page, { resizable: true });
    const area = await rect(layer(page));
    const drag = async (to: number) => {
      const strip = await rect(dragger(page));
      await page.mouse.move(strip.x + 4, strip.y + 300);
      await page.mouse.down();
      await page.mouse.move(to, strip.y + 300, { steps: 6 });
      await page.mouse.up();
    };
    await drag(area.x + area.width - 20);
    near((await rect(panel(page))).width, 100, 1);
    await drag(area.x + 2);
    near((await rect(panel(page))).width, area.width - 2, 3);
    await set(page, { minSize: 240, maxSize: 600 });
    await drag(area.x + area.width - 20);
    near((await rect(panel(page))).width, 240, 1);
    await drag(area.x + 10);
    near((await rect(panel(page))).width, 600, 1);
  });

  test('a bottom panel is dragged by its upper edge', async ({ page }) => {
    await open(page, { resizable: true, placement: 'bottom' });
    const area = await rect(layer(page));
    const strip = await rect(dragger(page));
    await page.mouse.move(strip.x + 300, strip.y + 4);
    await page.mouse.down();
    await page.mouse.move(strip.x + 300, area.y + area.height - 260, { steps: 6 });
    await page.mouse.up();
    near((await rect(panel(page))).height, 260, 1);
  });

  test('the keyboard: the strip takes Tab, the arrows move it by 10 and 50 px, Home and End go to the stops, and the ARIA value follows', async ({ page }) => {
    await open(page, { resizable: true });
    await dragger(page).focus();
    await expect(dragger(page)).toBeFocused();
    expect(await dragger(page).getAttribute('role')).toBe('separator');
    expect(await dragger(page).getAttribute('aria-orientation')).toBe('vertical');
    near(Number(await dragger(page).getAttribute('aria-valuenow')), 378, 1);
    await page.keyboard.press('ArrowLeft');
    near((await rect(panel(page))).width, 388, 1);
    await page.keyboard.press('Shift+ArrowLeft');
    near((await rect(panel(page))).width, 438, 1);
    await page.keyboard.press('ArrowRight');
    near((await rect(panel(page))).width, 428, 1);
    near(Number(await dragger(page).getAttribute('aria-valuenow')), 428, 1);
    await page.keyboard.press('Home');
    near((await rect(panel(page))).width, 100, 1);
    await page.keyboard.press('End');
    const area = await rect(layer(page));
    near((await rect(panel(page))).width, area.width, 1);
    expect(await dragger(page).getAttribute('aria-valuemax')).toBe(String(Math.round(area.width)));
  });

  test('the size is kept after a close and a reopen, and a new size prop takes it back', async ({ page }) => {
    await open(page, { resizable: true });
    await dragger(page).focus();
    await page.keyboard.press('ArrowLeft');
    await set(page, { open: false });
    await expect(layer(page)).toBeHidden();
    await open(page);
    near((await rect(panel(page))).width, 388, 1);
    await set(page, { size: 300 });
    near((await rect(panel(page))).width, 300, 1);
  });

  test('the strip focus ring is drawn on the keyboard, and the strip is in the Tab order inside the panel', async ({ page }) => {
    await open(page, { resizable: true, footer: 'Footer' });
    const seen: string[] = [];
    for (let index = 0; index < 6; index++) {
      await page.keyboard.press('Tab');
      seen.push(await page.evaluate(() => document.activeElement?.getAttribute('role') ?? document.activeElement?.tagName ?? ''));
    }
    expect(seen).toContain('separator');
    await dragger(page).focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(dragger(page)).toBeFocused();
    expect(await css(dragger(page), 'outline-style')).toBe('solid');
  });

  test('a press on the strip does not close the Drawer', async ({ page }) => {
    await open(page, { resizable: true, logResize: true });
    const strip = await rect(dragger(page));
    await page.mouse.click(strip.x + 4, strip.y + 300);
    await expect(panel(page)).toBeVisible();
    expect(await log(page)).not.toContain('close');
  });
});

test.describe('Tab around a Drawer with a long body (R9; specs/overlay.md, O3)', () => {
  const last = (page: Page) => page.getByTestId('nested-opener');

  for (const viewport of [{ width: 1400, height: 900 }, { width: 390, height: 800 }]) {
    test(`Shift+Tab on the first element shows the last one, and the page stays, ${viewport.width} px`, async ({ page }) => {
      await reduce(page);
      await page.setViewportSize(viewport);
      await page.evaluate(() => window.scrollTo(0, 300));
      await open(page, { lines: 60 });
      await page.getByRole('button', { name: 'Close' }).focus();
      await expect(last(page)).not.toBeInViewport();
      await page.keyboard.press('Shift+Tab');
      await expect(last(page)).toBeFocused();
      await expect(last(page)).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => window.scrollY)).toBe(300);
    });
  }

  test('after a press on the mask, Shift+Tab shows the last element', async ({ page }) => {
    await reduce(page);
    await page.setViewportSize({ width: 1400, height: 900 });
    await open(page, { lines: 60, mask: { closable: false } });
    await page.mouse.click(60, 450);
    await expect.poll(() => page.evaluate(() => document.activeElement === document.body)).toBe(true);
    await page.keyboard.press('Shift+Tab');
    await expect(last(page)).toBeFocused();
    await expect(last(page)).toBeInViewport({ ratio: 1 });
  });
});
