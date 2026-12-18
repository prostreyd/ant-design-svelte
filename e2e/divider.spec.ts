import { expect, test, type Locator, type Page } from '@playwright/test';

// Divider in a real browser (specs/divider.md): the geometry measured on the Ant Design demo (2026-12-18), the share of the
// near line, right to left, a long title in a narrow box, a vertical line inside a paragraph, a horizontal one inside a flex
// row, the dark theme. The `DividerLab` page (e2e/fixtures/DividerLab.svelte) takes the scene from the test.

type Scene = {
  props?: Record<string, unknown>;
  title?: string;
  emptyTitle?: boolean;
  width?: number;
  dir?: 'ltr' | 'rtl';
  place?: 'block' | 'flex' | 'paragraph' | 'grid' | 'column' | 'toolbar';
};

const show = async (page: Page, scene: Scene) => {
  await page.evaluate(
    (next) => (window as unknown as { __dividerLab: { set(value: unknown): void } }).__dividerLab.set(next),
    { props: {}, ...scene }
  );
};

type Rect = { x: number; y: number; w: number; h: number; right: number; bottom: number };
const rect = (locator: Locator): Promise<Rect> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  });

const computed = (locator: Locator, property: string): Promise<string> =>
  locator.evaluate((element, prop) => getComputedStyle(element).getPropertyValue(prop), property);

const tokenColor = (page: Page, token: string): Promise<string> =>
  page.evaluate((name) => {
    const probe = document.createElement('div');
    document.body.append(probe);
    probe.style.color = `var(${name})`;
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  }, token);

const divider = (page: Page) => page.getByTestId('divider');
const rails = (page: Page) => divider(page).locator('.ads-divider-rail');
const content = (page: Page) => divider(page).locator('.ads-divider-content');

/** The space between the paragraph before and the one after: the two margins and the line. */
const gap = async (page: Page) => (await rect(page.getByTestId('after'))).y - (await rect(page.getByTestId('before'))).bottom;

test.beforeEach(async ({ page }) => {
  await page.goto('/#divider');
  await page.waitForFunction(() => Boolean((window as unknown as { __dividerLab?: unknown }).__dividerLab));
});

test.describe('Divider: horizontal', () => {
  test('D1: a 1 px line in the divider color across the whole host, 24 px above and below', async ({ page }) => {
    await show(page, {});
    const line = await rect(divider(page));
    expect(line.w).toBe(400);
    expect(line.h).toBe(1);
    expect(await computed(divider(page), 'border-top-style')).toBe('solid');
    expect(await computed(divider(page), 'border-top-color')).toBe(await tokenColor(page, '--ads-divider-color'));
    expect(await gap(page)).toBeCloseTo(49, 0);
  });

  for (const place of ['flex', 'grid', 'column'] as const) {
    test(`D1: as an item of a ${place === 'flex' ? 'flex row' : place === 'grid' ? 'grid that starts its items' : 'flex column that centers them'} the line still takes the whole width`, async ({ page }) => {
      await show(page, { place });
      expect((await rect(divider(page))).w).toBe(400);
      await show(page, { place, title: 'Section' });
      expect((await rect(divider(page))).w).toBe(400);
    });
  }

  for (const [size, expected] of [
    ['small', 8],
    ['medium', 16],
    ['middle', 16],
    ['large', 24]
  ] as const) {
    test(`D2: size ${size} is ${expected} px above and below, with and without a title`, async ({ page }) => {
      await show(page, { props: { size } });
      expect(await gap(page)).toBeCloseTo(expected * 2 + 1, 0);
      await show(page, { props: { size }, title: 'Title' });
      const box = await rect(divider(page));
      expect(box.y - (await rect(page.getByTestId('before'))).bottom).toBeCloseTo(expected, 0);
    });
  }

  test('D2: a titled line without a size has 16 px above and below', async ({ page }) => {
    await show(page, { title: 'Title' });
    expect((await rect(divider(page))).y - (await rect(page.getByTestId('before'))).bottom).toBeCloseTo(16, 0);
  });
});

test.describe('Divider: title', () => {
  test('D3: a heading title: 16 px, weight 500, 1 em at each side, the lines on its middle', async ({ page }) => {
    await show(page, { title: 'Payment' });
    await expect(divider(page)).toHaveCSS('font-size', '16px');
    await expect(divider(page)).toHaveCSS('font-weight', '500');
    expect(await computed(content(page), 'padding-left')).toBe('16px');
    expect(await computed(content(page), 'padding-right')).toBe('16px');
    const text = await rect(content(page));
    for (const rail of await rails(page).all()) {
      const r = await rect(rail);
      expect(r.h).toBe(1);
      expect(Math.abs(r.y + r.h / 2 - (text.y + text.h / 2))).toBeLessThanOrEqual(1);
    }
  });

  test('D3: plain: 14 px, normal weight, 14 px at each side', async ({ page }) => {
    await show(page, { props: { plain: true }, title: 'or' });
    await expect(divider(page)).toHaveCSS('font-size', '14px');
    await expect(divider(page)).toHaveCSS('font-weight', '400');
    expect(await computed(content(page), 'padding-left')).toBe('14px');
  });

  test('D3: a long title wraps inside a 320 px host and keeps a piece of line at each side', async ({ page }) => {
    await show(page, {
      width: 320,
      title: 'Delivery, payment and returns for orders placed outside the country of the shop'
    });
    const box = await rect(divider(page));
    expect(box.w).toBe(320);
    expect(await rect(content(page)).then((r) => r.h)).toBeGreaterThan(30);
    for (const rail of await rails(page).all()) expect((await rect(rail)).w).toBeGreaterThanOrEqual(8);
    const scroll = await divider(page).evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(scroll).toBe(0);
  });

  test('D3: a word longer than the host breaks instead of leaving it', async ({ page }) => {
    await show(page, { width: 320, title: 'Supercalifragilisticexpialidocious'.repeat(3) });
    expect((await rect(content(page))).right).toBeLessThanOrEqual((await rect(divider(page))).right);
  });

  test('D4: center gives the two lines the same width', async ({ page }) => {
    await show(page, { title: 'Title' });
    const [start, end] = await Promise.all((await rails(page).all()).map(rect));
    expect(Math.abs(start!.w - end!.w)).toBeLessThanOrEqual(1);
  });

  for (const placement of ['start', 'end'] as const) {
    test(`D4: ${placement} gives the near line 5 % of the free width`, async ({ page }) => {
      await show(page, { props: { titlePlacement: placement }, title: 'Left Text' });
      const [start, end] = await Promise.all((await rails(page).all()).map(rect));
      const free = 400 - (await rect(content(page))).w;
      const near = placement === 'start' ? start! : end!;
      const far = placement === 'start' ? end! : start!;
      expect(near.w).toBeCloseTo(free * 0.05, 0);
      expect(far.w).toBeCloseTo(free * 0.95, 0);
    });
  }

  test('D4: start is on the right in a right-to-left host', async ({ page }) => {
    await show(page, { props: { titlePlacement: 'start' }, title: 'عنوان', dir: 'rtl' });
    const host = await rect(page.getByTestId('host'));
    const text = await rect(content(page));
    expect(host.right - text.right).toBeLessThan(text.x - host.x);
  });

  test('D4: the token sets the share of the near line, down to its 8 px minimum', async ({ page }) => {
    await show(page, { props: { titlePlacement: 'start', style: '--ads-divider-orientation-margin: 0' }, title: 'Title' });
    expect((await rect(rails(page).first())).w).toBe(8);
  });
});

test.describe('Divider: variant', () => {
  for (const variant of ['dashed', 'dotted'] as const) {
    test(`D5: ${variant} draws every piece of the line ${variant}`, async ({ page }) => {
      await show(page, { props: { variant } });
      expect(await computed(divider(page), 'border-top-style')).toBe(variant);
      await show(page, { props: { variant }, title: 'Title' });
      for (const rail of await rails(page).all()) expect(await computed(rail, 'border-top-style')).toBe(variant);
      await show(page, { props: { variant, vertical: true }, place: 'paragraph' });
      expect(await computed(divider(page), 'border-left-style')).toBe(variant);
    });
  }

  test('D5: dashed is the dashed line', async ({ page }) => {
    await show(page, { props: { dashed: true } });
    expect(await computed(divider(page), 'border-top-style')).toBe('dashed');
  });
});

test.describe('Divider: vertical', () => {
  test('D6: a 1 px line of 0.9 em, 8 px from its neighbors, centred on the text, inside the paragraph', async ({ page }) => {
    await show(page, { props: { vertical: true }, place: 'paragraph' });
    const line = await rect(divider(page));
    expect(line.w).toBe(1);
    expect(line.h).toBeCloseTo(14 * 0.9, 0);
    const edit = await rect(page.getByRole('link', { name: 'Edit' }));
    const remove = await rect(page.getByRole('link', { name: 'Delete' }));
    expect(line.x - edit.right).toBeCloseTo(8, 0);
    expect(remove.x - line.right).toBeCloseTo(8, 0);
    expect(Math.abs(line.y + line.h / 2 - (edit.y + edit.h / 2))).toBeLessThanOrEqual(1.5);
    expect(await page.getByTestId('paragraph').locator('.ads-divider').count()).toBe(1);
  });

  test('D6: in a row of actions (a flex row, items stretched) the line stands in the middle of the row, not at its top', async ({ page }) => {
    await show(page, { props: { vertical: true }, place: 'toolbar' });
    const line = await rect(divider(page));
    const row = await rect(page.getByTestId('toolbar'));
    expect(Math.abs(line.y + line.h / 2 - (row.y + row.h / 2))).toBeLessThanOrEqual(1.5);
    expect(line.h).toBeCloseTo(14 * 0.9, 0);
  });

  test('D6: a vertical line ignores the size and keeps no margin above and below', async ({ page }) => {
    await show(page, { props: { vertical: true, size: 'large' }, place: 'paragraph' });
    expect(await computed(divider(page), 'margin-top')).toBe('0px');
    expect(await computed(divider(page), 'margin-bottom')).toBe('0px');
  });
});

test.describe('Divider: a title that draws nothing', () => {
  test('D8: the title part takes no room and the two pieces meet into one line across the host', async ({ page }) => {
    await show(page, { emptyTitle: true });
    await expect(content(page)).toBeHidden();
    const [start, end] = await Promise.all((await rails(page).all()).map(rect));
    expect(start!.right).toBeCloseTo(end!.x, 0);
    expect(start!.w + end!.w).toBeCloseTo(400, 0);
  });
});

test.describe('Divider: the dark theme', () => {
  test('the line takes the dark split color, the title the dark text color', async ({ page }) => {
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await show(page, { title: 'Title' });
    await expect(rails(page).first()).toHaveCSS('border-top-color', 'rgba(253, 253, 253, 0.12)');
    expect(await computed(divider(page), 'color')).toBe(await tokenColor(page, '--ads-color-text'));
  });
});
