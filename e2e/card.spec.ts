import { expect, test, type Locator, type Page } from '@playwright/test';

// Card in a real browser (specs/card.md): the sizes, the corners, long texts, cells, hovering, the tabs of the header.
// The `CardLab` page (e2e/fixtures/CardLab.svelte) holds fixed scenes.

const box = (locator: Locator) =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  });
const part = (root: Locator, name: string) => root.locator(`.ads-card-${name}`).first();
const corners = (locator: Locator) =>
  locator.evaluate((element) => {
    const s = getComputedStyle(element);
    return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].map((each) => parseFloat(each));
  });

/** The color of one pixel of the screen: what is really seen, also when something lies over the element. */
const pixel = async (page: Page, x: number, y: number) => {
  const picture = await page.screenshot({ clip: { x: Math.floor(x), y: Math.floor(y), width: 1, height: 1 } });
  return page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const context = document.createElement('canvas').getContext('2d')!;
    context.drawImage(image, 0, 0);
    return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)].join();
  }, picture.toString('base64'));
};
/** Where the text itself stands, not its box. */
const textBox = (locator: Locator) =>
  locator.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const r = range.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  });

test.beforeEach(async ({ page }) => {
  await page.goto('/#card');
  await expect(page.getByTestId('rtl')).toBeVisible();
});

test.describe('Card: B1 the sizes', () => {
  for (const [scene, header, font, inline, body] of [
    ['basic', 56, '16px', 24, '24px'],
    ['small', 38, '14px', 12, '12px'],
    ['inner', 56, '16px', 24, '16px 24px']
  ] as const) {
    test(scene, async ({ page }) => {
      const root = page.getByTestId(scene);
      expect((await box(part(root, 'header'))).h).toBeCloseTo(header, 0);
      await expect(part(root, 'title')).toHaveCSS('font-size', font);
      await expect(part(root, 'title')).toHaveCSS('font-weight', '600');
      expect((await box(part(root, 'title'))).x - (await box(root)).x).toBeCloseTo(inline + 1, 0);
      await expect(part(root, 'body')).toHaveCSS('padding', body);
      await expect(root).toHaveCSS('border-top-left-radius', '8px');
    });
  }

  test('a button in the corner does not change the height of the header; a card with only a header has one line under it', async ({ page }) => {
    expect((await box(part(page.getByTestId('button'), 'header'))).h).toBeCloseTo(56, 0);
    expect((await box(page.getByTestId('header-only'))).h).toBeCloseTo(58, 0);
    await expect(part(page.getByTestId('header-only'), 'header')).toHaveCSS('border-bottom-width', '0px');
  });

  test('the looks: a gray header of an inner card, the shadow of a borderless one, round corners of the header', async ({ page }) => {
    await expect(part(page.getByTestId('inner'), 'header')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.02)');
    expect(await corners(part(page.getByTestId('inner'), 'header'))).toEqual([7, 7, 0, 0]);
    await expect(page.getByTestId('borderless')).not.toHaveCSS('box-shadow', 'none');
    await expect(page.getByTestId('borderless')).toHaveCSS('border-top-width', '0px');
    await expect(page.getByTestId('basic')).toHaveCSS('box-shadow', 'none');
  });

  test('CardMeta: the texts, and the first line level with the padding', async ({ page }) => {
    const root = page.getByTestId('full');
    await expect(part(root, 'meta-title')).toHaveCSS('font-weight', '600');
    await expect(part(root, 'meta-title')).toHaveCSS('font-size', '16px');
    await expect(part(root, 'meta-description')).toHaveCSS('color', 'rgb(107, 107, 107)');
    expect((await box(part(root, 'meta-title'))).y - (await box(part(root, 'body'))).y).toBeCloseTo(20, 0);
  });

  test('CardMeta: 16 px to the text, the title is level with the avatar', async ({ page }) => {
    const root = page.getByTestId('meta');
    const avatar = await box(part(root, 'meta-avatar'));
    expect((await box(part(root, 'meta-title'))).x - avatar.right).toBeCloseTo(16, 0);
    expect((await box(part(root, 'meta-description'))).y - (await box(part(root, 'meta-title'))).bottom).toBeCloseTo(8, 0);
  });
});

test.describe('Card: B2 and B3 the header', () => {
  test('only a corner: at the end', async ({ page }) => {
    const root = page.getByTestId('extra-only');
    expect((await box(root)).right - (await box(part(root, 'extra'))).right).toBeCloseTo(25, 0);
  });

  test('a long title keeps to one line, a long corner wraps; both stay in the card', async ({ page }) => {
    const cut = await part(page.getByTestId('long'), 'title').evaluate((element) => element.scrollWidth > element.clientWidth);
    expect(cut).toBe(true);
    await expect(part(page.getByTestId('long'), 'title')).toHaveCSS('text-overflow', 'ellipsis');
    expect((await box(part(page.getByTestId('long'), 'header'))).h).toBeCloseTo(56, 0);
    const root = page.getByTestId('long-both');
    const [title, extra, header, whole] = [await box(part(root, 'title')), await box(part(root, 'extra')), await box(part(root, 'header')), await box(root)];
    expect(title.w).toBeGreaterThan(90);
    expect(extra.x).toBeGreaterThanOrEqual(title.right);
    expect(extra.right).toBeLessThanOrEqual(whole.right - 24);
    expect(extra.h).toBeGreaterThan(40);
    expect(extra.bottom).toBeLessThanOrEqual(header.bottom);
  });

  test('a heading takes the look of the title, a field keeps its own', async ({ page }) => {
    const heading = page.getByTestId('heading').getByRole('heading');
    await expect(heading).toHaveCSS('font-size', '16px');
    await expect(heading).toHaveCSS('margin-top', '0px');
    expect((await box(part(page.getByTestId('heading'), 'header'))).h).toBeCloseTo(56, 0);
    expect((await box(page.getByTestId('field').getByRole('textbox'))).w).toBeGreaterThan(200);
  });

  test('a heading of two lines does not touch the lines of the header', async ({ page }) => {
    const root = page.getByTestId('heading');
    await root.getByRole('heading').evaluate((element) => (element.textContent = 'A heading that takes two lines of this card'));
    const [heading, header] = [await box(root.getByRole('heading')), await box(part(root, 'header'))];
    expect(heading.h).toBeGreaterThan(40);
    expect(heading.y - header.y).toBeGreaterThanOrEqual(8);
    expect(header.bottom - heading.bottom).toBeGreaterThanOrEqual(8);
  });
});

test.describe('Card: B4 the picture', () => {
  test('from edge to edge, round only at the corners it touches', async ({ page }) => {
    const full = page.getByTestId('full');
    const [card, cover] = [await box(full), await box(part(full, 'cover'))];
    expect([cover.x - card.x, cover.y - card.y, card.right - cover.right].map(Math.round)).toEqual([0, 0, 0]);
    expect((await box(full.getByRole('img'))).h).toBeCloseTo(150, 0);
    expect(await corners(part(full, 'cover'))).toEqual([8, 8, 0, 0]);
    expect(await corners(part(page.getByTestId('cover-header'), 'cover'))).toEqual([0, 0, 0, 0]);
    expect(await corners(part(page.getByTestId('cover-only'), 'cover'))).toEqual([8, 8, 8, 8]);
    await expect(part(page.getByTestId('cover-only'), 'cover')).toHaveCSS('overflow-x', 'hidden');
    expect((await box(page.getByTestId('cover-only'))).h).toBeCloseTo(40, 0);
  });

  test('a hidden picture stays hidden', async ({ page }) => {
    await expect(page.getByTestId('cover-hidden').getByAltText('Hidden')).toBeHidden();
    expect((await box(page.getByTestId('cover-hidden'))).h).toBeCloseTo(30, 0);
  });

  test('the ring of a link around it stays inside and whole', async ({ page }) => {
    const link = page.getByTestId('cover-anchor');
    await link.evaluate((element) => element.focus({ focusVisible: true } as FocusOptions));
    const ring = await link.evaluate((element) => {
      const s = getComputedStyle(element, '::after');
      return [s.outlineStyle, s.outlineWidth, s.outlineOffset, s.top, s.left];
    });
    expect(ring).toEqual(['solid', '2px', '-2px', '0px', '0px']);
  });
});

test.describe('Card: B5 and B6 the body and the actions', () => {
  test('a stretched card has its actions at the bottom', async ({ page }) => {
    const root = page.getByTestId('stretched');
    expect((await box(root)).bottom - (await box(part(root, 'actions'))).bottom).toBeCloseTo(1, 0);
  });

  test('a body with overflow scrolls, and the actions stay in the card', async ({ page }) => {
    const root = page.getByTestId('scrolled');
    expect(await part(root, 'body').evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
    expect((await box(part(root, 'actions'))).bottom).toBeLessThanOrEqual((await box(root)).bottom);
  });

  test('cells of equal width, the texts in the middle', async ({ page }) => {
    const cells = await page.getByTestId('full').locator('.ads-card-action').evaluateAll((items) => items.map((item) => item.getBoundingClientRect().width));
    expect(Math.max(...cells) - Math.min(...cells)).toBeLessThan(0.1);
    // "Text" beside a button of 32 px: in the middle of its cell, in both directions.
    const [text, cell] = [await textBox(page.getByTestId('full').locator('.ads-card-action-content').nth(2)), await box(page.getByTestId('full').locator('.ads-card-action').nth(2))];
    expect(Math.abs(text.y + text.h / 2 - (cell.y + cell.h / 2))).toBeLessThan(1.5);
    expect(Math.abs(text.x + text.w / 2 - (cell.x + cell.w / 2))).toBeLessThan(1.5);
  });

  test('the row: gray texts, no list marks, no line before the first cell', async ({ page }) => {
    const row = part(page.getByTestId('full'), 'actions');
    await expect(row).toHaveCSS('list-style-type', 'none');
    const first = row.locator('.ads-card-action').first();
    await expect(first).toHaveCSS('color', 'rgb(107, 107, 107)');
    // The line of the first cell lies past the row, which cuts it off.
    expect((await box(first)).x - (await box(row)).x).toBeCloseTo(-1, 0);
    await expect(row).toHaveCSS('overflow-x', 'hidden');
  });

  test('many actions take more rows and stay in the card', async ({ page }) => {
    const root = page.getByTestId('many');
    const card = await box(root);
    for (const button of await root.getByRole('button').all()) {
      const r = await box(button);
      expect(r.x).toBeGreaterThan(card.x);
      expect(r.right).toBeLessThan(card.right);
    }
  });

  test('the text of an action takes the primary color under a mouse, a link too', async ({ page }) => {
    const link = page.getByTestId('full').getByRole('link');
    await expect(link).toHaveCSS('text-decoration-line', 'none');
    const before = await link.evaluate((element) => getComputedStyle(element).color);
    await link.hover();
    await expect(link).not.toHaveCSS('color', before);
  });
});

test.describe('Card: B7 loading', () => {
  test('the header, the picture and the actions do not move sideways, and the body is a skeleton', async ({ page }) => {
    const root = page.getByTestId('loading');
    // From the card: the press scrolls the page.
    const at = async () => {
      const card = await box(root);
      return (await Promise.all(['header', 'cover'].map((name) => box(part(root, name))))).map((r) => [r.x - card.x, r.y - card.y, r.w, r.h].map(Math.round));
    };
    const before = await at();
    expect((await box(root.locator('.ads-skeleton'))).h).toBeCloseTo(112, 0);
    await page.getByRole('button', { name: 'toggle loading' }).click();
    await expect(root.locator('.ads-skeleton')).toHaveCount(0);
    expect(await at()).toEqual(before);
    expect((await box(root)).w).toBe(300);
  });
});

// Found in the second check: the lines are as wide as the card, and a card as wide as its content had none to take a width from.
test.describe('Card: B7 loading in a layout that asks for a width', () => {
  test('in a flex row the lines are seen, and a narrow row still holds the card', async ({ page }) => {
    const line = page.getByTestId('loading-row').locator('.ads-skeleton-line').first();
    expect((await box(line)).w).toBeCloseTo(200, 0);
    const narrow = page.getByTestId('loading-narrow');
    expect((await box(narrow.locator('.ads-card'))).w).toBeCloseTo(120, 0);
    expect((await box(narrow.locator('.ads-skeleton-line').first())).w).toBeCloseTo(94, 0);
    // In a card with a width of its own they fill it.
    const own = page.getByTestId('loading');
    expect((await box(own.locator('.ads-skeleton-line').first())).w).toBeCloseTo(250, 0);
  });
});

test.describe('Card: B8 hoverable', () => {
  for (const theme of ['', '?dark']) {
    test(`a raised card is seen: ${theme || 'light'}`, async ({ page }) => {
      await page.goto(`/${theme}#card`);
      const root = page.getByTestId('hover');
      await expect(root).toHaveCSS('box-shadow', 'none');
      await expect(root).toHaveCSS('cursor', 'pointer');
      const size = await box(root);
      await root.hover();
      await expect(root).not.toHaveCSS('box-shadow', 'none');
      await expect(root).toHaveCSS('border-top-color', theme ? 'rgb(107, 107, 107)' : 'rgba(0, 0, 0, 0)');
      expect(await box(root)).toEqual(size);
      const borderless = page.getByTestId('hover-borderless');
      await borderless.hover();
      if (theme) await expect(borderless).toHaveCSS('box-shadow', /rgb\(107, 107, 107\) 0px 0px 0px 1px/);
    });
  }

  test('an inner card in a hoverable one is not raised itself', async ({ page }) => {
    await page.getByTestId('inner').hover();
    await expect(page.getByTestId('outer')).not.toHaveCSS('box-shadow', 'none');
    await expect(page.getByTestId('inner')).toHaveCSS('box-shadow', 'none');
  });
});

test.describe('Card: B9 the tabs', () => {
  test('the line of the bar is the line of the header; the sizes', async ({ page }) => {
    for (const [scene, height] of [['tabs-alone', 56], ['tabs-small', 68]] as const) {
      const root = page.getByTestId(scene);
      const header = await box(part(root, 'header'));
      expect(header.h).toBeCloseTo(height, 0);
      const strip = await box(root.locator('.ads-tabs-indicator'));
      expect(strip.bottom).toBeCloseTo(header.bottom, 0);
      await expect(root.locator('.ads-tabs-header')).toHaveCSS('border-bottom-width', '0px');
    }
  });

  test('a press changes the content; the body is a Tab stop with a ring', async ({ page }) => {
    const root = page.getByTestId('tabs');
    await root.getByRole('tab', { name: 'Application' }).click();
    const panel = root.getByRole('tabpanel', { name: 'Application' });
    await expect(panel).toHaveText('content b');
    await panel.evaluate((element) => element.focus({ focusVisible: true } as FocusOptions));
    await expect(panel).toHaveCSS('outline-style', 'solid');
  });

  test('closable tabs: the last one is closed, "+" stays with the focus and adds a tab', async ({ page }) => {
    const root = page.getByTestId('files');
    for (const left of [1, 0]) {
      await root.getByRole('tab', { selected: true }).focus();
      await page.keyboard.press('Delete');
      await expect(root.getByRole('tab')).toHaveCount(left);
    }
    await expect(root.getByRole('tabpanel')).toHaveCount(0);
    const add = root.getByRole('button', { name: 'Add tab' });
    await expect(add).toBeFocused();
    expect((await box(part(root, 'header'))).h).toBeGreaterThan(56);
    await page.keyboard.press('Enter');
    await expect(root.getByRole('tab', { name: 'New' })).toHaveAttribute('aria-selected', 'true');
    await expect(root.getByRole('tabpanel', { name: 'New' })).toHaveText('content');
  });

  // By the pixels: a ring under a cell or under the actions has the right computed style too.
  for (const scene of ['cells-filled', 'tabs-actions']) {
    test(`the ring of the body is seen on its four sides: ${scene}`, async ({ page }) => {
      const body = part(page.getByTestId(scene), 'body');
      await body.evaluate((element) => {
        element.scrollIntoView({ block: 'center' });
        element.focus({ focusVisible: true } as FocusOptions);
      });
      const r = await box(body);
      const [x, y] = [r.x + r.w * 0.8, r.y + r.h / 2];
      const colors: string[] = [];
      for (const [left, top] of [[x, r.y - 1], [x, r.bottom + 1], [r.x - 1, y], [r.right + 1, y]] as const) colors.push(await pixel(page, left, top));
      expect(colors).toEqual(Array(4).fill('22,119,255'));
    });
  }

  test('the tabs are not bold like the title', async ({ page }) => {
    await expect(page.getByTestId('tabs').getByRole('tab').first()).toHaveCSS('font-weight', '400');
  });
});

test.describe('Card: B10 the cells', () => {
  test('no padding in the body, three in a row to the edge, round corners', async ({ page }) => {
    const root = page.getByTestId('cells');
    const body = await box(part(root, 'body'));
    const cells = root.locator('.ads-card-grid');
    const [first, third, fourth] = [await box(cells.nth(0)), await box(cells.nth(2)), await box(cells.nth(3))];
    expect(first.x).toBeCloseTo(body.x, 0);
    expect(third.right).toBeCloseTo(body.right, 0);
    expect(third.y).toBe(first.y);
    expect(fourth.y).toBeCloseTo(first.bottom, 0);
    expect(await corners(part(root, 'body'))).toEqual([0, 0, 7, 7]);
    expect(await corners(part(page.getByTestId('cells-plain'), 'body'))).toEqual([7, 7, 7, 7]);
  });

  test('in a high card the cells fill the body, with no second line over the actions', async ({ page }) => {
    const root = page.getByTestId('cells-high');
    const last = await box(root.locator('.ads-card-grid').last());
    expect(last.bottom).toBeCloseTo((await box(part(root, 'actions'))).y, 0);
  });

  test('the lines: one pixel between two cells and under them, none at the edge of the card', async ({ page }) => {
    const root = page.getByTestId('cells-plain');
    await root.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    const [first, card] = [await box(root.locator('.ads-card-grid').first()), await box(root)];
    const [x, y, right, bottom] = [first.x + 8, first.y + 12, Math.round(first.right), Math.round(first.bottom)];
    const [line, white] = ['240,240,240', '255,255,255'];
    expect([await pixel(page, right - 1, y), await pixel(page, right, y), await pixel(page, right + 1, y)]).toEqual([white, line, white]);
    expect([await pixel(page, x, bottom - 1), await pixel(page, x, bottom), await pixel(page, x, bottom + 1)]).toEqual([white, line, white]);
    // At the end of the card there is its border alone.
    expect([await pixel(page, card.right - 2, y), await pixel(page, card.right - 1, y)]).toEqual([white, line]);
    await expect(root.locator('.ads-card-grid').first()).toHaveCSS('padding', '24px');
  });

  // Found in WebKit: the lines past the body made it scroll by a pixel, and the cells moved up under a pointer.
  test('nothing in a body of cells can be scrolled, and a raised corner cell takes the corner of the card', async ({ page }) => {
    const root = page.getByTestId('cells');
    const body = part(root, 'body');
    // A script, the search of the page or a pointer may ask for a scroll: the body does not move.
    expect(await body.evaluate((element) => {
      element.scrollTop = 5;
      element.scrollLeft = 5;
      return [element.scrollTop, element.scrollLeft];
    })).toEqual([0, 0]);
    const corner = root.locator('.ads-card-grid').nth(3);
    await corner.scrollIntoViewIfNeeded();
    await corner.hover();
    expect((await box(corner)).y - (await box(body)).y).toBeCloseTo(70, 1);
    expect(await body.evaluate((element) => element.scrollTop)).toBe(0);
    await expect(corner).toHaveCSS('border-bottom-left-radius', '7px');
    await expect(corner).toHaveCSS('border-top-left-radius', '0px');
    const middle = root.locator('.ads-card-grid').nth(1);
    await middle.hover();
    await expect(middle).toHaveCSS('border-radius', '0px');
  });

  test('a link in a cell can be pressed through the lines', async ({ page }) => {
    const hit = await page.getByTestId('cell-link').evaluate((element) => {
      element.scrollIntoView({ block: 'center' });
      const r = element.getBoundingClientRect();
      return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === element;
    });
    expect(hit).toBe(true);
  });

  test('a raised cell lies over its neighbors, and has a border in the dark theme', async ({ page }) => {
    await page.goto('/?dark#card');
    const cell = page.getByTestId('cells').locator('.ads-card-grid').first();
    await cell.hover();
    await expect(cell).toHaveCSS('z-index', '2');
    await expect(cell).toHaveCSS('box-shadow', /rgb\(107, 107, 107\) 0px 0px 0px 1px inset/);
  });

  test('without the cells the padding is back', async ({ page }) => {
    await page.getByRole('button', { name: 'toggle cells' }).click();
    await expect(part(page.getByTestId('cells'), 'body')).toHaveCSS('padding-left', '24px');
  });

  test('Q5: the CSS takes the padding away without the class of the script', async ({ page }) => {
    const body = part(page.getByTestId('cells'), 'body');
    await body.evaluate((element) => element.classList.remove('ads-card-body-cells'));
    await expect(body).toHaveCSS('padding-left', '0px');
    await expect(body).toHaveCSS('display', 'flex');
  });

  test('a cell is raised under a mouse, unless hoverable is false', async ({ page }) => {
    const cells = page.getByTestId('cells').locator('.ads-card-grid');
    await cells.nth(0).hover();
    await expect(cells.nth(0)).not.toHaveCSS('box-shadow', 'none');
    await cells.nth(1).hover();
    await expect(cells.nth(1)).toHaveCSS('box-shadow', 'none');
  });
});

test.describe('Card: B11 and B12 foreign layouts', () => {
  test('two cards with a long title share a row of 200 px', async ({ page }) => {
    const row = page.getByTestId('row');
    const cards = row.locator('.ads-card');
    expect((await box(cards.nth(0))).w).toBeCloseTo(96, 0);
    expect((await box(cards.nth(1))).right).toBeLessThanOrEqual((await box(row)).right + 0.1);
  });

  test('a long word wraps in the card', async ({ page }) => {
    const root = page.getByTestId('words');
    expect(await root.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    expect((await box(part(root, 'meta-description'))).h).toBeGreaterThan(40);
    expect(await part(root, 'extra').evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  });

  test('a long word in the place of the picture wraps; a very wide avatar leaves the text its room', async ({ page }) => {
    const root = page.getByTestId('cover-text');
    expect(await part(root, 'cover').evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    const [avatar, title] = [await box(part(root, 'meta-avatar')), await box(part(root, 'meta-title'))];
    expect(title.w).toBeGreaterThan(50);
    expect(title.y).toBeGreaterThanOrEqual(avatar.bottom);
  });

  test('a card in a small card keeps its own sizes', async ({ page }) => {
    await expect(part(page.getByTestId('inner'), 'title')).toHaveCSS('font-size', '16px');
    await expect(part(page.getByTestId('outer'), 'title')).toHaveCSS('font-size', '14px');
  });

  test('right to left: the title at the right, the corner at the left, the cells from the right', async ({ page }) => {
    const root = page.getByTestId('rtl');
    expect((await box(part(root, 'title'))).x).toBeGreaterThan((await box(part(root, 'extra'))).right - 1);
    const cells = root.locator('.ads-card-grid');
    expect((await box(cells.nth(0))).right).toBeCloseTo((await box(part(root, 'body'))).right, 0);
    expect((await box(cells.nth(1))).right).toBeCloseTo((await box(cells.nth(0))).x, 0);
  });
});
