import { expect, test, type Locator, type Page } from '@playwright/test';

// Skeleton in a real browser (specs/skeleton.md): the geometry measured on the Ant Design demo, the shapes next to the real
// controls they stand for, the light in both directions of the text, a narrow container.
// The `SkeletonLab` page (e2e/fixtures/SkeletonLab.svelte) holds fixed scenes.

const open = async (page: Page) => {
  await page.goto('/#skeleton');
  await expect(page.getByTestId('basic')).toBeVisible();
};

const rect = (locator: Locator) =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  });

const SIZES = [['large', 40], ['medium', 32], ['small', 24]] as const;

test.describe('Skeleton: the look', () => {
  test.beforeEach(async ({ page }) => open(page));

  test('B2, B3: title and lines', async ({ page }) => {
    const root = await rect(page.getByTestId('basic'));
    expect([root.w, root.h]).toEqual([600, 120]);
    const title = await rect(page.getByTestId('basic').locator('.ads-skeleton-title'));
    expect([title.w, title.h, title.y - root.y]).toEqual([228, 16, 0]);
    const lines = page.getByTestId('basic').locator('.ads-skeleton-line');
    for (const [index, width] of [600, 600, 366].entries()) {
      const line = await rect(lines.nth(index));
      expect(line.w).toBeCloseTo(width, 0);
      expect([line.h, line.y - root.y]).toEqual([16, 40 + index * 32]);
    }
  });

  test('B2: beside an avatar', async ({ page }) => {
    const root = await rect(page.getByTestId('avatar'));
    const part = (name: string) => rect(page.getByTestId('avatar').locator(`.ads-skeleton-${name}`).first());
    const avatar = await part('avatar');
    expect([avatar.w, avatar.h, avatar.x - root.x, avatar.y - root.y]).toEqual([40, 40, 0, 0]);
    const title = await part('title');
    expect([title.x - root.x, title.y - root.y, title.w]).toEqual([56, 12, 272]);
    expect((await part('line')).y - root.y).toBe(56);
    expect(root.h).toBe(168);
  });

  test('a square avatar of 64 px with the corner of the controls; round ends', async ({ page }) => {
    const avatar = page.getByTestId('big').locator('.ads-skeleton-avatar');
    expect(await rect(avatar)).toMatchObject({ w: 64, h: 64 });
    await expect(avatar).toHaveCSS('border-top-left-radius', '6px');
    const radius = await page.getByTestId('big').locator('.ads-skeleton-title').evaluate((one) => parseFloat(getComputedStyle(one).borderTopLeftRadius));
    expect(radius).toBeGreaterThanOrEqual(8);
  });

  for (const [size, height] of SIZES) {
    test(`B7: ${size}: a shape is as high as the real control, has its corners and takes the same line`, async ({ page }) => {
      for (const kind of ['button', 'circle', 'input']) {
        const shape = page.getByTestId(`shape-${kind}-${size}`);
        const real = page.getByTestId(`real-${kind}-${size}`);
        expect((await rect(shape)).h, `${kind}: the line`).toBeCloseTo((await rect(real)).h, 1);
        const [drawn, control] = [shape.locator('> *'), real.locator('> *')];
        expect((await rect(drawn)).h, kind).toBe(height);
        expect((await rect(control)).h, kind).toBe(height);
        const corner = (one: Locator) => one.evaluate((element) => getComputedStyle(element).borderTopLeftRadius);
        expect(await corner(drawn), kind).toBe(await corner(control));
      }
      const width = async (kind: string) => (await rect(page.getByTestId(`shape-${kind}-${size}`).locator('> *'))).w;
      expect([await width('button'), await width('circle'), await width('input'), await width('avatar')]).toEqual([height * 2, height, height * 5, height]);
      expect((await rect(page.getByTestId(`real-circle-${size}`).locator('> *'))).w).toBe(height);
    });
  }

  test('B7: block, a square, an own width, the picture and the box', async ({ page }) => {
    const size = async (id: string) => {
      const { w, h } = await rect(page.getByTestId(id));
      return [w, h];
    };
    expect(await size('block')).toEqual([600, 32]);
    expect(await size('block-square')).toEqual([32, 32]);
    expect(await size('block-input')).toEqual([600, 32]);
    expect(await size('own-width')).toEqual([300, 32]);
    expect(await size('image')).toEqual([96, 96]);
    expect(await size('node')).toEqual([160, 96]);
    const box = await rect(page.getByTestId('node'));
    const word = await rect(page.getByTestId('node').locator('b'));
    expect((word.x + word.right) / 2).toBeCloseTo((box.x + box.right) / 2, 0);
    expect((word.y + word.bottom) / 2).toBeCloseTo((box.y + box.bottom) / 2, 0);
  });

  test('B2, B7: nothing is wider than a container of 80 px', async ({ page }) => {
    const box = await rect(page.getByTestId('narrow'));
    for (const id of ['narrow-skeleton', 'narrow-input', 'narrow-image']) expect((await rect(page.getByTestId(id))).w, id).toBeLessThanOrEqual(box.w);
    const inside = await page.getByTestId('narrow').locator('.ads-skeleton-shape').evaluateAll((all) => Math.max(...all.map((one) => one.getBoundingClientRect().right)));
    expect(inside).toBeLessThanOrEqual(box.right);
  });

  // Found in the second check in three views: in a row the shapes were squeezed, a circle into an oval, and in a low
  // column into nothing.
  test('B7: a shape keeps its size in a crowded row and column; a block shares the row', async ({ page }) => {
    const sizes = (id: string) =>
      page.getByTestId(id).locator('> .ads-skeleton-shape').evaluateAll((all) =>
        all.map((one) => [Math.round(one.getBoundingClientRect().width), Math.round(one.getBoundingClientRect().height)])
      );
    await page.setViewportSize({ width: 700, height: 800 });
    expect(await sizes('flex-row')).toEqual([[40, 40], [32, 32], [64, 32], [160, 32], [96, 96], [96, 96]]);
    const width = (await rect(page.getByTestId('flex-block'))).w;
    expect(await sizes('flex-block')).toEqual([[32, 32], [Math.round(width - 32 - 64 - 24), 32], [64, 32]]);
    expect(await sizes('flex-column')).toEqual([[64, 64], [64, 32], [Math.round(width), 32], [160, 32]]);
  });

  for (const viewport of [320, 1280]) {
    test(`B7: at ${viewport} px a shape in a line of text leaves the words where the real control has them`, async ({ page }) => {
      await page.setViewportSize({ width: viewport, height: 800 });
      const line = (id: string) =>
        page.getByTestId(id).evaluate((element) => {
          const range = document.createRange();
          range.selectNodeContents([...element.childNodes].find((node) => node.nodeType === 3 && node.textContent!.trim())!);
          const own = element.getBoundingClientRect();
          return { words: range.getBoundingClientRect().top - own.top, height: own.height };
        });
      for (const [size] of SIZES) {
        for (const [shape, real] of [['shape', 'button'], ['field', 'input']]) {
          const [drawn, control] = [await line(`words-${shape}-${size}`), await line(`words-${real}-${size}`)];
          expect(Math.abs(drawn.words - control.words), `${real} ${size}: the words`).toBeLessThan(1);
          expect(Math.abs(drawn.height - control.height), `${real} ${size}: the line`).toBeLessThan(1);
        }
      }
    });
  }

  test('a shape made very low does not make its container scroll', async ({ page }) => {
    const low = page.getByTestId('low-shapes').locator('> div');
    await expect(low).toHaveCount(4);
    const inner = await low.evaluateAll((all) => all.map((one) => [one.clientHeight, one.scrollHeight]));
    expect(inner).toEqual([[8, 8], [8, 8], [8, 8], [8, 8]]);
  });

  test('what a SkeletonNode holds stays inside it', async ({ page }) => {
    for (const id of ['node-long', 'node-large']) {
      expect(await rect(page.getByTestId(id)), id).toMatchObject({ w: 96, h: 96 });
      await expect(page.getByTestId(id)).toHaveCSS('overflow-x', 'hidden');
    }
  });

  test('an avatar larger than the screen does not push anything past its box', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    const box = await rect(page.getByTestId('avatar-huge'));
    const right = await page.getByTestId('avatar-huge').locator('*').evaluateAll((all) => Math.max(...all.map((one) => one.getBoundingClientRect().right)));
    expect(right).toBeLessThanOrEqual(box.right + 0.5);
  });

  test('right to left: the avatar stands on the right', async ({ page }) => {
    const root = await rect(page.getByTestId('rtl'));
    expect((await rect(page.getByTestId('rtl').locator('.ads-skeleton-avatar'))).right).toBe(root.right);
    const title = await rect(page.getByTestId('rtl').locator('.ads-skeleton-title'));
    expect(title.right).toBe(root.right - 56);
  });

  test('B1: the content takes the place of the skeleton', async ({ page }) => {
    await expect(page.getByTestId('content')).toHaveCount(0);
    await page.getByRole('button', { name: 'toggle' }).click();
    await expect(page.getByTestId('content')).toBeVisible();
  });
});

test.describe('Skeleton: the light', () => {
  /** Where the light stands at a part of its way, in percent: -100 is before the left side, 200 after the right one. */
  const light = (locator: Locator, part: number) =>
    locator.evaluate((element, at) => {
      const animation = element.getAnimations()[0]!;
      animation.pause();
      animation.currentTime = Number(animation.effect!.getComputedTiming().duration) * at;
      return parseFloat(getComputedStyle(element).backgroundPosition);
    }, part);

  test('B8: it goes towards the end of the line, in 1.4 s, and nothing changes size', async ({ page }) => {
    await open(page);
    const title = (id: string) => page.getByTestId(id).locator('.ads-skeleton-title');
    await expect(title('big')).toHaveCSS('animation-duration', '1.4s');
    const before = await rect(title('big'));
    for (const [id, way] of [['big', 1], ['rtl', -1], ['ltr-in-rtl', 1]] as const) {
      const [start, end] = [await light(title(id), 0.1), await light(title(id), 0.9)];
      expect(Math.sign(end - start), id).toBe(way);
    }
    expect(await rect(title('big'))).toEqual(before);
  });

  test('B8: without active nothing moves', async ({ page }) => {
    await open(page);
    expect(await page.getByTestId('basic').locator('.ads-skeleton-title').evaluate((one) => one.getAnimations().length)).toBe(0);
  });

  test('B9: with reduced motion the light is off and the fill stays', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page);
    const title = page.getByTestId('big').locator('.ads-skeleton-title');
    await expect(title).toHaveCSS('animation-name', 'none');
    await expect(title).toHaveCSS('background-image', 'none');
    await expect(title).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.06)');
  });
});
