// The Tree in a real browser, in three engines (specs/tree.md): geometry, the keys, the pointer, dragging, motion, virtual
// scrolling and the themes. Its lab is `/#tree` (e2e/fixtures/TreeLab.svelte). What jsdom cannot show is here.
import { expect, test, type Locator, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#tree');
  await expect(node(page, 'main', 'fruit')).toBeVisible();
});

const tree = (page: Page, id: string) => page.getByTestId(id).locator('.ads-tree');
const node = (page: Page, id: string, name: string) => page.getByTestId(id).getByRole('treeitem', { name, exact: true });
const part = (item: Locator, name: 'switcher' | 'content' | 'checkbox' | 'title' | 'draggable-icon') => item.locator(`.ads-tree-${name}`);
const names = (page: Page, id: string) => tree(page, id).locator('.ads-tree-title').allInnerTexts();

const rect = (locator: Locator) =>
  locator.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return { x: box.x, y: box.y, width: box.width, height: box.height, right: box.right, bottom: box.bottom };
  });

test('rows of 24 px with 4 px under them, a level of 24 px, a switcher of 24 px and a checkbox of 16 px at the first line', async ({ page }) => {
  const [fruit, apple, lemon] = await Promise.all(['fruit', 'apple', 'lemon'].map((name) => rect(node(page, 'main', name))));
  expect(apple.y - fruit.y).toBe(28);
  expect(fruit.height).toBe(28);
  const switchers = await Promise.all(['fruit', 'apple', 'lemon'].map((name) => rect(part(node(page, 'main', name), 'switcher'))));
  expect(switchers[0]).toMatchObject({ width: 24, height: 24 });
  expect([switchers[1].x - switchers[0].x, switchers[2].x - switchers[0].x]).toEqual([24, 48]);
  const box = await rect(part(node(page, 'main', 'fruit'), 'checkbox'));
  expect(box).toMatchObject({ width: 16, height: 16 });
  expect(box.y - fruit.y).toBe(4);
  const title = await rect(part(node(page, 'main', 'apple'), 'content'));
  expect(title.height).toBe(24);
  expect(lemon.width).toBe((await rect(tree(page, 'main'))).width);
});

test('the title: a hover background, the selected one filled, and the focus ring of the keyboard only', async ({ page }) => {
  const apple = node(page, 'main', 'apple');
  await part(apple, 'content').hover();
  await expect(part(apple, 'content')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.04)');
  await part(apple, 'content').click();
  await expect(apple).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('selected')).toHaveText('apple');
  await expect(part(apple, 'content')).toHaveCSS('background-color', 'rgb(230, 244, 255)');
  await expect(part(apple, 'content')).toHaveCSS('outline-style', 'none');
  await expect(apple).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  const citrus = node(page, 'main', 'citrus');
  await expect(citrus).toBeFocused();
  await expect(part(citrus, 'content')).toHaveCSS('outline-style', 'solid');
});

test('the checkbox: a click checks and the parents follow; the box looks as the one of Checkbox', async ({ page }) => {
  const mark = (name: string) => part(node(page, 'main', name), 'checkbox').locator('.ads-checkbox-icon');
  await expect(mark('lemon')).toHaveCSS('background-color', 'rgb(22, 119, 255)');
  await expect(node(page, 'main', 'citrus')).toHaveAttribute('aria-checked', 'mixed');
  await part(node(page, 'main', 'citrus'), 'checkbox').click();
  await expect(node(page, 'main', 'citrus')).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByTestId('checked')).toHaveText('citrus,lemon,orange');
  await page.mouse.move(0, 0);
  await part(node(page, 'main', 'apple'), 'checkbox').hover();
  await expect(mark('apple')).toHaveCSS('border-top-color', 'rgb(22, 119, 255)');
  await expect(mark('banana')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.04)');
});

test('K1 to K7: arrows, Home and End, Enter and Space move and change, and the page does not scroll', async ({ page }) => {
  await page.getByTestId('before').focus();
  await page.keyboard.press('Tab');
  await expect(node(page, 'main', 'fruit')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => names(page, 'main')).toEqual(['fruit', 'grain', 'herb']);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(node(page, 'main', 'apple')).toBeFocused();
  const scrolled = await page.evaluate(() => window.scrollY);
  await page.keyboard.press('Space');
  await expect(node(page, 'main', 'apple')).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('Enter');
  await expect(node(page, 'main', 'apple')).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(node(page, 'main', 'herb')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(node(page, 'main', 'fruit')).toBeFocused();
  await page.keyboard.press('g');
  await expect(node(page, 'main', 'grain')).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(scrolled);
  // One Tab stop: the next Tab leaves the tree.
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest('[data-testid="main"]')))).toBe(false);
});

test('E4: a branch the user closes shrinks before it is gone; with reduced motion it goes at once', async ({ page }) => {
  await part(node(page, 'motion', 'fruit'), 'switcher').click();
  const apple = node(page, 'motion', 'apple');
  await expect(apple).toBeVisible();
  await expect.poll(async () => (await rect(apple)).height).toBe(28);
  const animating = () => tree(page, 'motion').evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => !('transitionProperty' in animation)).length);
  await expect.poll(animating).toBe(0);
  await page.evaluate(() => {
    const root = document.querySelector('[data-testid="motion"] .ads-tree')!;
    const seen: number[] = [];
    (window as unknown as { seen: number[] }).seen = seen;
    const read = () => {
      const rows = root.querySelectorAll('[role="treeitem"]');
      seen.push(rows.length > 3 ? rows[1].getBoundingClientRect().height : -1);
      if (seen.length < 60) requestAnimationFrame(read);
    };
    requestAnimationFrame(read);
  });
  await part(node(page, 'motion', 'fruit'), 'switcher').click();
  await expect.poll(() => names(page, 'motion')).toEqual(['fruit', 'grain', 'herb']);
  const heights = await page.evaluate(() => (window as unknown as { seen: number[] }).seen);
  expect(heights.some((height) => height > 1 && height < 27)).toBe(true);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await part(node(page, 'motion', 'fruit'), 'switcher').click();
  expect(await animating()).toBe(0);
  await part(node(page, 'motion', 'fruit'), 'switcher').click();
  await expect(node(page, 'motion', 'apple')).toHaveCount(0);
});

test('N2: lines, plus and minus marks and a short line for a leaf', async ({ page }) => {
  const apple = node(page, 'lines', 'apple');
  const column = apple.locator('.ads-tree-indent-unit');
  expect(await column.evaluate((element) => getComputedStyle(element, '::before').borderInlineStartWidth)).toBe('1px');
  const leaf = apple.locator('.ads-tree-leaf-line');
  expect(await leaf.evaluate((element) => getComputedStyle(element, '::after').borderTopWidth)).toBe('1px');
  expect((await rect(leaf)).width).toBe(24);
  await expect(node(page, 'lines', 'fruit').locator('.ads-tree-switcher svg')).toHaveAttribute('data-icon', 'minus-square');
});

test('N4, N6: a long title wraps, the marks stay at its first line; right to left the tree is mirrored', async ({ page }) => {
  const long = page.getByTestId('long').getByRole('treeitem').first();
  const box = await rect(long);
  expect(box.height).toBeGreaterThan(50);
  expect(box.right).toBeLessThanOrEqual((await rect(page.getByTestId('long'))).right + 0.5);
  for (const name of ['switcher', 'checkbox'] as const) {
    const mark = await rect(part(long, name));
    expect(mark.y + mark.height / 2 - box.y).toBeCloseTo(12, 0);
  }

  const rtl = node(page, 'rtl', 'apple');
  const fruit = node(page, 'rtl', 'fruit');
  const [outer, inner] = await Promise.all([rect(part(fruit, 'switcher')), rect(part(rtl, 'switcher'))]);
  expect(outer.x - inner.x).toBe(24);
  await fruit.focus();
  await page.keyboard.press('ArrowRight');
  await expect(node(page, 'rtl', 'apple')).toHaveCount(0);
  const turned = await part(fruit, 'switcher').locator('.ads-tree-switcher-turns').evaluate((element) => getComputedStyle(element).transform);
  await expect.poll(() => part(fruit, 'switcher').locator('.ads-tree-switcher-turns').evaluate((element) => new DOMMatrix(getComputedStyle(element).transform).b)).toBeCloseTo(1, 2);
  expect(turned).not.toBe('none');
  await page.keyboard.press('ArrowLeft');
  await expect(node(page, 'rtl', 'apple')).toBeVisible();
});

test('D2: a directory fills the whole row of a selected node; Ctrl and Shift select more', async ({ page }) => {
  await part(node(page, 'files', 'apple'), 'content').click();
  const row = node(page, 'files', 'apple');
  // The stands use the accessible colors (tokens-accessible.css).
  await expect.poll(() => row.evaluate((element) => getComputedStyle(element, '::before').backgroundColor)).toBe('rgb(22, 104, 220)');
  await row.hover();
  await expect.poll(() => row.evaluate((element) => getComputedStyle(element, '::before').backgroundColor)).toBe('rgb(22, 104, 220)');
  await expect(part(row, 'content')).toHaveCSS('color', 'rgb(255, 255, 255)');
  expect(await row.evaluate((element) => parseFloat(getComputedStyle(element, '::before').width))).toBe((await rect(tree(page, 'files'))).width);
  await part(node(page, 'files', 'herb'), 'content').click({ modifiers: ['Shift'] });
  // From apple down to herb, without the disabled banana.
  await expect(tree(page, 'files').locator('[aria-selected="true"]')).toHaveCount(6);
  await part(node(page, 'files', 'grain'), 'content').click();
  await expect(tree(page, 'files').locator('[aria-selected="true"]')).toHaveCount(1);
});

test('V1, V2: 2100 nodes in a scroll area of 240 px: few rows, scrollTo, and the focused node is kept', async ({ page }) => {
  const rows = tree(page, 'virtual').getByRole('treeitem');
  expect(await rows.count()).toBeLessThan(40);
  const area = tree(page, 'virtual').locator('.ads-vlist');
  expect((await rect(area)).height).toBe(240);
  await page.getByTestId('scroll').click();
  const target = node(page, 'virtual', 'item 50.3');
  await expect(target).toBeVisible();
  await expect.poll(async () => Math.round((await rect(target)).y - (await rect(area)).y)).toBe(0);
  await target.focus();
  for (let step = 0; step < 4; step++) await area.evaluate((element) => (element.scrollTop += 900));
  await expect(target).toBeFocused();
  await page.keyboard.press('ArrowDown');
  const next = node(page, 'virtual', 'item 50.4');
  await expect(next).toBeFocused();
  await expect(next).toBeInViewport();
  await page.keyboard.press('End');
  await expect(node(page, 'virtual', 'item 99.19')).toBeFocused();
  await expect(node(page, 'virtual', 'item 99.19')).toBeInViewport();
  await page.keyboard.press('Home');
  await expect(node(page, 'virtual', 'group 0')).toBeFocused();
  await expect(node(page, 'virtual', 'group 0')).toBeInViewport();
});

test('A7, V1: a virtual tree is one Tab stop, also where a scroll area would take the focus', async ({ page }) => {
  await page.getByTestId('scroll').focus();
  await page.keyboard.press('Shift+Tab');
  await expect(tree(page, 'virtual').locator('[role="treeitem"][tabindex="0"]')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest('[data-testid="virtual"]')))).toBe(false);
});

test('V1: opening a branch of a virtual tree leaves no blank part in the view, in any frame', async ({ page }) => {
  const area = tree(page, 'virtual').locator('.ads-vlist');
  await area.evaluate((element) => (element.scrollTop = 28 * 21 * 3));
  const header = node(page, 'virtual', 'group 3');
  await part(header, 'switcher').click();
  await expect(node(page, 'virtual', 'item 3.0')).toHaveCount(0);
  await area.evaluate((element) => {
    const seen: number[] = [];
    (window as unknown as { blank: number[] }).blank = seen;
    const read = () => {
      const view = element.getBoundingClientRect();
      let covered = 0;
      for (const row of element.querySelectorAll('[role="treeitem"]')) {
        const box = row.getBoundingClientRect();
        covered += Math.max(0, Math.min(box.bottom, view.bottom) - Math.max(box.top, view.top));
      }
      seen.push(Math.round(view.height - covered));
      if (seen.length < 30) requestAnimationFrame(read);
    };
    requestAnimationFrame(read);
  });
  await part(header, 'switcher').click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { blank: number[] }).blank.length)).toBe(30);
  expect(Math.max(...(await page.evaluate(() => (window as unknown as { blank: number[] }).blank)))).toBeLessThanOrEqual(1);
});

test('the box takes a press from 4 px around it', async ({ page }) => {
  const item = node(page, 'main', 'herb');
  const box = await rect(part(item, 'checkbox'));
  await page.mouse.click(box.x - 3, box.y + 8);
  await expect(item).toHaveAttribute('aria-checked', 'true');
  await expect(item).toHaveAttribute('aria-selected', 'false');
  await page.mouse.click(box.right + 3, box.bottom + 3);
  await expect(item).toHaveAttribute('aria-checked', 'false');
});

test('G2, G5: a node is dragged before, after and into another, with a mark on the way', async ({ page }) => {
  const dropped = page.getByTestId('dropped');
  const content = (name: string) => part(node(page, 'drag', name), 'content');
  await content('herb').dragTo(content('apple'), { targetPosition: { x: 20, y: 3 } });
  await expect(dropped).toHaveText('herb before apple');
  await expect.poll(() => names(page, 'drag')).toEqual(['fruit', 'herb', 'apple', 'banana', 'citrus', 'lemon', 'orange', 'grain']);
  await content('grain').dragTo(content('apple'), { targetPosition: { x: 20, y: 23 } });
  await expect(dropped).toHaveText('grain after apple');
  await content('herb').dragTo(content('grain'), { targetPosition: { x: 20, y: 12 } });
  await expect(dropped).toHaveText('herb into grain');
  await expect(node(page, 'drag', 'grain')).toHaveAttribute('aria-expanded', /true|false/);
  await expect(node(page, 'drag', 'banana')).not.toHaveAttribute('draggable', 'true');
});

test('G7: Alt and the arrows move a node and keep the focus on it; the page stays', async ({ page }) => {
  const url = page.url();
  await node(page, 'drag', 'citrus').focus();
  await page.keyboard.press('Alt+ArrowUp');
  await expect(page.getByTestId('dropped')).toHaveText('citrus before banana');
  await expect(node(page, 'drag', 'citrus')).toBeFocused();
  await page.keyboard.press('Alt+ArrowLeft');
  await expect(page.getByTestId('dropped')).toHaveText('citrus after fruit');
  await expect(node(page, 'drag', 'citrus')).toBeFocused();
  await expect(node(page, 'drag', 'citrus')).toHaveAttribute('aria-level', '1');
  expect(page.url()).toBe(url);
});

test('L2: a node that loads shows a spinner and then its children', async ({ page }) => {
  const box = node(page, 'lazy', 'open me');
  await part(box, 'switcher').click();
  await expect(box).toHaveAttribute('aria-busy', 'true');
  await expect(box.locator('.ads-tree-switcher [data-icon="loading"]')).toBeVisible();
  await page.evaluate(() => (window as unknown as { __treeLab: { finishLoad(): void } }).__treeLab.finishLoad());
  await expect(node(page, 'lazy', 'inside')).toBeVisible();
  await expect(box).not.toHaveAttribute('aria-busy', 'true');
});

test('M1: nodes written as markup are in the page with their levels', async ({ page }) => {
  await expect(node(page, 'markup', 'written child')).toHaveAttribute('aria-level', '2');
});

test('a tap opens, selects and checks', async ({ browser, browserName }) => {
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 700 }, ...(browserName === 'firefox' ? {} : { isMobile: true }) });
  const page = await context.newPage();
  await page.goto('/#tree');
  await part(node(page, 'motion', 'fruit'), 'switcher').tap();
  await expect(node(page, 'motion', 'apple')).toBeVisible();
  await part(node(page, 'main', 'herb'), 'content').tap();
  await expect(node(page, 'main', 'herb')).toHaveAttribute('aria-selected', 'true');
  await part(node(page, 'main', 'grain'), 'checkbox').tap();
  await expect(node(page, 'main', 'grain')).toHaveAttribute('aria-checked', 'true');
  await context.close();
});

test('N5: below 400 px a level is 16 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const [fruit, apple] = await Promise.all(['fruit', 'apple'].map((name) => rect(part(node(page, 'main', name), 'switcher'))));
  await expect.poll(async () => (await rect(part(node(page, 'main', 'apple'), 'switcher'))).x - (await rect(part(node(page, 'main', 'fruit'), 'switcher'))).x).toBe(16);
  expect(apple.x).toBeGreaterThan(fruit.x);
});

test('the dark theme: the selected and the hovered title', async ({ page }) => {
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  const apple = part(node(page, 'main', 'apple'), 'content');
  await apple.hover();
  await expect(apple).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.08)');
  await apple.click();
  await expect(apple).toHaveCSS('background-color', 'rgb(21, 50, 91)');
});

test('a long text in the place of an icon is cut and the title keeps room', async ({ page }) => {
  const places = await page.getByTestId('long-icon').evaluate((box) =>
    [...box.querySelectorAll('.ads-tree-node')].map((row) => ({
      inside: row.querySelector('.ads-tree-content')!.getBoundingClientRect().right <= box.getBoundingClientRect().right + 0.5,
      title: row.querySelector('.ads-tree-title')!.getBoundingClientRect().height < 40,
      start: (() => {
        const icon = row.querySelector('.ads-tree-icon')!;
        const range = document.createRange();
        range.selectNodeContents(icon);
        return range.getBoundingClientRect().left >= icon.getBoundingClientRect().left - 1;
      })()
    }))
  );
  const whole = { inside: true, title: true, start: true };
  expect(places).toEqual([whole, whole]);
});
