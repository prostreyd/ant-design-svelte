// The virtual list in a real layout (specs/vlist.md), in three engines. Its lab is `/#vlist`.
import { expect, test, type Locator, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#vlist');
  await expect(page.getByTestId('main').locator('.row').first()).toBeVisible();
});

const area = (page: Page, id = 'main') => page.getByTestId(id).locator('.ads-vlist');
const rows = (page: Page, id = 'main') => page.getByTestId(id).locator('.row');
const row = (page: Page, name: string) => page.getByTestId('main').locator(`.row[data-id="${name}"]`);

/** The distance between the top of a row and the top of its scroll area. */
const fromTop = (page: Page, name: string) =>
  row(page, name).evaluate((element) => element.getBoundingClientRect().top - element.closest('.ads-vlist')!.getBoundingClientRect().top);

/** The name of the first row that shows in the area, and where it stands in it. */
const firstInView = (page: Page) =>
  area(page).evaluate((scroller) => {
    const top = scroller.getBoundingClientRect().top;
    const element = Array.from(scroller.querySelectorAll('.row')).find((candidate) => candidate.getBoundingClientRect().bottom > top + 1)!;
    return { name: element.getAttribute('data-id')!, at: Math.round(element.getBoundingClientRect().top - top) };
  });

const settled = async (page: Page) => {
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
};

async function scrollBy(scroller: Locator, distance: number) {
  await scroller.evaluate((element, by) => element.scrollBy(0, by), distance);
}

test('VL1: with 10 000 rows fewer than 50 are in the page', async ({ page }) => {
  expect(await rows(page).count()).toBeLessThan(50);
  await area(page).evaluate((element) => (element.scrollTop = element.scrollHeight / 2));
  await settled(page);
  expect(await rows(page).count()).toBeLessThan(50);
  await expect(row(page, 'row 0')).toHaveCount(0);
});

test('VL2: a native scroll area that the wheel scrolls; a short list is as high as its rows', async ({ page }) => {
  const main = area(page);
  await expect(main).toHaveCSS('overflow-y', 'auto');
  expect(await main.evaluate((element) => element.clientHeight)).toBe(240);
  await main.hover();
  await page.mouse.wheel(0, 600);
  // How far one turn of the wheel goes is up to the engine.
  await expect.poll(() => main.evaluate((element) => element.scrollTop)).toBeGreaterThan(150);
  const short = await area(page, 'short').evaluate((element) => ({ height: element.clientHeight, scroll: element.scrollHeight }));
  expect(short).toEqual({ height: 72, scroll: 72 });
});

test('VL3, VL7: rows of different heights stand one under another with no gap and no overlap, in order', async ({ page }) => {
  for (let step = 0; step < 6; step++) {
    await scrollBy(area(page), 170);
    await settled(page);
  }
  const boxes = await rows(page).evaluateAll((elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect();
      return { number: Number(element.getAttribute('data-id')!.split(' ')[1]), top: box.top, bottom: box.bottom, height: box.height };
    })
  );
  expect(new Set(boxes.map((box) => box.height))).toEqual(new Set([24, 72]));
  for (let index = 1; index < boxes.length; index++) {
    expect(boxes[index].number).toBe(boxes[index - 1].number + 1);
    expect(Math.abs(boxes[index].top - boxes[index - 1].bottom)).toBeLessThan(1);
  }
});

test('VL4: a row above the view that grows does not move what is in view', async ({ page }) => {
  await page.getByTestId('to-top').click();
  await expect.poll(() => fromTop(page, 'row 5000')).toBeLessThan(1);
  await settled(page);
  const before = await firstInView(page);
  await page.getByTestId('grown').fill('row 4997');
  await page.getByTestId('grow').click();
  await expect.poll(() => row(page, 'row 4997').evaluate((element) => element.clientHeight)).toBe(96);
  await settled(page);
  expect(await firstInView(page)).toEqual(before);
});

test('VL5: rows added above leave the rows in view where they are', async ({ page }) => {
  await scrollBy(area(page), 1000);
  await settled(page);
  const before = await firstInView(page);
  await page.getByTestId('prepend').click();
  await settled(page);
  await expect.poll(() => firstInView(page)).toEqual(before);
});

test('VL6, VL12: a focused row keeps the focus when it is scrolled away and back, and nothing jumps', async ({ page }) => {
  await row(page, 'row 2').focus();
  await expect(row(page, 'row 2')).toBeFocused();
  expect(await area(page).evaluate((element) => element.scrollTop)).toBe(0);
  for (let step = 0; step < 5; step++) {
    await scrollBy(area(page), 800);
    await settled(page);
  }
  await expect(row(page, 'row 2')).toBeFocused();
  await expect(row(page, 'row 2')).not.toBeInViewport();
  const away = await area(page).evaluate((element) => element.scrollTop);
  expect(away).toBeGreaterThan(3000);
  // To the top and not by the way down in reverse: heights found going down made that way longer.
  await area(page).evaluate((element) => (element.scrollTop = 0));
  await expect(row(page, 'row 2')).toBeInViewport();
  await expect(row(page, 'row 2')).toBeFocused();
});

test('VL6: a focused row far down keeps the focus when the view goes back above it', async ({ page }) => {
  await page.getByTestId('to-top').click();
  await expect.poll(() => fromTop(page, 'row 5000')).toBeLessThan(1);
  await row(page, 'row 5003').focus();
  for (let step = 0; step < 5; step++) {
    await scrollBy(area(page), -900);
    await settled(page);
  }
  await expect(row(page, 'row 5003')).toBeFocused();
});

test('VL8: scrollTo puts a row at the top, at the bottom or just in view, whatever the rows above are', async ({ page }) => {
  await page.getByTestId('to-top').click();
  await expect.poll(() => fromTop(page, 'row 5000').then(Math.round)).toBe(0);

  await page.getByTestId('to-bottom').click();
  const fromBottom = () =>
    row(page, 'row 7000').evaluate((element) => Math.round(element.closest('.ads-vlist')!.getBoundingClientRect().bottom - element.getBoundingClientRect().bottom));
  await expect.poll(fromBottom).toBe(0);

  await page.getByTestId('to-near').click();
  await expect.poll(() => fromTop(page, 'row 3000').then(Math.round)).toBe(0);
  const before = await area(page).evaluate((element) => element.scrollTop);
  await page.getByTestId('to-near').click();
  await settled(page);
  expect(await area(page).evaluate((element) => element.scrollTop)).toBe(before);

  await page.getByTestId('to-last').click();
  await expect(row(page, 'row 9999')).toBeInViewport();
  await expect.poll(() => area(page).evaluate((element) => Math.round(element.scrollHeight - element.clientHeight - element.scrollTop))).toBe(0);
});

test('VL9: a row wider than the view scrolls sideways, and the width stays when it has gone', async ({ page }) => {
  const wide = area(page, 'wide');
  await expect.poll(() => wide.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeGreaterThan(100);
  const width = await wide.evaluate((element) => element.scrollWidth);
  await scrollBy(wide, 2000);
  await settled(page);
  await expect(wide.getByText('wide 2 ')).toHaveCount(0);
  expect(await wide.evaluate((element) => element.scrollWidth)).toBe(width);
});

test('VL10: switched off, every row is in the same area', async ({ page }) => {
  expect(await rows(page, 'switchable').count()).toBeLessThan(50);
  const height = await area(page, 'switchable').evaluate((element) => element.scrollHeight);
  await page.getByTestId('toggle').click();
  await expect(rows(page, 'switchable')).toHaveCount(200);
  expect(await area(page, 'switchable').evaluate((element) => element.clientHeight)).toBe(120);
  expect(await area(page, 'switchable').evaluate((element) => element.scrollHeight)).toBe(height);
});

test('no error is reported while the list is scrolled and measured', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  await page.evaluate(() => addEventListener('error', (event) => console.error(event.message)));
  for (let step = 0; step < 10; step++) {
    await scrollBy(area(page), 333);
    await settled(page);
  }
  await page.setViewportSize({ width: 360, height: 700 });
  await settled(page);
  expect(errors).toEqual([]);
});
