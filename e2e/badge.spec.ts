import { expect, test, type Locator, type Page } from '@playwright/test';

// Badge in a real browser (specs/badge.md): the geometry measured on the Ant Design demo, the corner in both directions of
// the text, the line of text, the rolling digits, the mark that comes and goes, the colors read back from the browser.
// The `BadgeLab` page (e2e/fixtures/BadgeLab.svelte) holds fixed scenes.

const open = async (page: Page) => {
  await page.goto('/#badge');
  await expect(page.getByTestId('five')).toBeVisible();
};

type Rect = { x: number; y: number; w: number; h: number; cx: number; cy: number; right: number; bottom: number };
const rect = (locator: Locator): Promise<Rect> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2, right: r.right, bottom: r.bottom };
  });

const computed = (locator: Locator, property: string): Promise<string> =>
  locator.evaluate((element, prop) => getComputedStyle(element).getPropertyValue(prop), property);

const mark = (page: Page, id: string) => page.getByTestId(id).locator('.ads-badge-indicator');
const strip = (page: Page, id: string) => page.getByTestId(id).locator('.ads-badge-ribbon-strip');

test.describe('Badge: the look', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page);
  });

  test('B1: the mark is centered on the top end corner, and the badge is as large as its element', async ({ page }) => {
    for (const id of ['five', 'wide', 'over', 'small', 'dot', 'icon']) {
      const root = await rect(page.getByTestId(id));
      const box = await rect(page.getByTestId(id).locator('.box'));
      expect([root.w, root.h], id).toEqual([40, 40]);
      const at = await rect(mark(page, id));
      expect(at.cx, id).toBeCloseTo(box.right, 0);
      expect(at.cy, id).toBeCloseTo(box.y, 0);
    }
  });

  test('B1, B8: one digit is a circle of 20 px, or 14 px when small; a dot is 6 px', async ({ page }) => {
    for (const [id, size] of [['five', 20], ['small', 14], ['dot', 6]] as const) {
      const at = await rect(mark(page, id));
      expect([at.w, at.h], id).toEqual([size, size]);
    }
    expect(await computed(mark(page, 'wide'), 'padding-left')).toBe('8px');
    expect((await rect(mark(page, 'wide'))).h).toBe(20);
  });

  test('B8: the digit stands in the middle of both sizes', async ({ page }) => {
    for (const id of ['five', 'small']) {
      const at = await rect(mark(page, id));
      const digit = await rect(mark(page, id).locator('.ads-badge-char-now'));
      expect(digit.cx, id).toBeCloseTo(at.cx, 0);
      expect(digit.cy, id).toBeCloseTo(at.cy, 0);
      expect(digit.h, id).toBeCloseTo(at.h, 0);
    }
  });

  test('B7: offset goes to the end and down; a percentage is of the element', async ({ page }) => {
    const box = await rect(page.getByTestId('offset').locator('.box'));
    const at = await rect(mark(page, 'offset'));
    expect([at.cx - box.right, at.cy - box.y]).toEqual([10, 10]);
    const middle = await rect(page.getByTestId('offset-percent').locator('.box'));
    const centered = await rect(mark(page, 'offset-percent'));
    expect(centered.cx).toBeCloseTo(middle.cx, 0);
    expect(centered.cy).toBeCloseTo(middle.cy, 0);
  });

  test('B7: in RTL the corner is the left one and the offset goes left', async ({ page }) => {
    const box = await rect(page.getByTestId('rtl').locator('.box'));
    const at = await rect(mark(page, 'rtl'));
    expect(at.cx).toBeCloseTo(box.x - 10, 0);
    expect(at.cy).toBeCloseTo(box.y, 0);
  });

  test('B3: in RTL the digits keep their order, the plus stays after the number and a word keeps its letters together', async ({ page }) => {
    /** The characters of a mark in the order in which they stand on the screen, from the left. */
    const seen = (id: string) =>
      mark(page, id).evaluate((element) => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const found: Array<[number, string]> = [];
        while (walker.nextNode()) {
          const node = walker.currentNode;
          [...node.textContent!].forEach((char, index) => {
            const range = document.createRange();
            range.setStart(node, index);
            range.setEnd(node, index + 1);
            found.push([range.getBoundingClientRect().x, char]);
          });
        }
        return found.sort((a, b) => a[0] - b[0]).map(([, char]) => char).join('');
      });
    expect(await seen('rtl')).toBe('25');
    expect(await seen('rtl-over')).toBe('99+');
    expect(await mark(page, 'rtl-word').locator('.ads-badge-char').count()).toBe(1);
    // Read from the right, the word starts with its first letter.
    expect((await seen('rtl-word')).at(-1)).toBe('ج');
  });

  test('B1: alone, the mark and the status stand in a line of text and do not make it higher', async ({ page }) => {
    const line = await rect(page.getByTestId('line'));
    expect(line.h).toBe((await rect(page.getByTestId('plain-line'))).h);
    expect(Math.abs((await rect(mark(page, 'alone'))).cy - line.cy)).toBeLessThanOrEqual(2);
    expect(Math.abs((await rect(mark(page, 'status'))).cy - line.cy)).toBeLessThanOrEqual(2);
    // The text of the status is on the baseline of the line.
    const baselines = await page.getByTestId('line').evaluate((element) => {
      const bottom = (node: Node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        return range.getBoundingClientRect().bottom;
      };
      return [bottom(element.firstChild!), bottom(element.querySelector('.ads-badge-text')!)];
    });
    expect(baselines[1]).toBeCloseTo(baselines[0], 0);
  });

  test('B1: a word that carries a mark stays on the baseline of its line', async ({ page }) => {
    const [line, word] = await page.getByTestId('words').evaluate((element) => {
      const top = (node: Node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        return range.getBoundingClientRect().top;
      };
      const text = [...element.querySelector('.ads-badge')!.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim())!;
      return [top(element.firstChild!), top(text)];
    });
    expect(Math.abs(word - line)).toBeLessThan(0.3);
  });

  test('B5: the text of a status is 8 px after the dot and wraps in a narrow box', async ({ page }) => {
    const dot = await rect(mark(page, 'status'));
    const text = await rect(page.getByTestId('status').locator('.ads-badge-text'));
    expect(text.x - dot.right).toBeCloseTo(8, 0);
    const long = await rect(page.getByTestId('status-long'));
    const narrow = await rect(page.getByTestId('narrow'));
    expect(long.right).toBeLessThanOrEqual(narrow.right + 0.5);
    // The dot stays on the first line.
    expect((await rect(mark(page, 'status-long'))).cy).toBeLessThan(long.y + 22);
    expect((await rect(mark(page, 'status-long'))).w).toBe(6);
  });

  test('Q1: the text of a fill; the lab imports tokens-accessible.css, so the middle ones are black', async ({ page }) => {
    await expect(mark(page, 'yellow')).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(mark(page, 'red')).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(mark(page, 'css-light')).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(mark(page, 'css-mid')).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(mark(page, 'css-dark')).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(mark(page, 'css-dark')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
    await expect(mark(page, 'own')).toHaveCSS('color', 'rgb(250, 219, 20)');
    await expect(mark(page, 'five')).toHaveCSS('color', 'rgb(255, 255, 255)');
  });

  test('a screen reader gets the name of a link with the whole number, or with the title', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Inbox 5 unread', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Inbox 11', exact: true })).toBeVisible();
  });

  test('the dark theme: the ring is the color of the container', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
    await expect(mark(page, 'five')).toHaveCSS('background-color', 'rgb(217, 54, 62)');
    expect(await computed(mark(page, 'five'), 'box-shadow')).toContain('rgb(20, 20, 20)');
  });

  test('R1: the ribbon is 8 px from the top, 8 px past the side, with its fold under that end', async ({ page }) => {
    const card = await rect(page.getByTestId('ribbon').locator('.card'));
    const at = await rect(strip(page, 'ribbon'));
    expect([at.y - card.y, at.right - card.right, at.h]).toEqual([8, 8, 22]);
    const fold = await rect(strip(page, 'ribbon').locator('.ads-badge-ribbon-fold'));
    expect([fold.w, fold.h, fold.y - at.bottom, fold.right - at.right]).toEqual([8, 6, 0, 0]);
    const start = await rect(strip(page, 'ribbon-start'));
    const startCard = await rect(page.getByTestId('ribbon-start').locator('.card'));
    expect(startCard.x - start.x).toBe(8);
    const rtl = await rect(strip(page, 'rtl-ribbon'));
    const rtlCard = await rect(page.getByTestId('rtl-ribbon').locator('.card'));
    expect(rtlCard.x - rtl.x).toBe(8);
  });

  test('R2: a long ribbon is one line with an ellipsis, not wider than the card', async ({ page }) => {
    const card = await rect(page.getByTestId('ribbon-long').locator('.card'));
    const at = await rect(strip(page, 'ribbon-long'));
    expect(at.w).toBeLessThanOrEqual(card.w);
    expect(at.h).toBe(22);
    expect(await strip(page, 'ribbon-long').locator('.ads-badge-ribbon-content').evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
  });

  test('B10: with reduced motion nothing moves, and the mark goes at once', async ({ page }) => {
    const running = () => page.evaluate(() => document.getAnimations().length);
    expect(await running()).toBe(0);
    await page.getByRole('button', { name: 'plus' }).click();
    await expect(mark(page, 'change')).toHaveText('6');
    expect(await running()).toBe(0);
    await page.getByRole('button', { name: 'zero' }).click();
    await expect(mark(page, 'change')).toHaveCount(0);
  });
});

test.describe('Badge: B10 the motion', () => {
  test.beforeEach(async ({ page }) => {
    await open(page);
    // Long enough to look at while it runs.
    await page.evaluate(() => document.documentElement.style.setProperty('--ads-badge-motion-duration', '2s'));
  });

  /** The animations of the changing mark: their names (without the hash of the styles). */
  const names = (page: Page) =>
    page.getByTestId('change').evaluate((element) =>
      element.getAnimations({ subtree: true }).map((a) => (a as CSSAnimation).animationName.replace(/^svelte-\w+-/, '')).sort()
    );

  test('the first render stands still: only the status pulses', async ({ page }) => {
    const all = await page.evaluate(() => document.getAnimations().map((a) => (a as CSSAnimation).animationName));
    expect(all).toHaveLength(1);
    expect(all[0]).toContain('pulse');
  });

  test('a larger number comes from below, a smaller one from above; nothing around moves', async ({ page }) => {
    const after = await rect(page.getByTestId('after'));
    const before = await rect(mark(page, 'change'));
    await page.getByRole('button', { name: 'plus' }).click();
    await expect(mark(page, 'change')).toHaveText('6');
    expect(await names(page)).toEqual(['ads-badge-come-up', 'ads-badge-leave-up']);
    expect(await rect(mark(page, 'change'))).toEqual(before);
    await page.getByRole('button', { name: 'minus' }).click();
    await expect(mark(page, 'change')).toHaveText('5');
    expect(await names(page)).toEqual(['ads-badge-come-down', 'ads-badge-leave-down']);
    expect(await rect(page.getByTestId('after'))).toEqual(after);
  });

  test('in the middle of a roll both digits are in the box, one above the other', async ({ page }) => {
    await page.getByRole('button', { name: 'plus' }).click();
    const [now, old] = await mark(page, 'change').evaluate((element) => {
      for (const animation of element.getAnimations({ subtree: true })) {
        animation.pause();
        animation.currentTime = 1000;
      }
      const y = (value: string) => new DOMMatrixReadOnly(value).m42;
      const cell = element.querySelector('.ads-badge-char')!;
      return [y(getComputedStyle(cell.querySelector('.ads-badge-char-now')!).transform), y(getComputedStyle(cell, '::before').transform)];
    });
    expect(now).toBeGreaterThan(0);
    expect(old).toBeLessThan(0);
    expect(now - old).toBeCloseTo(20, 0);
  });

  test('zero shrinks the mark and then takes it away; a number that comes back grows; nothing around moves', async ({ page }) => {
    const after = await rect(page.getByTestId('after'));
    await page.getByRole('button', { name: 'zero' }).click();
    await expect(mark(page, 'change')).toHaveClass(/ads-badge-leave/);
    await expect(mark(page, 'change')).toHaveText('5');
    await expect(page.getByTestId('change').locator('.ads-badge-spoken')).toHaveCount(0);
    await page.evaluate(() => document.getAnimations().forEach((a) => (a as CSSAnimation).animationName.includes('out') && a.finish()));
    await expect(mark(page, 'change')).toHaveCount(0);
    expect(await rect(page.getByTestId('after'))).toEqual(after);
    await page.getByRole('button', { name: 'plus' }).click();
    await expect(mark(page, 'change')).toHaveText('1');
    expect(await names(page)).toEqual(['ads-badge-in']);
  });

  test('a number that returns while the mark leaves stays', async ({ page }) => {
    await page.getByRole('button', { name: 'zero' }).click();
    await expect(mark(page, 'change')).toHaveClass(/ads-badge-leave/);
    await page.getByRole('button', { name: 'plus' }).click();
    await expect(mark(page, 'change')).not.toHaveClass(/ads-badge-leave/);
    await expect(mark(page, 'change')).toHaveText('1');
    expect(await names(page)).toContain('ads-badge-in');
  });
});
