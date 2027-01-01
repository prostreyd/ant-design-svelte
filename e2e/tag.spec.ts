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

/** What is painted for a computed color, whatever the form the browser writes it in: red, green, blue, and the alpha in hundredths. */
const painted = async (locator: Locator, property: string): Promise<number[]> =>
  locator.evaluate((element, prop) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d')!;
    const read = (color: string) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data];
    };
    const value = getComputedStyle(element).getPropertyValue(prop);
    // The alpha is read from the text: eight bits of a light fill lose the color under it.
    const alpha = Number(/[/,]\s*([\d.]+)\)$/.exec(/^rgb\(/.test(value) ? '' : value)?.[1] ?? 1);
    const opaque = value.startsWith('rgba') ? value.replace(/^rgba(.*),[^,]*$/, 'rgb$1)') : value.replace(/\s*\/[^/]*$/, ')');
    return [...read(opaque).slice(0, 3), Math.round(alpha * 100)];
  }, property);

/** The contrast of the text and the fill of a tag, as they are painted. */
const paintedContrast = async (tag: Locator): Promise<number> => {
  const [text, fill] = [await painted(tag, 'color'), await painted(tag, 'background-color')];
  return contrast(`rgb(${text.slice(0, 3).join(', ')})`, `rgb(${fill.slice(0, 3).join(', ')})`);
};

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

  test('T2: a CSS color: a tenth of it as the light fill, black or white on the full fill', async ({ page }) => {
    // hsl(20, 100%, 50%) is rgb(255, 85, 0), the #f50 of the Ant Design demo.
    await expect.poll(() => painted(page.getByTestId('custom'), 'background-color')).toEqual([255, 85, 0, 10]);
    await expect(page.getByTestId('custom')).toHaveCSS('color', 'rgb(255, 85, 0)');
    await expect(page.getByTestId('custom-solid')).toHaveCSS('background-color', 'rgb(255, 85, 0)');
    await expect.poll(() => painted(page.getByTestId('custom-solid'), 'color')).toEqual([0, 0, 0, 100]);
    await expect.poll(() => painted(page.getByTestId('custom-dark-solid'), 'color')).toEqual([255, 255, 255, 100]);
    // The cross of a colored tag is in the color of its text.
    await expect.poll(() => painted(page.getByTestId('custom-dark-solid').locator('.ads-tag-close'), 'color')).toEqual([255, 255, 255, 100]);
  });

  for (const theme of ['light', 'dark']) {
    test(`T2: the text on a full fill of oklch() and color-mix() can be read, 4.5:1 at least (${theme})`, async ({ page }) => {
      await page.evaluate((name) => document.documentElement.setAttribute('data-theme', name), theme);
      for (const [name, text] of [['oklch-light', 0], ['oklch-dark', 255], ['mix', 0]] as const) {
        await expect.poll(() => painted(page.getByTestId(name), 'color'), name).toEqual([text, text, text, 100]);
        expect(await paintedContrast(page.getByTestId(name)), name).toBeGreaterThanOrEqual(4.5);
      }
      expect(await painted(page.getByTestId('oklch-filled'), 'background-color')).toEqual([...(await painted(page.getByTestId('oklch-filled'), 'color')).slice(0, 3), 10]);
    });
  }

  test('T2: black or white reaches 4.5:1 on every color, those no screen can show too', async ({ page }) => {
    const unread = await page.getByTestId('custom-dark-solid').evaluate((tag: HTMLElement) => {
      const formula = tag.style.getPropertyValue('--_solid-color');
      const own = tag.style.getPropertyValue('--_color');
      // The first ones stand on the very edge, where black and white contrast equally: there the formula could give gray.
      const colors = ['#138568', '#4a7aa0', '#83735f', '#6d739c', '#c921cd'];
      const steps = [0, 32, 64, 96, 128, 160, 192, 224, 255];
      for (const r of steps) for (const g of steps) for (const b of steps) colors.push(`rgb(${r}, ${g}, ${b})`);
      for (let l = 0.3; l < 1; l += 0.05) for (let hue = 0; hue < 360; hue += 10) colors.push(`oklch(${l.toFixed(2)} 0.37 ${hue})`);
      const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
      const probe = document.body.appendChild(document.createElement('span'));
      const luminance = (color: string) => {
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const bad: string[] = formula.includes(own) ? [] : ['the formula does not name the color'];
      for (const color of colors) {
        probe.style.color = formula.replaceAll(own, color);
        const chosen = getComputedStyle(probe).color;
        if (!/^color\(srgb-linear (0 0 0|1 1 1)\)$/.test(chosen)) bad.push(`${color}: ${chosen}`);
        const [fill, text] = [luminance(color), luminance(chosen)];
        const ratio = (Math.max(fill, text) + 0.05) / (Math.min(fill, text) + 0.05);
        if (ratio < 4.5) bad.push(`${color}: ${ratio.toFixed(2)}`);
      }
      probe.remove();
      return bad;
    });
    expect(unread).toEqual([]);
  });

  test('T2: a browser without relative colors measures the color: black or white at once, with no fade on the way', async ({ page }) => {
    await page.addInitScript(() => {
      const supports = CSS.supports.bind(CSS) as (...query: string[]) => boolean;
      CSS.supports = (...query: string[]) => !query.some((part) => part.includes('from')) && supports(...query);
    });
    await page.reload();
    await expect(page.getByTestId('custom')).toHaveCSS('background-color', 'rgba(255, 85, 0, 0.1)');
    await expect(page.getByTestId('custom-solid')).toHaveCSS('color', 'rgb(0, 0, 0)');
    await expect(page.getByTestId('custom-dark-solid')).toHaveCSS('color', 'rgb(255, 255, 255)');
    for (const id of ['custom', 'custom-solid', 'custom-dark-solid']) await expect(page.getByTestId(id)).toHaveCSS('transition-property', 'none');
    await expect(page.getByTestId('plain')).toHaveCSS('transition-property', 'background-color, border-color, color');
  });

  test('T2: a var() color follows a theme set on the block around the tag, back and forth', async ({ page }) => {
    const [solid, filled] = [page.getByTestId('brand'), page.getByTestId('brand-filled')];
    for (const [fill, text] of [[[26, 26, 110], 255], [[255, 229, 143], 0], [[26, 26, 110], 255]] as const) {
      await expect.poll(() => painted(solid, 'background-color')).toEqual([...fill, 100]);
      await expect.poll(() => painted(solid, 'color')).toEqual([text, text, text, 100]);
      await expect.poll(() => painted(solid.locator('.ads-tag-close'), 'color')).toEqual([text, text, text, 100]);
      await expect.poll(() => painted(filled, 'background-color')).toEqual([...fill, 10]);
      await page.getByTestId('brand-theme').click();
    }
  });

  test('C1: the border of a full fill changes together with the fill, never ahead of it', async ({ page }) => {
    const moments = await page.getByTestId('brand').evaluate(async (tag) => {
      const seen: string[][] = [];
      const read = () => seen.push([getComputedStyle(tag).borderTopColor, getComputedStyle(tag).backgroundColor]);
      read();
      (document.querySelector('[data-testid="brand-theme"]') as HTMLElement).click();
      await Promise.resolve();
      read();
      for (let i = 0; i < 5; i++) {
        await new Promise(requestAnimationFrame);
        read();
      }
      return seen;
    });
    for (const [border, fill] of moments) expect(border).toBe(fill);
    await expect(page.getByTestId('brand')).toHaveCSS('border-top-color', 'rgb(255, 229, 143)');
    await expect(page.getByTestId('brand')).toHaveCSS('background-color', 'rgb(255, 229, 143)');
  });

  test('C1: the fill and the text of a tag change smoothly, and at once with less motion', async ({ page }) => {
    for (const id of ['plain', 'happy']) await expect(page.getByTestId(id)).toHaveCSS('transition-duration', /^0\.2s(, 0\.2s)*$/);
    await expect(page.getByTestId('plain')).toHaveCSS('transition-property', 'background-color, border-color, color');
    await expect(page.getByTestId('happy')).toHaveCSS('transition-property', 'background-color, color');
    await expect(page.getByTestId('closable').locator('.ads-tag-close')).toHaveCSS('transition-duration', '0.2s');
    // The cross that takes the color of the text has no transition of its own: WebKit ran it after that of the text.
    await expect(page.getByTestId('custom-dark-solid').locator('.ads-tag-close')).toHaveCSS('transition-property', 'none');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const id of ['plain', 'happy']) await expect(page.getByTestId(id)).toHaveCSS('transition-property', 'none');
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

  test('Q8: beside a word in a row that does not wrap, `min-width: 0` keeps the tag and its cross inside', async ({ page }) => {
    const row = await rect(page.getByTestId('row'));
    const tag = await rect(page.getByTestId('row-long'));
    const close = await rect(page.getByTestId('row-long').locator('.ads-tag-close'));
    expect(tag.x + tag.w).toBeLessThanOrEqual(row.x + row.w);
    expect(close.x + close.w).toBeLessThan(tag.x + tag.w);
    expect(close.w).toBeCloseTo(10, 0);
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
