import { expect, test, type Locator, type Page } from '@playwright/test';

// A screen narrower than 400 px (specs/narrow-screens.md): the sizes are smaller, and what still does not fit is laid out
// differently. Motion is off, so a rect read after the element is there is final.

const PHONE = 320;

async function open(page: Page, width = PHONE) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/#phone');
  await expect(page.getByTestId('buttons')).toBeVisible();
}

async function box(locator: Locator) {
  const rect = await locator.boundingBox();
  if (!rect) throw new Error('the element has no box');
  return rect;
}

const height = (locator: Locator) => locator.evaluate((element) => element.getBoundingClientRect().height);
const style = (locator: Locator, property: string) => locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property);

/** The visible elements that match, as `[left, right]` in whole px. */
const spans = (locator: Locator) =>
  locator.evaluateAll((all) =>
    all
      .filter((element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden')
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return [Math.round(rect.left), Math.round(rect.right)] as const;
      })
  );

async function insideScreen(locator: Locator, width = PHONE) {
  await expect
    .poll(async () => {
      const found = await spans(locator);
      return found.length > 0 && found.every(([left, right]) => left >= 0 && right <= width) ? 'inside' : JSON.stringify(found);
    })
    .toBe('inside');
}

const buttons = (page: Page) => page.getByTestId('buttons').locator('.ads-btn');
const fields = (page: Page) => page.getByTestId('fields').locator('.ads-input');
const controls = (page: Page, id: string) => page.getByTestId(id).locator('.ads-select, .ads-picker, .ads-btn, .ads-input, .ads-space-addon');

test.describe('sizes below 400 px', () => {
  for (const width of [PHONE, 399]) {
    test(`at ${width} px the controls are 36, 28 and 24 px high, with a 13 px text`, async ({ page }) => {
      await open(page, width);
      const [large, medium, small] = await buttons(page).all();
      expect(await height(large!)).toBe(36);
      expect(await height(medium!)).toBe(28);
      expect(await height(small!)).toBe(24);
      expect(await style(medium!, 'font-size')).toBe('13px');
      const [largeField, mediumField, smallField] = await fields(page).all();
      expect(await height(largeField!)).toBe(36);
      expect(await height(mediumField!)).toBe(28);
      expect(await height(smallField!)).toBe(24);
      expect(await style(largeField!, 'font-size')).toBe('15px');
      expect(await style(mediumField!, 'font-size')).toBe('13px');
    });
  }

  for (const [width, expected] of [[PHONE, [36, 28, 24]], [800, [40, 32, 24]]] as const) {
    test(`at ${width} px the fields of one size are equally high`, async ({ page }) => {
      await open(page, width);
      for (const [index, size] of (['large', 'medium', 'small'] as const).entries()) {
        const row = page.getByTestId(`heights-${size}`);
        const found = await row.locator('.ads-input:not(.ads-input-multiline), .ads-select, .ads-picker').evaluateAll((all) => all.map((one) => one.getBoundingClientRect().height));
        expect(found, size).toEqual(Array(5).fill(expected[index]));
        const area = await height(row.locator('.ads-input-multiline'));
        // The one-line area of the small size is as high as the medium one, on a wide screen too.
        expect(area, `${size} textarea`).toBe(size === 'small' ? expected[1] : expected[index]);
      }
    });
  }

  test('at 400 px the sizes are the usual ones', async ({ page }) => {
    await open(page, 400);
    const [large, medium, small] = await buttons(page).all();
    expect(await height(large!)).toBe(40);
    expect(await height(medium!)).toBe(32);
    expect(await height(small!)).toBe(24);
    expect(await style(medium!, 'font-size')).toBe('14px');
    expect(await height((await fields(page).all())[1]!)).toBe(32);
  });

  test('a token set by the application wins on a phone too', async ({ page }) => {
    await open(page);
    await page.addStyleTag({ content: ':root { --ads-control-height: 44px; }' });
    expect(await height(buttons(page).nth(1))).toBe(44);
  });
});

test.describe('a compact block with a date or time field', () => {
  for (const id of ['date-block', 'time-block', 'range-block', 'tip-block']) {
    test(`${id}: three controls take a column, each as wide as the block, one block with outer corners`, async ({ page }) => {
      await open(page);
      const all = page.getByTestId(id).locator('.ads-space-compact > *');
      const parts = id === 'tip-block' ? page.getByTestId(id).locator('.ads-input:visible, .ads-picker, .ads-btn') : controls(page, id);
      await expect(all).toHaveCount(3);
      const rects = [];
      for (const part of await parts.all()) rects.push(await box(part));
      expect(rects).toHaveLength(3);
      for (const rect of rects) expect(rect.width).toBeCloseTo(PHONE - 32, 0);
      // Each lies on the border of the one before it.
      expect(rects[1]!.y).toBeCloseTo(rects[0]!.y + rects[0]!.height - 1, 0);
      expect(rects[2]!.y).toBeCloseTo(rects[1]!.y + rects[1]!.height - 1, 0);
      const [first, middle, last] = await parts.all();
      const corners = (part: Locator) =>
        part.evaluate((element) => {
          const computed = getComputedStyle(element);
          return [computed.borderTopLeftRadius, computed.borderTopRightRadius, computed.borderBottomRightRadius, computed.borderBottomLeftRadius];
        });
      expect(await corners(first!)).toEqual(['6px', '6px', '0px', '0px']);
      expect(await corners(middle!)).toEqual(['0px', '0px', '0px', '0px']);
      expect(await corners(last!)).toEqual(['0px', '0px', '6px', '6px']);
    });
  }

  test('at 400 px it is a row', async ({ page }) => {
    await open(page, 400);
    const rects = [];
    for (const part of await controls(page, 'date-block').all()) rects.push(await box(part));
    expect(new Set(rects.map((rect) => Math.round(rect.y))).size).toBe(1);
  });

  test('two controls stay a row', async ({ page }) => {
    await open(page);
    const [field, button] = await controls(page, 'two-block').all();
    expect((await box(button!)).y).toBeCloseTo((await box(field!)).y, 0);
  });

  test('a block without a date or time field stays a row', async ({ page }) => {
    await open(page);
    const rects = [];
    for (const part of await controls(page, 'address').all()) rects.push(await box(part));
    expect(rects).toHaveLength(3);
    expect(new Set(rects.map((rect) => Math.round(rect.y))).size).toBe(1);
  });
});

test.describe('an inline form', () => {
  test('takes the vertical layout: a label above its control, an item under an item', async ({ page }) => {
    await open(page);
    const form = page.getByTestId('inline');
    const labels = form.locator('label');
    const inputs = form.locator('.ads-input');
    const first = await box(inputs.nth(0));
    const second = await box(inputs.nth(1));
    expect((await box(labels.nth(0))).y + (await box(labels.nth(0))).height).toBeLessThanOrEqual(first.y);
    expect(first.width).toBeCloseTo(PHONE - 32, 0);
    // The label starts where its control starts.
    expect((await box(labels.nth(0))).x).toBeCloseTo(first.x, 0);
    expect((await box(labels.nth(1))).y).toBeGreaterThanOrEqual(first.y + first.height + 8);
    expect((await box(form.locator('.ads-btn'))).y).toBeGreaterThanOrEqual(second.y + second.height + 8);
  });

  test('at 400 px a label stands beside its control', async ({ page }) => {
    await open(page, 400);
    const form = page.getByTestId('inline');
    const label = await box(form.locator('label').first());
    const field = await box(form.locator('.ads-input').first());
    expect(field.x).toBeGreaterThanOrEqual(label.x + label.width - 0.5);
  });
});

test.describe('what fits at 320 px', () => {
  for (const [id, from] of [['pages', 'the first one'], ['middle', 'one in the middle']] as const) {
    test(`the pages of a long list, from ${from}`, async ({ page }) => {
      await open(page);
      const list = page.getByTestId(id).getByRole('list');
      expect(await list.evaluate((element) => Math.ceil(element.scrollWidth))).toBeLessThanOrEqual(PHONE - 32);
      await insideScreen(page.getByTestId(id).locator('li > *'));
    });
  }

  test('the large pages of a long list, in one line', async ({ page }) => {
    await open(page);
    const list = page.getByTestId('large').getByRole('list');
    expect(await list.evaluate((element) => Math.ceil(element.scrollWidth))).toBeLessThanOrEqual(PHONE - 32);
    expect(await height(list)).toBe(32);
    await insideScreen(page.getByTestId('large').locator('li > *'));
  });

  test('a total takes a line of its own, above the pages', async ({ page }) => {
    await open(page);
    const block = page.getByTestId('total');
    const total = await box(block.getByText('1-10 of 85 items'));
    expect((await box(block.getByRole('button', { name: 'Page 1', exact: true }))).y).toBeGreaterThanOrEqual(total.y + total.height - 0.5);
    expect(await block.getByRole('list').evaluate((element) => Math.ceil(element.scrollWidth))).toBeLessThanOrEqual(PHONE - 32);
    await insideScreen(block.locator('li > *'));
  });

  test('at 400 px a total stands in the line of the pages', async ({ page }) => {
    await open(page, 400);
    const block = page.getByTestId('total');
    const total = await box(block.getByText('1-10 of 85 items'));
    expect((await box(block.getByRole('button', { name: 'Page 1', exact: true }))).y).toBeLessThan(total.y + total.height);
  });

  test('the placeholders of a range field are whole', async ({ page }) => {
    await open(page);
    const cut = await page.getByTestId('ranges').locator('input').evaluateAll((inputs) => {
      const canvas = document.createElement('canvas').getContext('2d')!;
      return (inputs as HTMLInputElement[]).flatMap((input) => {
        const computed = getComputedStyle(input);
        canvas.font = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
        const need = canvas.measureText(input.placeholder).width;
        // The width as it is, not `clientWidth`, which rounds: the browser cuts a text that is wider by a part of a pixel.
        const room = input.getBoundingClientRect().width - parseFloat(computed.paddingLeft) - parseFloat(computed.paddingRight);
        return need > room ? [`${input.placeholder}: ${room.toFixed(1)} of ${need.toFixed(1)} px`] : [];
      });
    });
    expect(cut).toEqual([]);
    // The fonts of the systems differ in width: the longest of these placeholders takes 108 px in Roboto and 114 px in Noto Sans.
    for (const input of await page.getByTestId('ranges').locator('input').all()) {
      expect((await box(input)).width).toBeGreaterThanOrEqual(114);
    }
  });

  test('a range field gives the clear button the place of its icon below 400 px, and nothing moves', async ({ page }) => {
    await open(page);
    const field = page.getByTestId('ranges').locator('.ads-picker-range').last();
    const [start, end] = [field.locator('input').first(), field.locator('input').last()];
    const icon = field.locator('.ads-picker-suffix');
    const clear = field.getByRole('button', { name: 'Clear' });
    await expect(icon).toBeVisible();
    await expect(clear).toBeHidden();
    // Where the second input stands inside the field, and how large the field is: the page may scroll to the panel.
    const place = async () => {
      const [outer, inner] = [await box(field), await box(end)];
      return { x: inner.x - outer.x, y: inner.y - outer.y, input: inner.width, width: outer.width, height: outer.height };
    };
    const empty = await place();

    await start.click();
    await start.fill('10:00:00');
    await start.press('Enter');
    await end.fill('11:00:00');
    await end.press('Enter');
    await expect(end).toHaveValue('11:00:00');
    await expect(clear).toBeVisible();
    await expect(icon).toBeHidden();
    expect(await place()).toEqual(empty);

    await clear.click();
    await expect(end).toHaveValue('');
    await expect(icon).toBeVisible();

    // From 400 px on, each of the two keeps a place of its own.
    await page.setViewportSize({ width: 400, height: 900 });
    const clearEnds = await field.locator('.ads-picker-clear').evaluate((node) => node.getBoundingClientRect().right);
    expect(clearEnds).toBeLessThanOrEqual((await box(icon)).x);
  });

  test('a list that is asked to be wider than the screen', async ({ page }) => {
    await open(page);
    await page.getByTestId('list').getByRole('combobox').click();
    await insideScreen(page.locator('[data-ads-overlay-keep]'));
  });

  test('notifications, also when they lie in a pile and when the pile is opened', async ({ page }) => {
    await open(page);
    for (let index = 0; index < 5; index += 1) {
      await page.evaluate(() => (window as unknown as { __phone: { notify(): void } }).__phone.notify());
    }
    const notes = page.locator('.ads-notification');
    await expect(notes).toHaveCount(5);
    await insideScreen(notes);
    await notes.filter({ hasText: 'Notification 5' }).hover();
    await expect(page.locator('.ads-notification-piled')).toHaveCount(0);
    await insideScreen(notes);
  });

  test('the popup of a submenu of a horizontal menu', async ({ page }) => {
    await open(page);
    const bar = page.getByTestId('bar');
    await bar.getByRole('menuitem', { name: 'Products' }).click();
    await insideScreen(page.locator('.ads-menu-popup'));
  });

  test('the popup of the items that do not fit a horizontal menu, and the popup inside it', async ({ page }) => {
    await open(page);
    const bar = page.getByTestId('bar');
    await bar.locator('.ads-menu-more [aria-haspopup]').click();
    await insideScreen(page.locator('.ads-menu-popup'));
    await page.getByRole('menuitem', { name: 'Community' }).click();
    await expect(page.getByRole('menuitemradio', { name: 'Discussions of the project' })).toBeVisible();
    await insideScreen(page.locator('.ads-menu-popup'));
  });

  test('the popup of a submenu beside a vertical menu moves over the menu', async ({ page }) => {
    await open(page);
    await page.getByTestId('side').getByRole('menuitem', { name: 'Navigation One' }).click();
    await insideScreen(page.locator('.ads-menu-popup'));
    await page.getByRole('menuitemradio', { name: 'The first option of one' }).click();
  });

  test('at 800 px the popup of a submenu stays beside its vertical menu', async ({ page }) => {
    await open(page, 800);
    const menu = page.getByTestId('side');
    await menu.getByRole('menuitem', { name: 'Navigation One' }).click();
    const popup = page.locator('.ads-menu-popup').filter({ visible: true });
    await expect(popup).toBeVisible();
    await expect.poll(async () => (await box(popup)).x).toBeGreaterThanOrEqual((await box(menu)).x + (await box(menu)).width);
  });
});
