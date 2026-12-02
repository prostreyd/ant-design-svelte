// A finger on a Drawer, which only Chromium can drive as a real touch (specs/drawer.md, Quality matrix and R3, R10, R16): a tap on the mask
// closes it, a tap inside and a swipe that ends on the mask do not, the close button is a target a finger can hit, the page behind does
// not scroll under a swipe on the layer, and the resize strip follows a finger and does not scroll the page.
import { expect, test, type Page } from '@playwright/test';

test.use({ hasTouch: true, viewport: { width: 700, height: 700 } });

type Lab = { set(patch: Record<string, unknown>): void; log(): string[] };
const lab = (page: Page) => ({
  set: (patch: Record<string, unknown>) => page.evaluate((p) => (window as unknown as { __drawerLab: Lab }).__drawerLab.set(p), patch),
  log: () => page.evaluate(() => (window as unknown as { __drawerLab: Lab }).__drawerLab.log())
});

test.beforeEach(async ({ page }) => {
  await page.goto('/#drawer');
  await page.waitForFunction(() => Boolean((window as unknown as { __drawerLab?: unknown }).__drawerLab));
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

const panel = (page: Page) => page.getByRole('dialog', { name: 'Basic Drawer' });
const layer = (page: Page) => page.locator('.ads-drawer-root').first();
const tap = async (page: Page, x: number, y: number) => page.touchscreen.tap(x, y);

async function swipe(page: Page, from: { x: number; y: number }, to: { x: number; y: number }): Promise<void> {
  const client = await page.context().newCDPSession(page);
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] });
  for (let step = 1; step <= 6; step++) {
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + ((to.x - from.x) * step) / 6, y: from.y + ((to.y - from.y) * step) / 6 }] });
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

test('a tap on the mask closes it, and a tap inside the panel does not', async ({ page }) => {
  await lab(page).set({ open: true });
  await expect(panel(page)).toBeVisible();
  const body = (await page.getByTestId('body').boundingBox())!;
  await tap(page, body.x + 10, body.y + 10);
  await expect(panel(page)).toBeVisible();
  await tap(page, 20, 20);
  await expect(layer(page)).toBeHidden();
  expect(await lab(page).log()).toContain('close');
});

test('a tap on the close button closes it, and the button is a target of at least 24 px', async ({ page }) => {
  await lab(page).set({ open: true });
  const close = page.getByRole('button', { name: 'Close' });
  const box = (await close.boundingBox())!;
  expect(box.width).toBeGreaterThanOrEqual(24);
  expect(box.height).toBeGreaterThanOrEqual(24);
  await tap(page, box.x + box.width / 2, box.y + box.height / 2);
  await expect(layer(page)).toBeHidden();
});

test('a swipe on the layer does not scroll the page behind it, and a swipe that ends on the mask does not close it', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, 400));
  await lab(page).set({ open: true, lines: 3 });
  await expect(panel(page)).toBeVisible();
  await swipe(page, { x: 60, y: 500 }, { x: 60, y: 200 });
  expect(await page.evaluate(() => window.scrollY)).toBe(400);
  const body = (await page.getByTestId('body').boundingBox())!;
  await swipe(page, { x: body.x + 10, y: body.y + 10 }, { x: 30, y: 30 });
  await expect(panel(page)).toBeVisible();
  expect(await lab(page).log()).not.toContain('close');
});

test('a finger drags the resize strip: the panel follows it, and the page does not scroll', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, 300));
  await lab(page).set({ open: true, resizable: true });
  await expect(panel(page)).toBeVisible();
  const strip = (await page.locator('.ads-drawer-dragger').boundingBox())!;
  const area = (await layer(page).boundingBox())!;
  await swipe(page, { x: strip.x + strip.width / 2, y: strip.y + 300 }, { x: area.x + area.width - 480, y: strip.y + 310 });
  await expect.poll(async () => (await panel(page).boundingBox())!.width).toBeCloseTo(480, -1);
  expect(await page.evaluate(() => window.scrollY)).toBe(300);
  await expect(panel(page)).toBeVisible();
});
