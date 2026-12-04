import { expect, test, type Locator, type Page } from '@playwright/test';

// Empty in a real browser (specs/empty.md): the geometry measured on the Ant Design demos (the picture box, the gaps, the
// margins), narrow containers, right-to-left, the colors of the drawings in both themes and the empty list of a Select.
// The `EmptyLab` page (e2e/fixtures/EmptyLab.svelte) draws what a test asks.

type Props = Record<string, unknown>;
type Options = { footer?: 'button' | 'nothing'; custom?: boolean; width?: number; dir?: 'ltr' | 'rtl' };

const set = (page: Page, props: Props = {}, options: Options = {}) =>
  page.evaluate(
    (args) => (window as unknown as { __emptyLab: { set(next: unknown): void } }).__emptyLab.set(args),
    { props, ...options }
  );

type Rect = { x: number; y: number; w: number; h: number };
/** Boxes that are compared with each other are read in one page task. */
async function rects<T extends string>(page: Page, selectors: Record<T, string>): Promise<Record<T, Rect>> {
  return page.evaluate((map) => {
    const out: Record<string, { x: number; y: number; w: number; h: number }> = {};
    for (const [name, selector] of Object.entries(map)) {
      const r = document.querySelector(selector)!.getBoundingClientRect();
      out[name] = { x: r.left, y: r.top, w: r.width, h: r.height };
    }
    return out;
  }, selectors as Record<string, string>) as Promise<Record<T, Rect>>;
}
const centerX = (r: Rect) => r.x + r.w / 2;
const centerY = (r: Rect) => r.y + r.h / 2;
const near = (a: number, b: number, tolerance = 1) => Math.abs(a - b) <= tolerance;

const computed = (locator: Locator, property: string): Promise<string> =>
  locator.evaluate((element, prop) => getComputedStyle(element).getPropertyValue(prop), property);

/** The color a token resolves to, written the way the browser writes a computed color. */
const tokenColor = (page: Page, token: string): Promise<string> =>
  page.evaluate((name) => {
    const probe = document.createElement('div');
    document.body.append(probe);
    probe.style.color = `var(${name})`;
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  }, token);

const EMPTY = '[data-testid="empty"]';
const empty = (page: Page) => page.getByTestId('empty');
const part = (page: Page, name: string) => empty(page).locator(`.ads-empty-${name}`);

/** A wide picture of our own, so that its box does not depend on a file or the network. */
const WIDE_PICTURE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="100"><rect width="400" height="100" fill="#888"/></svg>')}`;

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#empty');
  await page.waitForFunction(() => Boolean((window as unknown as { __emptyLab?: unknown }).__emptyLab));
});

test.describe('Empty: geometry (the Ant Design demos, 2026-12-03)', () => {
  test('the default look: 14/22 centered text, 8px at the sides, a 100px picture box, 8px under it, 16px above the actions', async ({ page }) => {
    await set(page, {}, { footer: 'button' });
    await expect(empty(page)).toHaveCSS('text-align', 'center');
    await expect(empty(page)).toHaveCSS('font-size', '14px');
    expect(parseFloat(await computed(empty(page), 'line-height'))).toBeCloseTo(22, 0);
    await expect(empty(page)).toHaveCSS('margin-left', '8px');
    await expect(empty(page)).toHaveCSS('margin-right', '8px');
    await expect(empty(page)).toHaveCSS('margin-top', '0px');
    const r = await rects(page, {
      root: EMPTY,
      image: `${EMPTY} .ads-empty-image`,
      drawing: `${EMPTY} svg`,
      text: `${EMPTY} .ads-empty-description`,
      footer: `${EMPTY} .ads-empty-footer`
    });
    expect(r.image.h).toBe(100);
    expect(r.drawing.h).toBe(100);
    expect(r.drawing.w).toBe(184);
    expect(near(centerX(r.drawing), centerX(r.root))).toBe(true);
    expect(near(r.text.y - (r.image.y + r.image.h), 8)).toBe(true);
    expect(near(r.text.h, 22)).toBe(true);
    expect(near(r.footer.y - (r.text.y + r.text.h), 16)).toBe(true);
  });

  test('the simple picture: a 40px box and 32px above and below the whole', async ({ page }) => {
    await set(page, { image: 'simple' });
    await expect(empty(page)).toHaveCSS('margin-top', '32px');
    await expect(empty(page)).toHaveCSS('margin-bottom', '32px');
    const r = await rects(page, { image: `${EMPTY} .ads-empty-image`, drawing: `${EMPTY} svg` });
    expect(r.image.h).toBe(40);
    expect(r.drawing.h).toBe(40);
    expect(r.drawing.w).toBe(64);
  });

  test('a snippet picture stands in the middle of the 100px box (P3)', async ({ page }) => {
    await set(page, {}, { custom: true });
    const r = await rects(page, { image: `${EMPTY} .ads-empty-image`, star: '[data-testid="custom"]' });
    expect(r.image.h).toBe(100);
    expect(near(centerX(r.star), centerX(r.image))).toBe(true);
    expect(near(centerY(r.star), centerY(r.image))).toBe(true);
  });

  test('a URL picture takes the height of the box and keeps its proportions', async ({ page }) => {
    await set(page, { image: WIDE_PICTURE });
    const image = part(page, 'image').locator('img');
    await expect(image).toHaveCSS('height', '100px');
    await expect(image).toHaveCSS('object-fit', 'contain');
    const r = await rects(page, { img: `${EMPTY} img`, root: EMPTY });
    expect(r.img.w).toBeLessThanOrEqual(r.root.w);
    expect(near(centerX(r.img), centerX(r.root))).toBe(true);
  });

  test('changing the picture or the text moves nothing around the Empty', async ({ page }) => {
    const after = () => rects(page, { after: '[data-testid="after"]' }).then((r) => r.after.y);
    await set(page);
    const start = await after();
    await set(page, { image: WIDE_PICTURE });
    await expect(part(page, 'image').locator('img')).toBeVisible();
    expect(await after()).toBe(start);
    await set(page, {}, { custom: true });
    expect(await after()).toBe(start);
    await set(page, { description: 'Nothing yet' });
    expect(await after()).toBe(start);
  });

  test('a footer that draws nothing takes no room (R6)', async ({ page }) => {
    await set(page);
    const without = (await rects(page, { root: EMPTY })).root.h;
    await set(page, {}, { footer: 'nothing' });
    await expect(part(page, 'footer')).toHaveCSS('display', 'none');
    expect((await rects(page, { root: EMPTY })).root.h).toBe(without);
  });
});

test.describe('Empty: narrow containers and direction', () => {
  for (const [name, props] of [['the default picture', {}], ['a wide URL picture', { image: WIDE_PICTURE }]] as const) {
    test(`${name} shrinks with a 120px container and a long word wraps (R9)`, async ({ page }) => {
      await set(page, { ...props, description: 'Supercalifragilisticexpialidocious-and-more' }, { width: 120 });
      const r = await rects(page, {
        host: '[data-testid="host"]',
        picture: `${EMPTY} .ads-empty-image > *`,
        text: `${EMPTY} .ads-empty-description`
      });
      expect(r.picture.w).toBeLessThanOrEqual(r.host.w - 16 + 0.5);
      expect(r.picture.x).toBeGreaterThanOrEqual(r.host.x);
      expect(r.text.h).toBeGreaterThan(30);
      const overflow = await empty(page).evaluate((element) => element.scrollWidth - element.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('right to left: everything stays in the middle (R10)', async ({ page }) => {
    await set(page, {}, { dir: 'rtl', footer: 'button' });
    const r = await rects(page, { root: EMPTY, drawing: `${EMPTY} svg`, button: `${EMPTY} button` });
    expect(near(centerX(r.drawing), centerX(r.root))).toBe(true);
    expect(near(centerX(r.button), centerX(r.root))).toBe(true);
  });
});

test.describe('Empty: colors', () => {
  const SHAPES = {
    default: [
      ['.shadow', '--ads-empty-image-shadow'],
      ['.strong', '--ads-empty-image-strong'],
      ['.fill', '--ads-empty-image-fill'],
      ['.line', '--ads-empty-image-line'],
      ['.mark circle', '--ads-empty-image-bg']
    ],
    simple: [
      ['.shadow', '--ads-empty-image-fill'],
      ['.front', '--ads-empty-image-fill-light']
    ]
  } as const;

  for (const theme of ['light', 'dark'] as const) {
    test(`${theme} theme: the drawings and the text are painted from the tokens`, async ({ page }) => {
      await page.evaluate((name) => (document.documentElement.dataset.theme = name), theme);
      for (const image of ['default', 'simple'] as const) {
        await set(page, { image });
        for (const [selector, token] of SHAPES[image]) {
          await expect(empty(page).locator(selector).first(), `${image} ${selector}`).toHaveCSS('fill', await tokenColor(page, token));
        }
        await expect(part(page, 'description')).toHaveCSS('color', await tokenColor(page, '--ads-empty-description-color'));
      }
      await expect(empty(page).locator('.lines')).toHaveCSS('stroke', await tokenColor(page, '--ads-empty-image-line'));
    });
  }

  test('the dark theme really changes what is painted (React 58148)', async ({ page }) => {
    await set(page);
    const light = await computed(empty(page).locator('.line').first(), 'fill');
    await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
    await expect(empty(page).locator('.line').first()).not.toHaveCSS('fill', light);
  });
});

test.describe('Empty: the empty list of a Select (specs/empty.md S1, S2)', () => {
  test('the small look: a 35px picture, 8px above and below, and the text color of the Select', async ({ page }) => {
    await page.getByTestId('select').click();
    const panel = page.locator('.ads-popup:not([hidden])').last();
    const inner = panel.locator('.ads-empty');
    await expect(inner).toBeVisible();
    await expect(inner).toHaveCSS('margin-top', '8px');
    await expect(inner).toHaveCSS('margin-bottom', '8px');
    await expect(inner.locator('.ads-empty-image')).toHaveCSS('height', '35px');
    await expect(inner.locator('svg')).toHaveCSS('height', '35px');
    await expect(inner.locator('.ads-empty-description')).toHaveText('No data');
    await expect(inner.locator('.ads-empty-description')).toHaveCSS('color', await tokenColor(page, '--ads-select-empty-color'));
    // The picture does not stick out of a panel that is as wide as the field.
    const fits = await inner.evaluate((element) => element.scrollWidth <= element.clientWidth);
    expect(fits).toBe(true);
  });
});
