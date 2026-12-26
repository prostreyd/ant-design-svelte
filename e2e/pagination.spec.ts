// The Pagination in a real browser (specs/pagination.md): the geometry measured on the Ant Design demo, the looks of the states, keyboard
// and focus, the layout while the page changes, narrow windows, the number fields, the size changer, links, a form, right-to-left and forced
// colors. It runs against the lab at `/#pagination` (e2e/fixtures/PaginationLab.svelte).
import { expect, test, type Locator, type Page } from '@playwright/test';

type Lab = { set(patch: Record<string, unknown>): void; log(): string[]; clear(): void; submits(): number };

declare global {
  interface Window {
    __paginationLab: Lab;
  }
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/#pagination');
  await page.waitForFunction(() => Boolean(window.__paginationLab));
});

const set = (page: Page, patch: Record<string, unknown>) => page.evaluate((p) => window.__paginationLab.set(p), patch);
const log = (page: Page) => page.evaluate(() => window.__paginationLab.log());
const reduce = (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' });

const nav = (page: Page) => page.getByRole('navigation', { name: 'Pagination' });
const button = (page: Page, name: string) => nav(page).getByRole('button', { name, exact: true });
const pageButton = (page: Page, number: number) => button(page, `Page ${number}`);
const jumperField = (page: Page) => nav(page).getByRole('textbox', { name: 'Go to' });
const simpleField = (page: Page) => nav(page).getByRole('textbox', { name: 'Page' });
const sizer = (page: Page) => nav(page).getByRole('combobox', { name: 'Page Size' });

type Rect = { x: number; y: number; width: number; height: number };
const rect = (locator: Locator): Promise<Rect> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
const near = (actual: number, expected: number, tolerance = 0.6) =>
  expect(Math.abs(actual - expected), `${actual} vs ${expected}`).toBeLessThanOrEqual(tolerance);

/** The slots as they are on the screen: what is hidden is left out. */
const shown = (page: Page) =>
  nav(page).evaluate((root) =>
    [...root.querySelectorAll('ul > li')]
      .filter((li) => getComputedStyle(li).display !== 'none')
      .map((li) => {
        if (li.classList.contains('ads-pagination-prev')) return '<';
        if (li.classList.contains('ads-pagination-next')) return '>';
        if (li.classList.contains('ads-pagination-jump-prev')) return '<<';
        if (li.classList.contains('ads-pagination-jump-next')) return '>>';
        if (li.classList.contains('ads-pagination-options')) return 'options';
        return li.textContent?.trim() ?? '';
      })
      .join(' ')
  );

test.describe('geometry and looks: the values measured on the Ant Design demo', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
    await set(page, { current: 10, showQuickJumper: true });
  });

  for (const [size, item, gap, field] of [
    ['medium', 32, 8, 50],
    ['small', 24, 4, 44],
    ['large', 40, 12, 50]
  ] as const) {
    test(`${size}: items of ${item} px, ${gap} px apart; the field is ${field} px wide and as high as the items`, async ({ page }) => {
      await set(page, { size });
      const previous = await rect(button(page, 'Previous Page'));
      const first = await rect(pageButton(page, 1));
      near(previous.width, item);
      near(previous.height, item);
      near(first.width, item);
      near(first.height, item);
      near(first.x - (previous.x + previous.width), gap);
      const input = await rect(jumperField(page));
      near(input.width, field);
      near(input.height, item);
      // R6: the size changer is as wide as its text, not as wide as the row, and as high as the items.
      const select = await rect(nav(page).locator('.ads-pagination-size-changer .ads-select'));
      expect(select.width).toBeGreaterThan(70);
      expect(select.width).toBeLessThan(160);
      near(select.height, item, 1);
    });
  }

  test('the current page has a primary border and bold primary text; the others are bare', async ({ page }) => {
    const current = pageButton(page, 10);
    await expect(current).toHaveCSS('border-top-color', 'rgb(22, 119, 255)');
    await expect(current).toHaveCSS('font-weight', '600');
    // The fixtures use the accessible colors.
    await expect(current).toHaveCSS('color', 'rgb(22, 104, 220)');
    await expect(pageButton(page, 9)).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)');
    await expect(pageButton(page, 9)).toHaveCSS('font-weight', '400');
    await expect(pageButton(page, 9)).toHaveCSS('border-top-left-radius', '6px');
  });

  test('a page under the pointer takes the hover border; previous takes a hover background', async ({ page }) => {
    await pageButton(page, 9).hover();
    await expect(pageButton(page, 9)).toHaveCSS('border-top-color', 'rgb(64, 150, 255)');
    await button(page, 'Previous Page').hover();
    await expect(button(page, 'Previous Page')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.06)');
  });

  test('R12: a jump control shows an ellipsis, and the double arrow under the pointer', async ({ page }) => {
    const jump = button(page, 'Next 5 Pages');
    await page.mouse.move(0, 0);
    await expect(jump.locator('.ads-pagination-ellipsis')).toHaveCSS('opacity', '1');
    await expect(jump.locator('.ads-pagination-fold-arrow')).toHaveCSS('opacity', '0');
    await jump.hover();
    await expect(jump.locator('.ads-pagination-fold-arrow')).toHaveCSS('opacity', '1');
    await expect(jump.locator('.ads-pagination-ellipsis')).toHaveCSS('opacity', '0');
  });

  test('R12: keyboard focus shows the double arrow and a ring', async ({ page, browserName }) => {
    await page.getByTestId('before').focus();
    // previous, 1, the jump
    for (let i = 0; i < 3; i++) await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    const jump = button(page, 'Previous 5 Pages');
    await expect(jump).toBeFocused();
    await expect(jump.locator('.ads-pagination-fold-arrow')).toHaveCSS('opacity', '1');
    await expect(jump).toHaveCSS('outline-style', 'solid');
    await expect(jump).toHaveCSS('outline-width', '2px');
  });

  test('R12: repeated presses on a jump control select no text', async ({ page }) => {
    await button(page, 'Next 5 Pages').dblclick();
    await button(page, 'Next 5 Pages').dblclick();
    expect(await page.evaluate(() => String(window.getSelection()))).toBe('');
  });

  test('align puts the row at the start, the middle or the end', async ({ page }) => {
    await set(page, { total: 50, showQuickJumper: false });
    const box = await rect(page.getByTestId('box'));
    const edges = async () => {
      const first = await rect(button(page, 'Previous Page'));
      const last = await rect(button(page, 'Next Page'));
      return { left: first.x - box.x, right: box.x + box.width - (last.x + last.width) };
    };
    near((await edges()).left, 0, 1);
    await set(page, { align: 'center' });
    const middle = await edges();
    near(middle.left, middle.right, 2);
    await set(page, { align: 'end' });
    near((await edges()).right, 0, 1);
  });

  test('disabled: every control is dimmed, the current page is filled', async ({ page }) => {
    await set(page, { disabled: true });
    await expect(pageButton(page, 9)).toHaveCSS('color', 'rgba(0, 0, 0, 0.25)');
    await expect(pageButton(page, 9)).toHaveCSS('cursor', 'not-allowed');
    await expect(pageButton(page, 10)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.15)');
  });

  test('disabled, dark theme: the fields and the button have the border of a disabled field, as the size changer', async ({ page }) => {
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await set(page, { disabled: true, showQuickJumper: { goButton: true } });
    const dimmed = 'rgb(66, 66, 66)'; // --ads-input-disabled-border
    await expect(nav(page).locator('.ads-select')).toHaveCSS('border-top-color', dimmed);
    await expect(jumperField(page)).toHaveCSS('border-top-color', dimmed);
    await expect(button(page, 'OK')).toHaveCSS('border-top-color', dimmed);
    await set(page, { simple: true });
    await expect(simpleField(page)).toHaveCSS('border-top-color', dimmed);
  });
});

test.describe('R10: what is disabled does not answer the pointer', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  const look = (locator: Locator) =>
    locator.evaluate((element) => {
      const own = getComputedStyle(element);
      return [own.color, own.backgroundColor, own.borderTopColor].join(' | ');
    });
  /** The colors at rest and under the pointer. */
  const hovered = async (page: Page, locator: Locator) => {
    await page.mouse.move(0, 0);
    const rest = await look(locator);
    await locator.hover({ force: true });
    return { rest, hover: await look(locator) };
  };

  test('a disabled Pagination: pages, the current page, previous, next and a jump look the same under the pointer', async ({ page }) => {
    await set(page, { current: 3, disabled: true });
    for (const name of ['Page 5', 'Page 3', 'Previous Page', 'Next Page', 'Next 5 Pages']) {
      const { rest, hover } = await hovered(page, button(page, name));
      expect(hover, name).toBe(rest);
    }
  });

  test('"previous" on the first page and "next" on the last have no hover background', async ({ page }) => {
    for (const [current, name] of [[1, 'Previous Page'], [50, 'Next Page']] as const) {
      await set(page, { current });
      const { rest, hover } = await hovered(page, button(page, name));
      expect(hover, name).toBe(rest);
    }
  });

  test('neither has a disabled link of itemRender', async ({ page }) => {
    await set(page, { links: true, current: 1 });
    const { rest, hover } = await hovered(page, nav(page).getByRole('link', { name: 'Previous Page' }));
    expect(hover).toBe(rest);
  });
});

test.describe('R13: a change of the page moves nothing', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  test('"next" stays where it is on every page of 50', async ({ page }) => {
    await set(page, { showSizeChanger: false });
    const places = new Set<number>();
    for (const current of [1, 2, 4, 5, 6, 10, 25, 45, 46, 47, 49, 50]) {
      await set(page, { current });
      await expect(pageButton(page, current)).toHaveAttribute('aria-current', 'page');
      places.add(Math.round((await rect(button(page, 'Next Page'))).x));
    }
    expect([...places]).toHaveLength(1);
  });

  test('a number of three digits takes the same room whether it is the current page or not', async ({ page }) => {
    await set(page, { total: 5000, current: 200, showSizeChanger: false });
    const asCurrent = (await rect(pageButton(page, 200))).width;
    await set(page, { current: 201 });
    await expect(pageButton(page, 201)).toHaveAttribute('aria-current', 'page');
    near((await rect(pageButton(page, 200))).width, asCurrent, 0.1);
  });
});

test.describe('R13: the row holds in a hostile place', () => {
  test('inside a container that breaks words anywhere, no control wraps its content', async ({ page }) => {
    await set(page, { current: 10, showSizeChanger: false });
    await page.getByTestId('box').evaluate((box) => {
      box.style.overflowWrap = 'anywhere';
      box.style.wordBreak = 'break-all';
      box.style.width = '120px';
    });
    for (const name of ['Page 10', 'Page 50', 'Next 5 Pages']) near((await rect(button(page, name))).height, 32);
    // The row itself wraps by whole controls (R16): three lines of 32 px and two gaps of 8 px.
    near((await rect(nav(page).locator('ul'))).height, 112);
  });

  test('with a larger font the controls keep one line and one middle', async ({ page }) => {
    await set(page, { current: 10, showQuickJumper: true, showTotalText: true });
    await page.getByTestId('box').evaluate((box) => box.style.setProperty('--ads-font-size', '20px'));
    const middles = await nav(page)
      .locator('ul > li')
      .evaluateAll((items) => items.map((item) => item.getBoundingClientRect().top + item.getBoundingClientRect().height / 2));
    expect(Math.max(...middles) - Math.min(...middles)).toBeLessThanOrEqual(1);
    near((await rect(pageButton(page, 10))).height, 32);
  });
});

test.describe('K2, K4: keyboard and focus', () => {
  const tab = (page: Page, browserName: string) => page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');

  test('Tab goes through the controls in the order of reading, then the size changer and the field', async ({ page, browserName }) => {
    await set(page, { current: 10, showQuickJumper: true });
    await page.getByTestId('before').focus();
    const names: string[] = [];
    for (let i = 0; i < 11; i++) {
      await tab(page, browserName);
      names.push(await page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? ''));
    }
    expect(names).toEqual([
      'Previous Page', 'Page 1', 'Previous 5 Pages', 'Page 9', 'Page 10', 'Page 11', 'Next 5 Pages', 'Page 50', 'Next Page', 'Page Size', 'Go to'
    ]);
  });

  test('Enter and Space turn the page, and focus stays on the control that stays', async ({ page }) => {
    await pageButton(page, 3).focus();
    await page.keyboard.press('Enter');
    await expect(pageButton(page, 3)).toHaveAttribute('aria-current', 'page');
    await expect(pageButton(page, 3)).toBeFocused();
    await button(page, 'Next Page').focus();
    await page.keyboard.press('Space');
    await expect(pageButton(page, 4)).toHaveAttribute('aria-current', 'page');
    await expect(button(page, 'Next Page')).toBeFocused();
  });

  test('a page whose press folds the list anew keeps focus', async ({ page }) => {
    await pageButton(page, 5).focus();
    await page.keyboard.press('Enter');
    await expect(button(page, 'Previous 5 Pages')).toBeVisible();
    await expect(pageButton(page, 5)).toBeFocused();
    // And back: page 4 is a neighbor, the list folds the other way.
    await pageButton(page, 4).focus();
    await page.keyboard.press('Enter');
    await expect(pageButton(page, 4)).toBeFocused();
  });

  test('"previous" that becomes disabled hands focus to the current page', async ({ page }) => {
    await set(page, { current: 2 });
    await button(page, 'Previous Page').focus();
    await page.keyboard.press('Enter');
    await expect(pageButton(page, 1)).toBeFocused();
  });

  test('a jump control that goes away hands focus to the current page', async ({ page }) => {
    await set(page, { current: 6 });
    await button(page, 'Previous 5 Pages').focus();
    await page.keyboard.press('Enter');
    await expect(pageButton(page, 1)).toBeFocused();
  });

  test('R10: a disabled Pagination has no stop for Tab', async ({ page, browserName }) => {
    await set(page, { disabled: true, showQuickJumper: true });
    await page.getByTestId('before').focus();
    await tab(page, browserName);
    await expect(page.getByTestId('after')).toBeFocused();
  });
});

test.describe('R16: narrow windows (D2 B)', () => {
  test.beforeEach(async ({ page }) => {
    await set(page, { current: 10, showQuickJumper: true });
  });

  for (const [width, expected] of [
    [993, '< 1 << 9 10 11 >> 50 > options'],
    [992, '< 1 << 10 >> 50 > options'],
    [577, '< 1 << 10 >> 50 > options'],
    [576, '< 1 << 10 >> 50 >'],
    [320, '< 1 << 10 >> 50 >']
  ] as const) {
    test(`${width} px: ${expected}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      await expect.poll(() => shown(page)).toBe(expected);
    });
  }

  test('the row fits in one line at 360 px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 720 });
    await expect.poll(() => shown(page)).toBe('< 1 << 10 >> 50 >');
    const list = nav(page).locator('ul');
    expect(await list.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    expect(await list.evaluate((element) => element.clientHeight)).toBeLessThan(40);
  });

  test('R11: responsive makes it small below 576 px and follows the window', async ({ page }) => {
    await set(page, { responsive: true });
    await expect(nav(page)).toHaveClass(/ads-pagination-medium/);
    await page.setViewportSize({ width: 500, height: 720 });
    await expect(nav(page)).toHaveClass(/ads-pagination-small/);
    await page.setViewportSize({ width: 800, height: 720 });
    await expect(nav(page)).toHaveClass(/ads-pagination-medium/);
  });
});

test.describe('R6: the size changer', () => {
  test('choosing a size reports both callbacks and keeps focus on it', async ({ page }) => {
    await set(page, { current: 7 });
    await sizer(page).click();
    await page.getByRole('option', { name: '20 / page' }).click();
    await expect(page.getByTestId('state')).toHaveText('7/20');
    expect(await log(page)).toEqual(['size 7 20', 'change 7 20 4']);
  });

  test('the keyboard chooses too', async ({ page }) => {
    await sizer(page).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('state')).toHaveText('1/20');
    await expect(sizer(page)).toBeFocused();
  });
});

test.describe('R7: the quick jumper', () => {
  test.beforeEach(async ({ page }) => {
    await set(page, { showQuickJumper: true, showSizeChanger: false });
  });

  test('Enter goes to the typed page; letters are not taken', async ({ page }) => {
    await jumperField(page).pressSequentially('a1b2');
    await expect(jumperField(page)).toHaveValue('12');
    await page.keyboard.press('Enter');
    await expect(pageButton(page, 12)).toHaveAttribute('aria-current', 'page');
    await expect(jumperField(page)).toHaveValue('');
    expect(await log(page)).toEqual(['change 12 10']);
  });

  test('leaving the field applies; a press on a page wins over what was typed, in every engine', async ({ page }) => {
    await jumperField(page).fill('7');
    await page.getByTestId('after').focus();
    await expect(pageButton(page, 7)).toHaveAttribute('aria-current', 'page');
    await jumperField(page).fill('30');
    await pageButton(page, 8).click();
    await expect(pageButton(page, 8)).toHaveAttribute('aria-current', 'page');
    await expect(jumperField(page)).toHaveValue('');
    await page.getByTestId('after').focus();
    expect(await log(page)).toEqual(['change 7 10', 'change 8 10']);
  });

  test('a letter typed over a selected number leaves the number (as React)', async ({ page }) => {
    await jumperField(page).pressSequentially('7');
    await jumperField(page).selectText();
    await page.keyboard.type('a');
    await expect(jumperField(page)).toHaveValue('7');
  });

  test('a press outside applies it', async ({ page }) => {
    await jumperField(page).fill('9');
    await page.locator('h1').click();
    await expect(pageButton(page, 9)).toHaveAttribute('aria-current', 'page');
  });
});

test.describe('R9: the simple form', () => {
  test.beforeEach(async ({ page }) => {
    await set(page, { total: 50, simple: true, current: 2 });
  });

  test('the field is limited when it is applied, not while typing; the arrows turn the page', async ({ page }) => {
    await simpleField(page).fill('99');
    await expect(simpleField(page)).toHaveValue('99');
    await page.keyboard.press('Enter');
    await expect(simpleField(page)).toHaveValue('5');
    await page.keyboard.press('ArrowUp');
    await expect(simpleField(page)).toHaveValue('4');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    expect(await log(page)).toEqual(['change 5 10', 'change 4 10', 'change 5 10', 'change 5 10']);
  });

  test('a number past the last page, on the last page: the quick jumper reports it, the simple field returns and does not', async ({ page }) => {
    await set(page, { total: 50, simple: true, showQuickJumper: true, current: 5 });
    await simpleField(page).fill('99');
    await page.keyboard.press('Enter');
    await expect(simpleField(page)).toHaveValue('5');
    expect(await log(page)).toEqual([]);
    await jumperField(page).fill('99');
    await page.keyboard.press('Enter');
    await expect(jumperField(page)).toHaveValue('');
    expect(await log(page)).toEqual(['change 5 10']);
  });

  test('a press on "next" after a typed page applies it first', async ({ page }) => {
    await simpleField(page).fill('3');
    await button(page, 'Next Page').click();
    await expect(simpleField(page)).toHaveValue('4');
    expect(await log(page)).toEqual(['change 3 10', 'change 4 10']);
  });

  test('typing after a letter keeps the digits and the field is as high as the items', async ({ page }) => {
    await simpleField(page).selectText();
    await page.keyboard.type('4x');
    await expect(simpleField(page)).toHaveValue('4');
    near((await rect(simpleField(page))).height, 32);
  });
});

test.describe('D3: links', () => {
  test('a press navigates and turns the page; the link looks like the button', async ({ page }) => {
    await reduce(page);
    await set(page, { links: true });
    const third = nav(page).getByRole('link', { name: 'Page 3' });
    near((await rect(third)).width, 32);
    near((await rect(third)).height, 32);
    await expect(nav(page).getByRole('link', { name: 'Page 1' })).toHaveCSS('border-top-color', 'rgb(22, 119, 255)');
    await third.click();
    await expect(page).toHaveURL(/#page-3$/);
    await expect(third).toHaveAttribute('aria-current', 'page');
    expect(await log(page)).toEqual(['change 3 10']);
  });

  test('a disabled link goes nowhere', async ({ page }) => {
    await set(page, { links: true });
    await nav(page).getByRole('link', { name: 'Previous Page' }).click({ force: true });
    await expect(page).toHaveURL(/#pagination$/);
    expect(await log(page)).toEqual([]);
  });
});

test.describe('markup of one\'s own keeps its spaces', () => {
  test.beforeEach(async ({ page }) => {
    await reduce(page);
  });

  test('D4: a total with an element in it reads as it was written, on one line', async ({ page }) => {
    await set(page, { showTotalText: true, total: 85 });
    const total = nav(page).locator('.ads-pagination-total');
    expect((await total.innerText()).trim()).toBe('1-10 of 85 items');
    near((await rect(total)).height, 32, 1);
  });

  test('D3: words in a button of one\'s own keep their spaces and have room at their sides', async ({ page }) => {
    await set(page, { words: true, current: 2, total: 50 });
    const next = button(page, 'Next Page');
    expect((await next.innerText()).trim()).toBe('Go on');
    for (const name of ['Previous Page', 'Next Page']) {
      const control = button(page, name);
      const room = await control.evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const text = range.getBoundingClientRect();
        const box = element.getBoundingClientRect();
        return { left: text.left - box.left, right: box.right - text.right, height: box.height };
      });
      expect(room.left, name).toBeGreaterThanOrEqual(6);
      expect(room.right, name).toBeGreaterThanOrEqual(6);
      near(room.height, 32);
    }
  });

  for (const [size, item] of [['small', 24], ['medium', 32], ['large', 40]] as const) {
    test(`${size}: the number and the arrows stand in the middle of their ${item} px controls`, async ({ page }) => {
      await set(page, { size, current: 2, total: 50 });
      for (const control of [pageButton(page, 3).locator('.ads-pagination-number'), button(page, 'Next Page').locator('svg'), button(page, 'Previous Page').locator('svg')]) {
        const offset = await control.evaluate((element) => {
          const inner = element.getBoundingClientRect();
          const outer = element.closest('button')!.getBoundingClientRect();
          return { x: inner.x + inner.width / 2 - (outer.x + outer.width / 2), y: inner.y + inner.height / 2 - (outer.y + outer.height / 2), width: outer.width };
        });
        near(offset.x, 0, 1);
        near(offset.y, 0, 1.5);
        near(offset.width, item);
      }
    });
  }
});

test.describe('R15, direction and forced colors', () => {
  test('inside a form nothing submits it', async ({ page }) => {
    await set(page, { showQuickJumper: { goButton: true } });
    await button(page, 'Next Page').click();
    await jumperField(page).fill('3');
    await page.keyboard.press('Enter');
    await jumperField(page).fill('4');
    await button(page, 'OK').click();
    await expect(pageButton(page, 4)).toHaveAttribute('aria-current', 'page');
    expect(await page.evaluate(() => window.__paginationLab.submits())).toBe(0);
  });

  test('inside a form with a submit button, Enter on a size changer that searches submits nothing', async ({ page }) => {
    await set(page, { showSizeChanger: { showSearch: true } });
    await page.locator('form').evaluate((form) => {
      const submit = document.createElement('button');
      submit.type = 'submit';
      submit.textContent = 'Submit';
      form.append(submit);
    });
    await sizer(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => window.__paginationLab.submits())).toBe(0);
    // The list still opens and a size is still chosen with the keyboard.
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('state')).toHaveText('1/20');
    expect(await page.evaluate(() => window.__paginationLab.submits())).toBe(0);
  });

  test('right-to-left: the row is mirrored and so are the arrows', async ({ page }) => {
    await set(page, { rtl: true, total: 50 });
    const previous = await rect(button(page, 'Previous Page'));
    const following = await rect(button(page, 'Next Page'));
    expect(previous.x).toBeGreaterThan(following.x);
    await expect(button(page, 'Previous Page').locator('.ads-pagination-arrow')).toHaveCSS('transform', 'matrix(-1, 0, 0, 1, 0, 0)');
  });

  test('forced colors: the current page alone is framed', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
    await set(page, { current: 10 });
    const style = (locator: Locator) =>
      locator.evaluate((element) => {
        const own = getComputedStyle(element);
        return { width: own.borderTopWidth, border: own.borderTopColor, page: getComputedStyle(document.body).backgroundColor };
      });
    const current = await style(pageButton(page, 10));
    const other = await style(pageButton(page, 9));
    expect(current.width).toBe('2px');
    expect(current.border).not.toBe(other.border);
    // A browser without `forced-colors` emulation keeps the colors of the page; the border of the others then is the page color too.
    expect(other.width).toBe('1px');
  });

  test('forced colors: previous, next and the jumps stay visible', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await set(page, { current: 10 });
    for (const name of ['Previous Page', 'Next Page', 'Next 5 Pages']) {
      await expect(button(page, name).locator('svg').first()).toBeVisible();
    }
  });

  test('reduced motion: nothing is animated', async ({ page }) => {
    await reduce(page);
    await expect(pageButton(page, 2)).toHaveCSS('transition-duration', '0s');
  });
});
