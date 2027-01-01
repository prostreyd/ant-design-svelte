import { expect, test, type Locator, type Page } from '@playwright/test';

// Tag in a real browser (specs/tag.md): the geometry measured on the Ant Design demo, the press area of the cross, touch,
// long text in a narrow box, a CheckableTag that keeps its size when it toggles, a CSS color read back from the browser,
// the dark theme. The `TagLab` page (e2e/fixtures/TagLab.svelte) holds fixed scenes.

/** WCAG contrast of two computed `rgb()` colors. */
const contrast = (a: string, b: string): number => {
  const [light, dark] = [a, b]
    .map((color) => {
      const [r, g, b] = color.match(/[\d.]+/g)!.map((v) => (Number(v) / 255 <= 0.04045 ? Number(v) / 255 / 12.92 : ((Number(v) / 255 + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    })
    .sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const open = async (page: Page) => {
  await page.goto('/#tag');
  await expect(page.getByTestId('plain')).toBeVisible();
};

type Rect = { x: number; y: number; w: number; h: number };
const rect = (locator: Locator): Promise<Rect> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
  });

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

test.describe('Tag: the look (measured on the Ant Design demo, 2026-12-11)', () => {
  test.beforeEach(async ({ page }) => open(page));

  test('T1: 22 px high, 12 px text on a 20 px line, 7 px at the sides, 4 px corners', async ({ page }) => {
    const tag = page.getByTestId('plain');
    expect((await rect(tag)).h).toBeCloseTo(22, 0);
    expect(await computed(tag, 'font-size')).toBe('12px');
    expect(await computed(tag, 'line-height')).toBe('20px');
    expect(await computed(tag, 'padding-left')).toBe('7px');
    expect(await computed(tag, 'border-top-left-radius')).toBe('4px');
    expect(await computed(tag, 'white-space')).toBe('nowrap');
  });

  test('T2: a preset in its three variants, and a status', async ({ page }) => {
    // The lab imports tokens-accessible.css: the light text of red is the one of Ant Design there too.
    expect(await computed(page.getByTestId('red'), 'background-color')).toBe('rgb(255, 241, 240)');
    expect(await computed(page.getByTestId('red'), 'color')).toBe('rgb(207, 19, 34)');
    expect(await computed(page.getByTestId('red'), 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
    expect(await computed(page.getByTestId('red-outlined'), 'border-top-color')).toBe('rgb(255, 163, 158)');
    expect(await computed(page.getByTestId('red-solid'), 'background-color')).toBe('rgb(245, 34, 45)');
    expect(await computed(page.getByTestId('red-solid'), 'color')).toBe(await tokenColor(page, '--ads-tag-red-solid-color'));
    expect(await computed(page.getByTestId('success'), 'background-color')).toBe('rgb(246, 255, 237)');
  });

  test('T2: a CSS color is read back from the browser: a tenth of it as the light fill, black or white on the full fill', async ({ page }) => {
    // hsl(20, 100%, 50%) is rgb(255, 85, 0), the #f50 of the Ant Design demo.
    await expect(page.getByTestId('custom')).toHaveCSS('background-color', 'rgba(255, 85, 0, 0.1)');
    await expect(page.getByTestId('custom')).toHaveCSS('color', 'rgb(255, 85, 0)');
    await expect(page.getByTestId('custom-solid')).toHaveCSS('background-color', 'rgb(255, 85, 0)');
    await expect(page.getByTestId('custom-solid')).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(page.getByTestId('custom-dark-solid')).toHaveCSS('color', 'rgb(255, 255, 255)');
    // The cross of a colored tag is in the color of its text.
    await expect(page.getByTestId('custom-dark-solid').locator('.ads-tag-close')).toHaveCSS('color', 'rgb(255, 255, 255)');
  });

  test('T4: the icon stands 7 px before the text, in the middle of the line', async ({ page }) => {
    const tag = page.getByTestId('icon');
    const icon = await rect(page.getByTestId('star'));
    const content = await rect(tag.locator('.ads-tag-content'));
    const box = await rect(tag);
    expect(content.x - (icon.x + icon.w)).toBeCloseTo(7, 0);
    expect(Math.abs(icon.y + icon.h / 2 - (box.y + box.h / 2))).toBeLessThanOrEqual(1);
  });

  test('T6: the cross is 10 px, 3 px after the text, and darkens on hover', async ({ page }) => {
    const tag = page.getByTestId('closable');
    const close = tag.locator('.ads-tag-close');
    const cross = await rect(close);
    const content = await rect(tag.locator('.ads-tag-content'));
    expect(cross.w).toBeCloseTo(10, 0);
    expect(cross.h).toBeCloseTo(10, 0);
    expect(cross.x - (content.x + content.w)).toBeCloseTo(3, 0);
    await expect(close).toHaveCSS('color', await tokenColor(page, '--ads-tag-close-color'));
    await close.hover();
    await expect(close).toHaveCSS('color', await tokenColor(page, '--ads-tag-close-color-hover'));
  });

  test('T6: the focus ring of the cross shows on Tab', async ({ page }) => {
    const close = page.getByTestId('closable').locator('.ads-tag-close');
    await close.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await expect(close).toHaveCSS('outline-style', 'solid');
  });

  for (const theme of ['light', 'dark']) {
    test(`T6: the focus ring of the cross is seen on a full fill, 3:1 at least (${theme})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.evaluate((name) => document.documentElement.setAttribute('data-theme', name), theme);
      await page.keyboard.press('Shift');
      for (const name of ['default', 'blue', 'processing', 'red', 'yellow', 'custom']) {
        const tag = page.getByTestId(`ring-${name}`);
        const close = tag.locator('.ads-tag-close');
        await close.focus();
        await expect(close).toHaveCSS('outline-style', 'solid');
        expect(contrast(await computed(close, 'outline-color'), await computed(tag, 'background-color')), name).toBeGreaterThanOrEqual(3);
      }
    });
  }
});

test.describe('Tag: closing', () => {
  test.beforeEach(async ({ page }) => open(page));

  test('T6: the press area of the cross reaches the edge and the top of the tag', async ({ page }) => {
    const tag = page.getByTestId('closable');
    const box = await rect(tag);
    // One pixel inside the end edge and one below the top: outside the 10 px cross, inside its press area.
    await page.mouse.click(box.x + box.w - 2, box.y + 2);
    await expect(page.getByTestId('closes')).toHaveText('1');
    await expect(tag).toHaveCount(0);
  });

  test('T7: the neighbor moves into the place of a removed tag, and nothing else on the row', async ({ page }) => {
    const before = await rect(page.getByTestId('plain'));
    const tag = await rect(page.getByTestId('closable'));
    await page.getByTestId('closable').locator('.ads-tag-close').click();
    const after = await rect(page.getByTestId('after-closable'));
    expect(after.x).toBeCloseTo(tag.x, 0);
    expect((await rect(page.getByTestId('plain'))).x).toBe(before.x);
  });

  test('T8: a disabled tag does not close', async ({ page }) => {
    const tag = page.getByTestId('disabled');
    await expect(tag.locator('.ads-tag-close')).toBeDisabled();
    await tag.locator('.ads-tag-close').click({ force: true });
    await expect(tag).toBeVisible();
    await expect(tag).toHaveCSS('cursor', 'not-allowed');
  });

  test('T9: a closable link: the link and the cross are two stops of Tab', async ({ page }) => {
    const tag = page.getByTestId('link-closable');
    await page.getByTestId('link').focus();
    await page.keyboard.press('Tab');
    await expect(tag.locator('a')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(tag.locator('.ads-tag-close')).toBeFocused();
  });
});

test.describe('Tag: Q8 long text', () => {
  test.beforeEach(async ({ page }) => open(page));

  test('Q8: the tag stays inside a narrow box, the text ends with an ellipsis and the cross stays visible', async ({ page }) => {
    const box = await rect(page.getByTestId('narrow'));
    const tag = await rect(page.getByTestId('long'));
    const close = await rect(page.getByTestId('long').locator('.ads-tag-close'));
    expect(tag.x + tag.w).toBeLessThanOrEqual(box.x + box.w);
    expect(close.x + close.w).toBeLessThanOrEqual(box.x + box.w);
    expect(close.w).toBeCloseTo(10, 0);
    const content = page.getByTestId('long').locator('.ads-tag-content');
    expect(await computed(content, 'text-overflow')).toBe('ellipsis');
    expect(await content.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
    expect((await rect(page.getByTestId('long'))).h).toBeCloseTo(22, 0);
  });
});

test.describe('CheckableTag', () => {
  test.beforeEach(async ({ page }) => open(page));

  test('C1: toggling keeps the size of the tag and the place of its neighbors (Happy / Sad, very sad)', async ({ page }) => {
    const ids = ['before', 'happy', 'sad', 'after'];
    const read = () => Promise.all(ids.map((id) => rect(page.getByTestId(id))));
    const first = await read();
    await page.getByTestId('happy').click();
    await page.getByTestId('sad').click();
    await expect(page.getByTestId('sad')).toHaveAttribute('aria-pressed', 'true');
    await page.mouse.move(0, 0);
    expect(await read()).toEqual(first);
  });

  test('C1: checked is the primary fill with white text; hover on an unchecked one shows the primary text', async ({ page }) => {
    const happy = page.getByTestId('happy');
    await happy.click();
    await page.mouse.move(0, 0);
    await expect(happy).toHaveCSS('background-color', await tokenColor(page, '--ads-color-primary-solid'));
    await expect(happy).toHaveCSS('color', 'rgb(255, 255, 255)');
    const sad = page.getByTestId('sad');
    await sad.hover();
    await expect(sad).toHaveCSS('color', await tokenColor(page, '--ads-color-primary-text'));
  });

  test('C1: Space and Enter toggle from the keyboard, with a focus ring', async ({ page }) => {
    const happy = page.getByTestId('happy');
    await page.getByTestId('long').locator('.ads-tag-close').focus();
    await page.keyboard.press('Tab');
    await expect(happy).toBeFocused();
    await expect(happy).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Space');
    await expect(happy).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Enter');
    await expect(happy).toHaveAttribute('aria-pressed', 'false');
  });

  test('G1: the group keeps the order of its options', async ({ page }) => {
    const group = page.getByRole('group', { name: 'Categories' });
    await group.getByRole('button', { name: 'Music' }).click();
    await group.getByRole('button', { name: 'Movies' }).click();
    await expect(page.getByTestId('group-value')).toHaveText('["Movies","Books","Music"]');
  });
});

test.describe('Tag: touch', () => {
  test.use({ hasTouch: true });
  test.beforeEach(async ({ page }) => open(page));

  test('Touch: a tap on the cross closes, a tap on a CheckableTag toggles', async ({ page }) => {
    await page.getByTestId('closable').locator('.ads-tag-close').tap();
    await expect(page.getByTestId('closes')).toHaveText('1');
    await page.getByTestId('happy').tap();
    await expect(page.getByTestId('happy')).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('Tag: the dark theme', () => {
  test.beforeEach(async ({ page }) => {
    await open(page);
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  });

  test('T2: the dark palette of Ant Design for a preset, white on the red full fill', async ({ page }) => {
    await expect(page.getByTestId('red')).toHaveCSS('background-color', 'rgb(42, 18, 21)');
    await expect(page.getByTestId('red')).toHaveCSS('color', 'rgb(232, 71, 73)');
    await expect(page.getByTestId('red-solid')).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(page.getByTestId('plain')).toHaveCSS('background-color', 'rgb(39, 39, 39)');
  });
});
