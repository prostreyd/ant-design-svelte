import { expect, test, type Locator, type Page } from '@playwright/test';

/** Resolves a design token to the browser's computed value of `property`. */
async function resolveToken(page: Page, property: string, token: string): Promise<string> {
  return page.evaluate(
    ({ property, token }) => {
      const probe = document.createElement('div');
      document.body.append(probe);
      (probe.style as unknown as Record<string, string>)[property] = `var(${token})`;
      const value = getComputedStyle(probe).getPropertyValue(property);
      probe.remove();
      return value;
    },
    { property, token }
  );
}

async function computed(locator: Locator, property: string): Promise<string> {
  return locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property);
}

type Box = { x: number; y: number; width: number; height: number };
const box = (locator: Locator): Promise<Box> =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: Math.round(r.x * 100) / 100, y: Math.round(r.y * 100) / 100, width: Math.round(r.width * 100) / 100, height: Math.round(r.height * 100) / 100 };
  });

const hasClass = (name: string) => `contains(concat(" ", normalize-space(@class), " "), " ${name} ")`;
/** `data-testid` goes to the focused element; the root is the field around it. */
const rootOf = (field: Locator) => field.locator(`xpath=ancestor::div[${hasClass('ads-select')}][1]`);
/** The open panel (the one that is shown). */
const panelOf = (page: Page) => page.locator('.ads-popup:not([hidden])').last();
const optionsOf = (page: Page) => panelOf(page).getByRole('option');

test.beforeEach(async ({ page }) => {
  // Colors are read after the transition and sizes without the scaling of the panel's enter animation, which would
  // be the value of one frame of it. The test of the motion itself turns the preference off.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#select');
  await expect(page.getByTestId('single')).toBeVisible();
});

test.describe('Select visual states', () => {
  test('sizes: the field is 40, 32 and 24px high, single and with a tag, with the radius of its size', async ({ page }) => {
    for (const [size, height, radius] of [['large', 40, '8px'], ['medium', 32, '6px'], ['small', 24, '4px']] as const) {
      const single = rootOf(page.getByTestId(`size-${size}`));
      const multi = rootOf(page.getByTestId(`size-${size}-multi`));
      const empty = rootOf(page.getByTestId(`size-${size}-empty`));
      expect((await box(single)).height, `${size} single`).toBe(height);
      expect((await box(multi)).height, `${size} with a tag`).toBe(height);
      expect((await box(empty)).height, `${size} with the placeholder`).toBe(height);
      expect(await computed(single, 'border-top-left-radius')).toBe(radius);
    }
  });

  test('rest: a 1px border from the token, the font of the page and the text color of the tokens', async ({ page }) => {
    const root = rootOf(page.getByTestId('size-medium'));
    expect(await computed(root, 'border-top-width')).toBe('1px');
    expect(await computed(root, 'border-top-color')).toBe(await resolveToken(page, 'border-top-color', '--ads-input-border'));
    expect(await computed(root, 'cursor')).toBe('pointer');
    expect(await computed(page.getByTestId('size-medium'), 'font-size')).toBe('14px');
  });

  test('hover: the border takes the hover color', async ({ page }) => {
    const root = rootOf(page.getByTestId('size-medium'));
    await root.hover();
    expect(await computed(root, 'border-top-color')).toBe(await resolveToken(page, 'border-top-color', '--ads-input-border-hover'));
  });

  test('focus: the border takes the active color and the ring; a mouse press shows it too; so does the open list', async ({ page }) => {
    const field = page.getByTestId('size-medium');
    const root = rootOf(field);
    await field.focus();
    expect(await computed(root, 'border-top-color')).toBe(await resolveToken(page, 'border-top-color', '--ads-input-border-active'));
    expect(await computed(root, 'box-shadow')).not.toBe('none');
    await page.getByTestId('before').focus();
    await root.click();
    expect(await computed(root, 'border-top-color')).toBe(await resolveToken(page, 'border-top-color', '--ads-input-border-active'));
    await expect(panelOf(page)).toBeVisible();
  });

  test('focus: the borderless field draws the focus outline', async ({ page }) => {
    const field = page.getByTestId('variant-borderless');
    await field.focus();
    expect(await computed(rootOf(field), 'outline-style')).toBe('solid');
  });

  test('variants: filled has a background, underlined only a bottom border, borderless nothing', async ({ page }) => {
    const filled = rootOf(page.getByTestId('variant-filled'));
    expect(await computed(filled, 'background-color')).toBe(await resolveToken(page, 'background-color', '--ads-input-filled-bg'));
    const underlined = rootOf(page.getByTestId('variant-underlined'));
    expect(await computed(underlined, 'border-top-width')).toBe('0px');
    expect(await computed(underlined, 'border-bottom-width')).toBe('1px');
    const borderless = rootOf(page.getByTestId('variant-borderless'));
    expect(await computed(borderless, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
  });

  test('status: error and warning take their border colors', async ({ page }) => {
    expect(await computed(rootOf(page.getByTestId('status-error')), 'border-top-color')).toBe(await resolveToken(page, 'border-top-color', '--ads-input-error'));
    expect(await computed(rootOf(page.getByTestId('status-warning')), 'border-top-color')).toBe(await resolveToken(page, 'border-top-color', '--ads-input-warning'));
  });

  test('disabled: dimmed colors, the not-allowed cursor, no hover color, no focus, does not open', async ({ page }) => {
    const field = page.getByTestId('disabled-select');
    const root = rootOf(field);
    const rest = await computed(root, 'border-top-color');
    expect(await computed(root, 'cursor')).toBe('not-allowed');
    expect(await computed(root, 'background-color')).toBe(await resolveToken(page, 'background-color', '--ads-input-disabled-bg'));
    await root.hover();
    expect(await computed(root, 'border-top-color')).toBe(rest);
    await root.click({ force: true });
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
    expect(await field.evaluate((element) => element === document.activeElement)).toBe(false);
  });

  test('the panel: the surface, the radius, the shadow, and the highlighted and selected rows of the tokens', async ({ page }) => {
    await page.getByTestId('size-medium').click();
    const panel = panelOf(page).locator('.ads-select-popup');
    expect(await computed(panel, 'background-color')).toBe(await resolveToken(page, 'background-color', '--ads-select-popup-bg'));
    expect(await computed(panel, 'border-top-left-radius')).toBe('8px');
    expect(await computed(panel, 'box-shadow')).not.toBe('none');
    const selected = optionsOf(page).first();
    expect(await selected.getAttribute('aria-selected')).toBe('true');
    expect(await computed(selected, 'background-color')).toBe(await resolveToken(page, 'background-color', '--ads-select-option-selected-bg'));
    expect(await computed(selected, 'font-weight')).toBe('600');
    const other = optionsOf(page).nth(1);
    await other.hover();
    expect(await computed(other, 'background-color')).toBe(await resolveToken(page, 'background-color', '--ads-select-option-active-bg'));
    expect(await computed(optionsOf(page).nth(3), 'color')).toBe(await resolveToken(page, 'color', '--ads-color-text-disabled'));
    expect(await computed(optionsOf(page).first(), 'min-height')).toBe('32px');
  });

  test('prefers-reduced-motion: no transition on the field; without it the transition runs', async ({ page }) => {
    const root = rootOf(page.getByTestId('size-medium'));
    expect(await computed(root, 'transition-property')).toBe('none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    expect(await computed(root, 'transition-duration')).not.toBe('0s');
    await page.getByTestId('size-medium').click();
    const animation = await panelOf(page).locator('.ads-popup-frame').evaluate((element) => getComputedStyle(element).animationName);
    expect(animation).toMatch(/ads-popup-in$/);
  });
});

test.describe('Select layout', () => {
  /** The field and its two neighbours, as boxes. */
  async function measure(page: Page) {
    return {
      root: await box(page.getByTestId('single-slot')),
      field: await box(rootOf(page.getByTestId('single'))),
      before: await box(page.getByTestId('before')),
      after: await box(page.getByTestId('after'))
    };
  }

  test('choosing labels of very different width ("Happy", "Sad", a long one) changes no size and moves no neighbour', async ({ page }) => {
    const empty = await measure(page);
    const seen = [empty];
    for (const name of ['Happy', 'Sad', 'A very long label that does not fit into a narrow field at all']) {
      await page.getByTestId('single').click();
      await optionsOf(page).filter({ hasText: name }).first().click();
      await expect(page.getByTestId('single')).toContainText(name.slice(0, 5));
      seen.push(await measure(page));
    }
    for (const state of seen) expect(state).toEqual(empty);
  });

  test('a long label is cut with an ellipsis and never widens the field', async ({ page }) => {
    await page.getByTestId('single').click();
    await optionsOf(page).filter({ hasText: 'A very long' }).click();
    // In a field that does not search, the focused element itself cuts the text (the text is inline in it).
    const overflow = await page.getByTestId('single').evaluate((element) => ({ cut: element.scrollWidth > element.clientWidth, ellipsis: getComputedStyle(element).textOverflow, wrap: getComputedStyle(element).whiteSpace, overflow: getComputedStyle(element).overflow }));
    expect(overflow).toEqual({ cut: true, ellipsis: 'ellipsis', wrap: 'nowrap', overflow: 'hidden' });
    expect((await box(rootOf(page.getByTestId('single')))).width).toBe(240);
  });

  test('opening, closing, loading, the clear button and disabled change no size and move no neighbour', async ({ page }) => {
    await page.getByTestId('set-happy').click();
    const rest = await measure(page);
    await page.getByTestId('single').click();
    await expect(panelOf(page)).toBeVisible();
    expect(await measure(page), 'open').toEqual(rest);
    await page.keyboard.press('Escape');
    expect(await measure(page), 'closed').toEqual(rest);
    await page.getByTestId('toggle-loading').click();
    expect(await measure(page), 'loading').toEqual(rest);
    await page.getByTestId('toggle-loading').click();
    await page.getByTestId('set-none').click();
    expect(await measure(page), 'cleared').toEqual(rest);
    await page.getByTestId('toggle-disabled').click();
    expect(await measure(page), 'disabled').toEqual(rest);
  });

  test('loading: no frame of the spinner animation changes the size of the field', async ({ page }) => {
    await page.evaluate(() => (window as unknown as { __selectLab: { set(patch: object): void } }).__selectLab.set({ loading: true }));
    const sizes = await rootOf(page.getByTestId('single')).evaluate(
      (root) =>
        new Promise<string[]>((resolve) => {
          const seen = new Set<string>();
          const start = performance.now();
          const tick = () => {
            const r = root.getBoundingClientRect();
            seen.add(`${r.width}x${r.height}`);
            if (performance.now() - start < 600) requestAnimationFrame(tick);
            else resolve([...seen]);
          };
          tick();
        })
    );
    expect(sizes).toHaveLength(1);
  });

  test('no frame of the opening, closing and selecting animations changes the field or moves a neighbour', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.getByTestId('set-happy').click();
    // One sample per animation frame of the field and its neighbours while the script runs the actions.
    const frames = await page.evaluate(async () => {
      const lab = document.querySelector('[data-testid=single]') as HTMLElement;
      const root = lab.closest('.ads-select') as HTMLElement;
      const before = document.querySelector('[data-testid=before]') as HTMLElement;
      const after = document.querySelector('[data-testid=after]') as HTMLElement;
      const key = () =>
        [root, before, after]
          .map((element) => {
            const r = element.getBoundingClientRect();
            return `${r.x},${r.y},${r.width},${r.height}`;
          })
          .join('|');
      const seen = new Set<string>();
      let running = true;
      const sample = () => {
        seen.add(key());
        if (running) requestAnimationFrame(sample);
      };
      sample();
      const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
      const press = (target: Element, type: string, init: object = {}) => target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, ...init }));
      press(root, 'mousedown');
      await wait(350);
      document.querySelector<HTMLElement>('.ads-popup:not([hidden]) [role=option]:nth-child(2)')!.click();
      await wait(350);
      press(root, 'mousedown');
      await wait(350);
      lab.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      await wait(350);
      running = false;
      return [...seen];
    });
    expect(frames).toHaveLength(1);
  });

  test('with tags the field grows only by wrapped rows, never when the list opens or text is typed', async ({ page }) => {
    const field = page.getByTestId('multiple');
    const root = rootOf(field);
    const one = (await box(root)).height;
    expect(one).toBe(32);
    await field.click();
    const open = (await box(root)).height;
    expect(open).toBe(one);
    await field.fill('a');
    expect((await box(root)).height).toBe(one);
    await field.fill('');
    for (const name of ['Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']) await optionsOf(page).filter({ hasText: name }).click();
    const grown = (await box(root)).height;
    expect(grown).toBeGreaterThan(one);
    // Rows of 24px tags with 4px between them, in the padding of 3px: 6 + 2 (borders) + rows * 24 + (rows - 1) * 4.
    expect((grown - 8 + 4) % 28).toBe(0);
    await field.fill('xyz');
    expect((await box(root)).height).toBe(grown);
  });

  test('the placeholder of a field with tags does not make the tags wrap, and the field keeps its height', async ({ page }) => {
    const root = rootOf(page.getByTestId('size-medium-empty'));
    expect((await box(root)).height).toBe(32);
    const placeholder = await root.locator('.ads-select-placeholder').evaluate((element) => getComputedStyle(element).position);
    expect(placeholder).toBe('absolute');
  });
});

test.describe('Select for a screen reader', () => {
  /** The display and the overflow of every box between a text of the field and the focused element. */
  const boxes = (field: Locator) =>
    field.evaluate((combobox) => {
      const walker = document.createTreeWalker(combobox, NodeFilter.SHOW_TEXT);
      const found: string[] = [];
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent?.trim();
        if (!text) continue;
        for (let element = node.parentElement!; element !== combobox; element = element.parentElement!) {
          const style = getComputedStyle(element);
          found.push(`${text}: ${style.display}, ${style.overflow}`);
        }
      }
      return found;
    });

  test('the value and the placeholder of a field that does not search stand in no box of their own, neither a block nor a clipping one, where Orca reads no text', async ({ page }) => {
    const field = page.getByTestId('single');
    expect(await boxes(field)).toEqual(['Pick a mood: inline, visible']);
    await page.getByTestId('set-sad').click();
    expect(await boxes(field)).toEqual(['Sad: inline, visible']);
    expect(await boxes(page.getByTestId('markup'))).toEqual(['Option B: inline, visible']);
    expect(await boxes(page.getByTestId('size-small'))).toEqual(['Happy: inline, visible']);
    expect(await boxes(page.getByTestId('rtl'))).toEqual(['Happy: inline, visible']);
  });
});

test.describe('Select panel', () => {
  test('the panel is at least as wide as the field, and a number sets a width beyond that', async ({ page }) => {
    await page.getByTestId('size-medium').click();
    const field = await box(rootOf(page.getByTestId('size-medium')));
    expect((await box(panelOf(page))).width).toBeGreaterThanOrEqual(field.width);
    await page.keyboard.press('Escape');
    await page.getByTestId('wide-panel').click();
    expect((await box(panelOf(page))).width).toBeGreaterThanOrEqual(360);
  });

  test('the panel opens under the field with the left edges aligned and a small gap', async ({ page }) => {
    await page.getByTestId('single').click();
    const field = await box(rootOf(page.getByTestId('single')));
    const panel = await box(panelOf(page));
    expect(Math.abs(panel.x - field.x)).toBeLessThanOrEqual(1);
    expect(panel.y - (field.y + field.height)).toBeGreaterThanOrEqual(3);
    expect(panel.y - (field.y + field.height)).toBeLessThanOrEqual(5);
  });

  test('a field at the bottom of the page opens its panel upwards', async ({ page }) => {
    await page.getByTestId('bottom').scrollIntoViewIfNeeded();
    await page.getByTestId('bottom').click();
    const field = await box(rootOf(page.getByTestId('bottom')));
    const panel = await box(panelOf(page));
    expect(panel.y + panel.height).toBeLessThanOrEqual(field.y + 1);
  });

  test('the panel follows the field when the page scrolls', async ({ page }) => {
    await page.getByTestId('single').click();
    const before = await box(panelOf(page));
    await page.evaluate(() => window.scrollBy(0, 40));
    await expect.poll(async () => (await box(panelOf(page))).y).toBeCloseTo(before.y - 40, 0);
  });

  test('the wheel over an open list that fits moves the page, over a list that scrolls it stays in the list at its end', async ({ page, browserName }) => {
    const wheelOver = async (list: Locator, dy: number) => {
      const at = await box(list);
      await page.mouse.move(at.x + at.width / 2, at.y + Math.min(at.height, 60) / 2);
      const before = await page.evaluate(() => window.scrollY);
      await page.mouse.wheel(0, dy);
      await page.waitForTimeout(300);
      return (await page.evaluate(() => window.scrollY)) - before;
    };
    // Four short rows: nothing to scroll in the list, so it does not keep the wheel, and the page moves under the cursor.
    await page.getByTestId('single').click();
    const short = panelOf(page).getByRole('listbox');
    expect(await computed(short, 'overscroll-behavior-y')).toBe('auto');
    expect(await wheelOver(short, 120)).toBeGreaterThan(60);
    await page.keyboard.press('Escape');
    // A list of 60 rows keeps it.
    await page.getByTestId('long').click();
    const long = panelOf(page).getByRole('listbox');
    await expect(long).toHaveAttribute('data-scrollable', '');
    expect(await computed(long, 'overscroll-behavior-y')).toBe('contain');
    // Firefox 159 under automation lets the wheel through at the end of a box with `overscroll-behavior: contain`, on
    // a plain page with none of our code as well (checked), so the wheel itself is asserted in the other two engines.
    if (browserName !== 'firefox') {
      await long.evaluate((element) => (element.scrollTop = element.scrollHeight));
      expect(await wheelOver(long, 200)).toBe(0);
    }
  });

  test('listHeight: a long list is as high as the limit and scrolls', async ({ page }) => {
    await page.getByTestId('long').click();
    const list = panelOf(page).getByRole('listbox');
    expect((await box(list)).height).toBe(160);
    expect(await list.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
  });

  test('a press on an option keeps the focus in the field, and the field takes focus when the arrow is pressed', async ({ page }) => {
    await page.getByTestId('single').click();
    await optionsOf(page).first().hover();
    await page.mouse.down();
    expect(await page.getByTestId('single').evaluate((element) => element === document.activeElement)).toBe(true);
    await page.mouse.up();
    await page.keyboard.press('Escape');
    await page.getByTestId('before').focus();
    await rootOf(page.getByTestId('single')).locator('.ads-select-suffix').click();
    expect(await page.getByTestId('single').evaluate((element) => element === document.activeElement)).toBe(true);
    await expect(panelOf(page)).toBeVisible();
  });

  test('the panel keeps the highlighted option in view when the arrow keys go down a long list', async ({ page }) => {
    await page.getByTestId('long').focus();
    await page.keyboard.press('ArrowDown');
    for (let index = 0; index < 11; index++) await page.keyboard.press('ArrowDown');
    const inView = await page.evaluate(() => {
      const active = document.querySelector('.ads-popup:not([hidden]) .ads-select-option-active') as HTMLElement;
      const list = active.closest('[role=listbox]') as HTMLElement;
      const a = active.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      return a.top >= l.top - 1 && a.bottom <= l.bottom + 1;
    });
    expect(inView).toBe(true);
  });

  test('right-to-left: the prefix is at the inline start, and the panel opens aligned to the inline start edge of the field', async ({ page }) => {
    const root = rootOf(page.getByTestId('rtl'));
    const prefix = await box(root.locator('.ads-select-prefix'));
    const rootBox = await box(root);
    expect(prefix.x + prefix.width).toBeGreaterThan(rootBox.x + rootBox.width / 2);
    await page.getByTestId('rtl').click();
    const panel = await box(panelOf(page));
    // bottomLeft is mirrored: with the inline start on the right, the panel lines up with the right edge of the field.
    expect(Math.abs(panel.x + panel.width - (rootBox.x + rootBox.width))).toBeLessThanOrEqual(1);
  });
});

test.describe('Select keyboard in a real browser', () => {
  test('Tab reaches the field, ArrowDown opens, the arrows move, Enter selects, the focus stays; Escape closes without selecting', async ({ page }) => {
    await page.getByTestId('before').focus();
    await page.keyboard.press('Tab');
    expect(await page.getByTestId('single').evaluate((element) => element === document.activeElement)).toBe(true);
    await page.keyboard.press('ArrowDown');
    await expect(panelOf(page)).toBeVisible();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('single-value')).toHaveText('sad');
    expect(await page.getByTestId('single').evaluate((element) => element === document.activeElement)).toBe(true);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
    await expect(page.getByTestId('single-value')).toHaveText('sad');
  });

  test('Tab with the list open closes it, leaves the value and moves the focus on', async ({ page }) => {
    await page.getByTestId('single').focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Tab');
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
    await expect(page.getByTestId('single-value')).toHaveText('undefined');
    expect(await page.getByTestId('single').evaluate((element) => element === document.activeElement)).toBe(false);
  });

  test('typing characters on a field that cannot search goes to the option that starts with them', async ({ page }) => {
    await page.getByTestId('single').focus();
    await page.keyboard.press('s');
    await expect(optionsOf(page).nth(1)).toHaveClass(/ads-select-option-active/);
  });

  test('a field that searches: typing filters the list, Enter selects the first match, the text is cleared and the label shows', async ({ page }) => {
    const field = page.getByTestId('search');
    await field.click();
    await page.keyboard.type('sa');
    await expect(optionsOf(page)).toHaveCount(1);
    await page.keyboard.press('Enter');
    await expect(rootOf(field).locator('.ads-select-item')).toHaveText('Sad');
    await expect(field).toHaveValue('');
    expect(await rootOf(field).locator('.ads-select-item').evaluate((element) => getComputedStyle(element).visibility)).toBe('visible');
  });

  test('tags: Enter adds the typed text, a separator ends a token, the Backspace key removes the last tag', async ({ page }) => {
    const field = page.getByTestId('tags');
    await field.click();
    await page.keyboard.type('zed');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('tags-value')).toHaveText('["zed"]');
    await field.fill('Ada,Grace,');
    await expect(page.getByTestId('tags-value')).toHaveText('["zed","Ada","Grace"]');
    await page.keyboard.press('Backspace');
    await expect(page.getByTestId('tags-value')).toHaveText('["zed","Ada"]');
  });

  test('multiple: choosing keeps the list open; a press on a remove button removes the tag and does not open the list', async ({ page }) => {
    const field = page.getByTestId('multiple');
    await field.click();
    await optionsOf(page).filter({ hasText: 'Linus' }).click();
    await expect(page.getByTestId('multi-value')).toHaveText('["Ada","Grace","Linus"]');
    await expect(panelOf(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
    await rootOf(field).getByLabel('Remove Ada').click();
    await expect(page.getByTestId('multi-value')).toHaveText('["Grace","Linus"]');
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
    expect(await field.evaluate((element) => element === document.activeElement)).toBe(true);
  });

  test('the clear button empties the value, keeps the focus in the field and does not open the list', async ({ page }) => {
    await page.getByTestId('set-happy').click();
    const field = page.getByTestId('single');
    await rootOf(field).getByRole('button', { name: 'Clear' }).click();
    await expect(page.getByTestId('single-value')).toHaveText('null');
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
    expect(await field.evaluate((element) => element === document.activeElement)).toBe(true);
  });

  test('a press outside closes the list', async ({ page }) => {
    await page.getByTestId('single').click();
    await expect(panelOf(page)).toBeVisible();
    await page.getByTestId('after').click();
    await expect(page.locator('.ads-popup:not([hidden])')).toHaveCount(0);
  });

  test('bind:open and onopenchange: the parent opens the list, and a user closing it is reported once', async ({ page }) => {
    await page.getByTestId('controlled-open').click();
    await expect(page.getByTestId('open-value')).toHaveText('true');
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('open-value')).toHaveText('false');
    await expect(page.getByTestId('log')).toHaveText('openchange,openchange');
  });
});

test.describe('Select options written as markup in a real browser', () => {
  const texts = (page: Page) => optionsOf(page).allTextContents().then((all) => all.map((text) => text.trim()));

  test('the order of the options is the order of the markup, also for an option inserted in the middle and for a moved one', async ({ page }) => {
    await page.getByTestId('markup').click();
    expect(await texts(page)).toEqual(['Option A', 'Option B', 'Option C', 'Option D']);
    await page.keyboard.press('Escape');
    await page.getByTestId('markup-insert').click();
    await page.getByTestId('markup-reverse').click();
    await page.getByTestId('markup').click();
    expect(await texts(page)).toEqual(['Option A', 'Middle', 'Option D', 'Option C', 'Option B']);
  });

  test('the label of the initial value shows while the list is closed', async ({ page }) => {
    await expect(rootOf(page.getByTestId('markup')).locator('.ads-select-item')).toHaveText('Option B');
  });
});


test.describe('responsive tags', () => {
  const names = ['Ada', 'Grace', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken', 'Radia', 'Alan', 'Donald', 'Edsger', 'John'];
  type LabPatch = { rowWidth?: number; rowValue?: string[] };
  const set = (page: Page, patch: LabPatch) =>
    page.evaluate((p) => (window as unknown as { __selectLab: { set(p: unknown): void } }).__selectLab.set(p), patch);

  /**
   * The row as it is on the screen: how many tags are shown, the text of the tag for the rest, how many shown parts reach
   * past the end of the row, whether one more tag would have fitted, and the height of the field.
   */
  const row = (field: Locator) =>
    field.evaluate((combobox) => {
      const root = combobox.closest('.ads-select') as HTMLElement;
      const rest = root.querySelector<HTMLElement>('[data-ads-rest]')!;
      const line = rest.parentElement!;
      const end = line.getBoundingClientRect().right;
      const tags = Array.from(line.querySelectorAll<HTMLElement>(':scope > [data-ads-tag]'));
      const shown = tags.filter((tag) => !tag.hasAttribute('data-ads-hidden'));
      const hidden = tags.filter((tag) => tag.hasAttribute('data-ads-hidden'));
      const restShown = !rest.hasAttribute('data-ads-hidden');
      const search = line.querySelector<HTMLElement>(':scope > .ads-select-search');
      const parts = [...shown, ...(restShown ? [rest] : []), ...(search ? [search] : [])];
      const outer = (element: Element) => {
        const style = getComputedStyle(element);
        return element.getBoundingClientRect().width + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
      };
      const gap = parseFloat(getComputedStyle(line).columnGap) || 0;
      const used = parts.reduce((sum, element) => sum + outer(element) + gap, -gap);
      // With only one tag hidden, showing it would also take the tag for the rest away.
      const more = hidden.length === 0 ? Infinity : outer(hidden[0]) + gap - (hidden.length === 1 ? outer(rest) + gap : 0);
      return {
        shown: shown.length,
        rest: restShown ? rest.textContent!.trim() : null,
        cut: parts.filter((element) => element.getBoundingClientRect().right > end + 0.5).length,
        roomForOneMore: used + more <= line.getBoundingClientRect().width - 0.5,
        visibleHidden: hidden.filter((tag) => getComputedStyle(tag).visibility !== 'hidden').length,
        height: root.getBoundingClientRect().height
      };
    });

  /** The state of a settled row of `total` values. */
  const settled = async (field: Locator, total: number) => {
    await expect
      .poll(async () => {
        const { shown, rest, cut, roomForOneMore, visibleHidden, height } = await row(field);
        const counted = rest === (shown === total ? null : `+ ${total - shown} ...`);
        return { counted, cut, roomForOneMore, visibleHidden, height };
      })
      .toEqual({ counted: true, cut: 0, roomForOneMore: false, visibleHidden: 0, height: 32 });
    return (await row(field)).shown;
  };

  test.beforeEach(async ({ page }) => {
    await page.evaluate(() => {
      const seen: string[] = [];
      (window as unknown as { __errors: string[] }).__errors = seen;
      window.addEventListener('error', (event) => seen.push(event.message));
    });
  });

  const errors = (page: Page) => page.evaluate(() => (window as unknown as { __errors: string[] }).__errors);

  test('one row at every width: nothing is cut, as many tags as fit are shown, the field keeps its height', async ({ page }) => {
    const field = page.getByTestId('responsive');
    await set(page, { rowWidth: 600, rowValue: names });
    const shown: number[] = [];
    for (const width of [600, 480, 380, 300, 220, 150]) {
      await set(page, { rowWidth: width });
      shown.push(await settled(field, names.length));
    }
    // Narrower rows show fewer tags, and the last shows none.
    expect(shown).toEqual([...shown].sort((a, b) => b - a));
    expect(shown[0]).toBeGreaterThan(3);
    expect(shown.at(-1)).toBeLessThan(2);
    for (const width of [300, 600, 900]) {
      await set(page, { rowWidth: width });
      shown.push(await settled(field, names.length));
    }
    expect(shown.at(-1)).toBeGreaterThan(shown[0]);
    // No "ResizeObserver loop" error, also where the text of the tag for the rest changes its width ("+ 9", "+ 10").
    for (let width = 600; width >= 150; width -= 15) await set(page, { rowWidth: width });
    await settled(field, names.length);
    expect(await errors(page)).toEqual([]);
  });

  test('when everything fits there is no tag for the rest', async ({ page }) => {
    const field = page.getByTestId('responsive');
    await set(page, { rowWidth: 600, rowValue: names.slice(0, 3) });
    expect(await settled(field, 3)).toBe(3);
  });

  test('a field narrower than a tag shows only the tag for the rest, inside the field', async ({ page }) => {
    const field = page.getByTestId('responsive');
    await set(page, { rowWidth: 110, rowValue: names.slice(0, 3) });
    expect(await settled(field, 3)).toBe(0);
  });

  test('typed text takes room from the tags; the field stays one row and a long text scrolls in the input', async ({ page }) => {
    const field = page.getByTestId('responsive');
    await set(page, { rowWidth: 420, rowValue: names });
    const before = await settled(field, names.length);
    await field.click();
    await field.pressSequentially('abcdefghijklmnop');
    // Wait for the tags to give way first. In WebKit the search input is squeezed at once and the row looks settled, with the same
    // tags, until the measuring that hides one comes (a frame later, or many on a slow runner): reading the count then is a race.
    await expect.poll(async () => (await row(field)).shown).toBeLessThan(before);
    const typed = await settled(field, names.length);
    expect(typed).toBeLessThan(before);
    await field.pressSequentially('qrstuvwxyz'.repeat(6));
    await expect.poll(async () => (await row(field)).shown).toBe(0);
    const state = await row(field);
    expect(state).toMatchObject({ cut: 0, height: 32, visibleHidden: 0 });
    expect(await field.evaluate((input: HTMLInputElement) => input.scrollWidth > input.clientWidth && input.selectionStart === input.value.length)).toBe(true);
    await field.fill('');
    expect(await settled(field, names.length)).toBe(before);
    expect(await errors(page)).toEqual([]);
  });

  test('choosing and removing values updates the row; a hidden tag is neither seen nor reached', async ({ page }) => {
    const field = page.getByTestId('responsive');
    await set(page, { rowWidth: 300, rowValue: names.slice(0, 2) });
    await settled(field, 2);
    await field.click();
    for (const name of ['Linus', 'Margaret', 'Dennis', 'Barbara']) await optionsOf(page).filter({ hasText: name }).click();
    await settled(field, 6);
    await page.keyboard.press('Escape');
    const root = rootOf(field);
    await expect(root.getByRole('button', { name: 'Remove Ada' })).toBeVisible();
    await expect(root.getByRole('button', { name: 'Remove Barbara' })).toHaveCount(0);
    // The first tag goes, and the next one takes its place in the row.
    await root.getByRole('button', { name: 'Remove Ada' }).click();
    await settled(field, 5);
    await expect(page.getByTestId('row-value')).toHaveText(JSON.stringify(['Grace', 'Linus', 'Margaret', 'Dennis', 'Barbara']));
    await expect(root.getByRole('button', { name: 'Remove Grace' })).toBeVisible();
    expect(await errors(page)).toEqual([]);
  });

  test('a field that does not search holds only the shown tags and the rest as its text', async ({ page }) => {
    const field = page.getByTestId('responsive-plain');
    const shown = await settled(field, 6);
    expect(shown).toBeGreaterThan(0);
    const text = await field.evaluate((element: HTMLElement) => element.innerText);
    expect(text).toContain('Ada');
    expect(text).toContain(`+ ${6 - shown} ...`);
    expect(text).not.toContain('Barbara');
  });

  test('right-to-left: the row runs from the right and is cut nowhere', async ({ page }) => {
    await page.evaluate(() => (document.documentElement.dir = 'rtl'));
    const field = page.getByTestId('responsive');
    await set(page, { rowWidth: 300, rowValue: names });
    await expect
      .poll(() =>
        field.evaluate((combobox) => {
          const line = combobox.closest('.ads-select')!.querySelector('[data-ads-rest]')!.parentElement!;
          const box = line.getBoundingClientRect();
          const seen = Array.from(line.querySelectorAll<HTMLElement>(':scope > :is([data-ads-tag], [data-ads-rest]):not([data-ads-hidden])'));
          return {
            shown: seen.length > 1,
            cut: seen.filter((element) => element.getBoundingClientRect().left < box.left - 0.5).length,
            fromTheRight: Math.abs(seen[0].getBoundingClientRect().right - box.right) < 1
          };
        })
      )
      .toEqual({ shown: true, cut: 0, fromTheRight: true });
  });
});

test.describe('Select on a touch screen', () => {
  test.use({ hasTouch: true });

  test('the list stays open while a finger scrolls the page, and closes on a tap outside, or on choosing an option', async ({ page }) => {
    const open = () => page.locator('.ads-popup:not([hidden])').count();
    const field = await box(rootOf(page.getByTestId('single')));
    await page.touchscreen.tap(field.x + 20, field.y + field.height / 2);
    await expect.poll(open).toBe(1);

    // A finger goes down outside and the browser takes it for scrolling: it cancels the pointer.
    const outside = { x: 5, y: 5 };
    await page.evaluate(({ x, y }) => {
      const target = document.elementFromPoint(x, y) ?? document.body;
      const init = { bubbles: true, cancelable: true, composed: true, pointerType: 'touch', pointerId: 1, clientX: x, clientY: y };
      target.dispatchEvent(new PointerEvent('pointerdown', init));
      target.dispatchEvent(new PointerEvent('pointercancel', init));
    }, outside);
    await page.waitForTimeout(200);
    expect(await open()).toBe(1);

    // A tap outside, with the finger coming up in place, closes it.
    await page.touchscreen.tap(outside.x, outside.y);
    await expect.poll(open).toBe(0);

    // A tap on an option chooses it and closes the list.
    await page.touchscreen.tap(field.x + 20, field.y + field.height / 2);
    await expect.poll(open).toBe(1);
    await optionsOf(page).filter({ hasText: 'Sad' }).tap();
    await expect(page.getByTestId('single-value')).toHaveText('sad');
    await expect.poll(open).toBe(0);
  });
});

test.describe('Select with little room', () => {
  test.beforeEach(async ({ page }) => {
    // Another hash alone does not load the page again.
    await page.goto('/#select-tight');
    await page.reload();
    await expect(page.getByTestId('typed')).toBeVisible();
  });

  test('a long text beside the value is cut: every part stays inside and the value keeps room', async ({ page }) => {
    const faults = await page.getByTestId('long').evaluate((list) => {
      const out: string[] = [];
      for (const root of list.children) {
        const edge = root.getBoundingClientRect();
        const name = root.querySelector('[role="combobox"]')!.getAttribute('aria-label');
        if (edge.width > 260.5) out.push(`${name}: ${edge.width}px wide`);
        const room = root.querySelector('.ads-select-content')!.getBoundingClientRect().width;
        if (room < 30) out.push(`${name}: ${room}px for the value`);
        for (const part of root.querySelectorAll('.ads-select-prefix, .ads-select-suffix, .ads-select-clear, .ads-select-content, .ads-select-tag, .ads-select-tag-text, .ads-select-tag-remove')) {
          const r = part.getBoundingClientRect();
          if (r.left < edge.left - 0.5 || r.right > edge.right + 0.5) out.push(`${name}: ${part.className} is outside`);
        }
      }
      return out;
    });
    expect(faults).toEqual([]);
  });

  test('a short text beside the value stays whole: the value gives up its room first', async ({ page }) => {
    const cut = await page.getByTestId('short').locator('.ads-select-text').evaluateAll((all) =>
      all.map((part) => {
        const range = document.createRange();
        range.selectNodeContents(part);
        return { text: part.textContent, cut: range.getBoundingClientRect().width - part.getBoundingClientRect().width > 0.1 };
      })
    );
    expect(cut).toEqual([{ text: 'kg', cut: false }, { text: 'USD', cut: false }]);
  });

  test('a long text typed in a field with tags stays in the field and does not widen the page', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    const field = page.getByTestId('typed');
    await field.fill('w'.repeat(80));
    const edge = await box(rootOf(field));
    const input = await box(field);
    expect(edge.width).toBe(260);
    expect(input.x + input.width).toBeLessThanOrEqual(edge.x + edge.width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });

  test('a long text as the mark of the selected option has room and is cut; the options keep one width', async ({ page }) => {
    await page.getByTestId('mark').click();
    const rows = await optionsOf(page).evaluateAll((all) =>
      all.map((row) => {
        const mark = row.querySelector('.ads-select-option-state') as HTMLElement;
        const text = mark.querySelector('.ads-select-text');
        const lines = document.createRange();
        if (text) lines.selectNodeContents(text);
        return {
          mark: Math.round(mark.getBoundingClientRect().width),
          lines: text ? new Set([...lines.getClientRects()].map((rect) => Math.round(rect.top))).size : 0,
          inside: mark.getBoundingClientRect().right <= row.getBoundingClientRect().right
        };
      })
    );
    expect(rows.map((row) => row.lines)).toEqual([0, 1, 0]);
    for (const row of rows) {
      expect(row.mark).toBeGreaterThan(40);
      expect(row.mark).toBe(rows[0]!.mark);
      expect(row.inside).toBe(true);
    }
  });

  test('letters that go under the line are not cut in a tag of any size', async ({ page }) => {
    const cut = await page.getByTestId('letters').locator('.ads-select-tag-text').evaluateAll((all) =>
      all.map((text) => {
        const range = document.createRange();
        range.selectNodeContents(text);
        const style = getComputedStyle(text);
        const pen = document.createElement('canvas').getContext('2d')!;
        pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const measured = pen.measureText('gypq');
        const baseline = range.getBoundingClientRect().top + measured.fontBoundingBoxAscent;
        return baseline + measured.actualBoundingBoxDescent - text.getBoundingClientRect().bottom;
      })
    );
    expect(cut).toHaveLength(3);
    expect(Math.max(...cut)).toBeLessThanOrEqual(0.25);
  });

  test('a tag as wide as the field takes one row until something is typed; the caret stays in the field', async ({ page }) => {
    const root = page.getByTestId('rows').locator('.ads-select');
    const field = root.getByRole('combobox');
    expect((await box(root)).height).toBe(32);
    await field.focus();
    expect((await box(root)).height).toBe(32);
    const caret = await box(field);
    const arrow = await box(root.locator('.ads-select-suffix'));
    expect(caret.x).toBeLessThan(arrow.x);
    await field.pressSequentially('abc');
    expect((await box(root)).height).toBeGreaterThan(32);
    await field.fill('');
    expect((await box(root)).height).toBe(32);
  });

  test('status: a focused field draws the focus outline on every variant', async ({ page }) => {
    const color = await resolveToken(page, 'outline-color', '--ads-color-focus-outline');
    for (const status of ['error', 'warning']) {
      for (const variant of ['outlined', 'filled', 'borderless', 'underlined']) {
        const field = page.getByTestId(`${status}-${variant}`);
        const root = rootOf(field);
        expect(await computed(root, 'outline-style')).toBe('none');
        await field.focus();
        await expect(root, `${status} ${variant}`).toHaveCSS('outline-style', 'solid');
        await expect(root).toHaveCSS('outline-width', '2px');
        await expect(root).toHaveCSS('outline-color', color);
      }
    }
  });

  test('the ellipsis of a long placeholder has the color of the placeholder', async ({ page }) => {
    // The ellipsis takes the color of the element that cuts the text.
    expect(await computed(page.getByTestId('placeholder'), 'color')).toBe(await resolveToken(page, 'color', '--ads-input-placeholder'));
  });
});

test.describe('Select in the surroundings that a test sets', () => {
  type Patch = { scene?: string; props?: Record<string, unknown>; value?: unknown; width?: string };
  const set = (page: Page, patch: Patch) =>
    page.evaluate((next) => (window as unknown as { __selectCases: { set(patch: unknown): void } }).__selectCases.set(next), patch);
  const field = (page: Page) => page.getByTestId('field');
  const option = (page: Page, name: string) => panelOf(page).getByRole('option', { name, exact: true });
  const names = (count: number) => Array.from({ length: count }, (_, index) => `Option ${index}`);

  test.beforeEach(async ({ page }) => {
    await page.goto('/#select-cases');
    // The other stand is a hash away: the page is not loaded anew by itself.
    await page.reload();
    await expect(field(page)).toBeVisible();
  });

  test('the selected option is in view each time the list opens, not only the first one', async ({ page }) => {
    await set(page, { props: { options: names(60) }, value: 'Option 40' });
    for (let opening = 1; opening <= 3; opening++) {
      await field(page).click();
      await expect(option(page, 'Option 40'), `opening ${opening}`).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Escape');
      await expect(page.getByRole('listbox')).toBeHidden();
    }
  });

  for (const scene of ['modal', 'drawer']) {
    test(`a low screen: every option of a list opened in a ${scene} can be brought into view`, async ({ page }) => {
      await page.setViewportSize({ width: 667, height: 375 });
      await set(page, { scene, props: { options: names(20) } });
      for (const name of ['first', 'second', 'third']) {
        await page.getByTestId(name).click();
        for (const [key, text] of [['End', 'Option 19'], ['Home', 'Option 0']] as const) {
          await page.keyboard.press(key);
          await expect(option(page, text), `${name}, ${key}`).toBeInViewport({ ratio: 1 });
        }
        await page.keyboard.press('Escape');
        await expect(page.getByRole('listbox')).toBeHidden();
      }
    });
  }

  test('a list that gets lower keeps the highlighted option in view, unless the user scrolled away from it', async ({ page }) => {
    await page.setViewportSize({ width: 667, height: 300 });
    await set(page, { scene: 'panel', props: { options: names(60) }, value: 'Option 40' });
    // The first time, the height of what the panel holds besides the list is known only when the list is already open.
    for (let opening = 1; opening <= 2; opening++) {
      await field(page).click();
      await expect(option(page, 'Option 40'), `opening ${opening}`).toBeInViewport({ ratio: 1 });
      await page.waitForTimeout(100);
      await expect(option(page, 'Option 40'), `opening ${opening}, settled`).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Escape');
      await expect(page.getByRole('listbox')).toBeHidden();
    }
    // The window gets lower, as a phone that is turned.
    const list = page.getByRole('listbox');
    await page.setViewportSize({ width: 667, height: 700 });
    await field(page).click();
    await expect.poll(async () => (await box(list)).height).toBe(256);
    await page.setViewportSize({ width: 667, height: 260 });
    await expect.poll(async () => (await box(list)).height).toBeLessThan(200);
    await expect(option(page, 'Option 40')).toBeInViewport({ ratio: 1 });
    // The list was scrolled by hand, up or down: it stays where the user left it.
    for (const top of [0, 1600]) {
      await page.setViewportSize({ width: 667, height: 700 });
      await expect.poll(async () => (await box(list)).height).toBe(256);
      await list.evaluate((element, to) => (element.scrollTop = to), top);
      await page.setViewportSize({ width: 667, height: 260 });
      await expect.poll(async () => (await box(list)).height).toBeLessThan(200);
      await page.waitForTimeout(100);
      expect(await list.evaluate((element) => element.scrollTop)).toBe(top);
    }
  });

  test('the focus comes back to the field when an input of the panel had it and the list closes', async ({ page }) => {
    await set(page, { scene: 'panel' });
    const inside = panelOf(page).getByLabel('New item');
    await field(page).click();
    await inside.click();
    await option(page, 'Beta').click();
    await expect(page.getByTestId('value')).toHaveText('"Beta"');
    await expect(field(page)).toBeFocused();

    await field(page).click();
    await inside.click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toBeHidden();
    await expect(field(page)).toBeFocused();
    await expect(page.getByTestId('blurs')).toHaveText('0');

    // A press elsewhere takes the focus along.
    await field(page).click();
    await inside.click();
    await page.getByRole('button', { name: 'Before' }).click();
    await expect(page.getByRole('listbox')).toBeHidden();
    await expect(field(page)).not.toBeFocused();
    await expect(page.getByTestId('blurs')).toHaveText('1');
  });

  test('a press on the label of a FormItem puts the focus in a field that does not search', async ({ page }) => {
    await set(page, { scene: 'form' });
    await page.locator('label', { hasText: 'Letter' }).click();
    await expect(field(page)).toBeFocused();
    await expect(page.getByRole('listbox')).toBeHidden();
  });

  test('the arrow keys go on while the pointer rests on the list that they scroll', async ({ page }) => {
    await set(page, { props: { options: names(60) } });
    await field(page).click();
    await option(page, 'Option 3').hover();
    const seen: string[] = [];
    for (let index = 4; index < 18; index++) {
      await page.keyboard.press('ArrowDown');
      // A calm rhythm: WebKit sends a mouse move of its own some time after the scroll, and that must change nothing.
      await page.waitForTimeout(200);
      seen.push((await panelOf(page).locator('.ads-select-option-active').innerText()).trim());
    }
    expect(seen).toEqual(names(18).slice(4));
    // The pointer that does move takes the highlight again.
    const under = (await optionsOf(page).nth(15).boundingBox())!;
    await page.mouse.move(under.x + 20, under.y + under.height / 2);
    await expect(optionsOf(page).nth(15)).toHaveClass(/ads-select-option-active/);
  });

  test('a list opened with the keyboard under a resting pointer keeps the highlight on the selected option', async ({ page }) => {
    await set(page, { props: { options: names(60) }, value: 'Option 40' });
    await field(page).click();
    const middle = await box(panelOf(page));
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).toBeHidden();
    // Each opening scrolls the list to the selected option, and WebKit answers with a mouse move of its own.
    await page.mouse.move(middle.x + 40, middle.y + middle.height / 2);
    for (let opening = 1; opening <= 2; opening++) {
      await page.keyboard.press('Enter');
      await expect(option(page, 'Option 40')).toBeInViewport({ ratio: 1 });
      await page.waitForTimeout(300);
      await expect(option(page, 'Option 40'), `opening ${opening}`).toHaveClass(/ads-select-option-active/);
      await page.keyboard.press('Enter');
      await expect(page.getByRole('listbox')).toBeHidden();
      await expect(page.getByTestId('value')).toHaveText('"Option 40"');
    }
  });

  test('a small field with tags and a prefix has the height of its size', async ({ page }) => {
    for (const [size, height] of [['small', 24], ['medium', 32], ['large', 40]] as const) {
      for (const mode of ['multiple', 'tags']) {
        await set(page, { props: { mode, size, prefix: 'P', suffix: 'S', options: ['Alpha'] }, value: ['Alpha'] });
        await expect(rootOf(field(page))).toHaveClass(new RegExp(`ads-select-${size}`));
        expect((await box(rootOf(field(page)))).height, `${size} ${mode}`).toBe(height);
      }
    }
  });

  test('choosing the longest option does not change the width of the list', async ({ page }) => {
    const long = 'International Business and Management Studies, evening course';
    for (const mode of ['default', 'multiple']) {
      await set(page, { width: '160px', props: { mode, options: ['Alpha', long] }, value: undefined });
      await field(page).click();
      const before = (await box(panelOf(page))).width;
      await option(page, long).click();
      if (mode === 'default') await field(page).click();
      await expect(option(page, long)).toHaveAttribute('aria-selected', 'true');
      expect((await box(panelOf(page))).width, mode).toBe(before);
      await page.keyboard.press('Escape');
      await expect(page.getByRole('listbox')).toBeHidden();
    }
  });

  // What the eye gets: the pixel at the free end of a row, so that any way to paint it counts.
  const shade = async (page: Page, name: string) => {
    const row = (await option(page, name).boundingBox())!;
    const png = (await page.screenshot({ clip: { x: row.x + row.width / 2, y: row.y + row.height / 2, width: 1, height: 1 } })).toString('base64');
    return page.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const context = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d')!;
      context.drawImage(image, 0, 0);
      return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)];
    }, png);
  };
  const distance = (a: number[], b: number[]) => Math.max(...a.map((channel, index) => Math.abs(channel - b[index])));

  test('the highlight is seen on a selected option, moved by the keys and by the pointer, in both themes', async ({ page }) => {
    for (const theme of ['light', 'dark']) {
      await page.evaluate((name) => document.documentElement.setAttribute('data-theme', name), theme);
      await set(page, { width: '400px', props: { mode: 'multiple', options: ['Alpha', 'Beta', 'Gamma', 'Delta'] }, value: ['Beta', 'Gamma'] });
      await field(page).focus();
      await page.keyboard.press('ArrowDown');
      await expect(option(page, 'Alpha')).toHaveClass(/ads-select-option-active/);
      const highlight = distance(await shade(page, 'Alpha'), await shade(page, 'Delta'));
      await page.keyboard.press('ArrowDown');
      await expect(option(page, 'Beta')).toHaveClass(/ads-select-option-active/);
      // At least as far from the other selected options as the highlight of an option that is not selected is from the rest.
      expect(distance(await shade(page, 'Beta'), await shade(page, 'Gamma')), `${theme}, keys`).toBeGreaterThanOrEqual(highlight - 1);
      // Still seen as selected.
      expect(distance(await shade(page, 'Beta'), await shade(page, 'Alpha')), `${theme}, selected`).toBeGreaterThanOrEqual(8);
      await option(page, 'Gamma').hover({ position: { x: 20, y: 10 } });
      await expect(option(page, 'Gamma')).toHaveClass(/ads-select-option-active/);
      expect(distance(await shade(page, 'Gamma'), await shade(page, 'Beta')), `${theme}, pointer`).toBeGreaterThanOrEqual(highlight - 1);
      await page.keyboard.press('Escape');
      await expect(page.getByRole('listbox')).toBeHidden();
    }
  });

  test('the highlight on a selected option keeps the colors an app gives that option', async ({ page }) => {
    await page.addStyleTag({
      content: ':root { --ads-select-option-selected-bg: #1677ff; --ads-select-option-selected-color: #fff; --ads-select-option-active-bg: #f0f0f0; }'
    });
    await set(page, { width: '400px', props: { mode: 'multiple', options: ['Alpha', 'Beta', 'Gamma'] }, value: ['Alpha', 'Beta'] });
    await field(page).focus();
    await page.keyboard.press('ArrowDown');
    await expect(option(page, 'Alpha')).toHaveClass(/ads-select-option-active/);
    const [active, resting] = [await shade(page, 'Alpha'), await shade(page, 'Beta')];
    expect(resting).toEqual([22, 119, 255]);
    // White over the blue at 8%: seen, and still the blue on which white text reads.
    expect(distance(active, [41, 130, 255])).toBeLessThanOrEqual(2);
  });

  test('a long value or placeholder does not widen the field, its place or the page', async ({ page }) => {
    const long = 'International Business and Management Studies, evening course';
    // Longer than the 10em a field asks for, so a still longer text must change nothing.
    const medium = 'International Business School';
    const cases: Array<[string, Record<string, unknown>, 'value' | 'placeholder']> = [
      ['single', {}, 'value'],
      ['with a search', { showSearch: true }, 'value'],
      ['with a prefix', { prefix: 'P', allowClear: true }, 'value'],
      ['large', { size: 'large' }, 'value'],
      ['placeholder', {}, 'placeholder'],
      ['placeholder of a search', { showSearch: true }, 'placeholder']
    ];
    await page.setViewportSize({ width: 360, height: 800 });
    const root = page.getByTestId('grows').locator('.ads-select');
    const widths = () =>
      page.evaluate(() => [
        ...['grows', 'column', 'filters'].map((id) => Math.round(document.querySelector(`[data-testid="${id}"] .ads-select`)!.getBoundingClientRect().width)),
        document.documentElement.scrollWidth
      ]);
    for (const [name, props, kind] of cases) {
      const show = async (text: string) => {
        const placeholder = kind === 'placeholder' ? text : undefined;
        await set(page, { scene: 'places', width: 'auto', props: { options: [medium, long], ...props, placeholder }, value: kind === 'value' ? text : undefined });
        await expect(root.locator(kind === 'value' ? '.ads-select-item' : '.ads-select-placeholder')).toHaveText(text);
      };
      await show(medium);
      const before = await widths();
      expect(before[3], `${name}: the page`).toBe(360);
      await show(long);
      // A table gives a column with a long text more of its own room, as with any text, but the page keeps its width.
      expect(await widths(), name).toEqual(before);
    }
  });

  /** How many pixels of a text its box does not show. The text of a single field is inline, so the box is the part around it. */
  const missing = (text: Locator) =>
    text.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const place = element.closest('.ads-select-tag-text, .ads-select-content')!;
      return range.getBoundingClientRect().width - place.getBoundingClientRect().width;
    });

  test('a value of a usual length stays whole beside an input that wants the whole row', async ({ page }) => {
    for (const width of [300, 1000]) {
      await page.setViewportSize({ width, height: 800 });
      await set(page, { scene: 'places', width: 'auto', props: { options: ['Medium value'] }, value: 'Medium value' });
      const text = page.getByTestId('filters').locator('.ads-select-item');
      await expect(text).toHaveText('Medium value');
      expect(await missing(text), `${width}px`).toBeLessThanOrEqual(0.5);
    }
  });

  test('a field with the width of its content is as wide as its text, up to the room there is', async ({ page }) => {
    const long = 'International Business and Management Studies, evening course';
    const root = page.getByTestId('content').locator('.ads-select');
    for (const mode of ['default', 'multiple']) {
      const valueOf = (text: string) => (mode === 'multiple' ? [text] : text);
      await page.setViewportSize({ width: 800, height: 800 });
      await set(page, { scene: 'places', width: 'auto', props: { mode, options: ['Beta', long] }, value: valueOf('Beta') });
      await expect(root).toContainText('Beta');
      expect((await box(root)).width, mode).toBeLessThan(100);
      await set(page, { value: valueOf(long) });
      await expect(root).toContainText('International');
      expect(await missing(root.locator(mode === 'multiple' ? '.ads-select-tag-text' : '.ads-select-item')), `${mode}: the text is whole`).toBeLessThanOrEqual(0.5);
      // One row: a tag does not wrap for want of a pixel.
      expect((await box(root)).height, mode).toBe(32);
    }
    // A single field gives way in a narrow place; a tag keeps its width, as in every field with tags.
    await set(page, { props: { options: ['Beta', long] }, value: long });
    await page.setViewportSize({ width: 300, height: 800 });
    await expect(root.locator('.ads-select-item')).toHaveText(long);
    expect((await box(root)).width).toBeLessThanOrEqual((await box(page.getByTestId('content'))).width);
  });
});
