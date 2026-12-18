import { expect, test, type Locator } from '@playwright/test';

// Tabs in a real browser (specs/tabs.md): the sizes, the strip, the scrolling bar, the "…" list, the close buttons.
// The `TabsLab` page (e2e/fixtures/TabsLab.svelte) holds fixed scenes.

const box = (locator: Locator) =>
  locator.evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  });
const tabOf = (root: Locator, name: string) => root.getByRole('tab', { name, exact: true });
const scroller = (root: Locator) => root.locator('.ads-tabs-scroller');
const more = (root: Locator) => root.locator('.ads-tabs-more');

/** The tabs that are fully in the view of the bar. */
const seen = (root: Locator) =>
  root.evaluate((element) => {
    const view = element.querySelector('.ads-tabs-scroller')!.getBoundingClientRect();
    return [...element.querySelectorAll('[role="tab"]')]
      .filter((tab) => {
        const r = tab.getBoundingClientRect();
        return r.left >= view.left - 1 && r.right <= view.right + 1 && r.top >= view.top - 1 && r.bottom <= view.bottom + 1;
      })
      .map((tab) => Number(tab.textContent!.replace(/\D/g, '')));
  });

test.beforeEach(async ({ page }) => {
  await page.goto('/#tabs');
  await expect(page.getByTestId('line-medium')).toBeVisible();
});

// Firefox stops at a box that scrolls; found in a Card in a Modal.
test('A11y: a bar that scrolls is no Tab stop of its own', async ({ page }) => {
  const root = page.getByTestId('far');
  await tabOf(root, 'Tab 1').evaluate((element) => element.closest('[data-testid]')!.insertAdjacentHTML('beforebegin', '<button id="before">before</button>'));
  await page.locator('#before').focus();
  await page.keyboard.press('Tab');
  await expect(root.getByRole('tab', { selected: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(more(root)).toBeFocused();
});

test.describe('Tabs: B7 the sizes', () => {
  for (const [scene, height] of [
    ['line-small', 38], ['line-medium', 46], ['line-large', 56], ['card-small', 32], ['card-medium', 40], ['card-large', 48]
  ] as const) {
    test(`${scene}: the bar is ${height} high, the panel 16 under it`, async ({ page }) => {
      const root = page.getByTestId(scene);
      const header = await box(root.locator('.ads-tabs-header'));
      expect(header.h).toBeCloseTo(height, 0);
      const [first, second] = [await box(tabOf(root, 'Tab 1')), await box(tabOf(root, 'Tab 2'))];
      expect(first.h).toBeCloseTo(height, 0);
      expect(first.x).toBeCloseTo(header.x, 0);
      expect(second.x - first.right).toBeCloseTo(scene.startsWith('line') ? 32 : 2, 0);
      expect((await box(root.getByRole('tabpanel'))).y - header.bottom).toBeCloseTo(16, 0);
    });
  }

  test('the four sides', async ({ page }) => {
    for (const type of ['line', 'card']) {
      for (const side of ['top', 'end', 'bottom', 'start']) {
        const root = page.getByTestId(`${type}-${side}`);
        const header = await box(root.locator('.ads-tabs-header'));
        const panel = await box(root.getByRole('tabpanel'));
        if (side === 'top') expect(panel.y, side).toBeGreaterThan(header.bottom);
        if (side === 'bottom') expect(panel.bottom, side).toBeLessThan(header.y);
        if (side === 'start') expect(panel.x - header.right, side).toBeCloseTo(24, 0);
        if (side === 'end') expect(header.x - panel.right, side).toBeCloseTo(24, 0);
      }
    }
    const root = page.getByTestId('line-start');
    const [first, second] = [await box(tabOf(root, 'Tab 1')), await box(tabOf(root, 'Tab 2'))];
    expect(first.h).toBeCloseTo(38, 0);
    expect(second.y - first.bottom).toBeCloseTo(16, 0);
  });

  test('centered while the tabs fit; from the start when they do not', async ({ page }) => {
    const root = page.getByTestId('centered');
    const header = await box(root.locator('.ads-tabs-header'));
    const [first, last] = [await box(tabOf(root, 'Tab 1')), await box(tabOf(root, 'Tab 3'))];
    expect(first.x - header.x).toBeCloseTo(header.right - last.right, 0);
    const far = page.getByTestId('far');
    await scroller(far).evaluate((element) => (element.scrollLeft = 0));
    await expect.poll(() => seen(far)).toContain(1);
  });

  // Found in the check in three views: in a flex row the bar was as wide as its tabs, and `centered` centered nothing.
  test('the bar fills its container in a flex row, and leaves room for a neighbor', async ({ page }) => {
    expect((await box(page.getByTestId('in-row').locator('.ads-tabs-header'))).w).toBe(600);
    const beside = await box(page.getByTestId('beside'));
    const neighbor = await box(page.getByRole('button', { name: 'beside' }));
    expect(neighbor.right - beside.x).toBeCloseTo(600, 0);
    expect(neighbor.x - beside.right).toBeCloseTo(8, 0);
  });

  // Found in the check in three views: a long text pushed the tabs and itself out of the bar.
  test('long extra content stays in the bar and leaves room for the tabs', async ({ page }) => {
    const root = page.getByTestId('long-extra');
    const bar = await box(root);
    expect((await box(root.locator('.ads-tabs-extra-end'))).right).toBeLessThanOrEqual(bar.right + 1);
    expect((await box(root.locator('.ads-tabs-track'))).w).toBeGreaterThanOrEqual(79);
  });

  // Found in the check in three views: the bar could be scrolled far past the last tab.
  test('a strip longer than its tab is cut to the tab', async ({ page }) => {
    const root = page.getByTestId('huge-strip');
    expect((await box(root.locator('.ads-tabs-indicator'))).w).toBeCloseTo((await box(tabOf(root, 'Tab 1'))).w, 0);
    expect(await scroller(root).evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
  });

  // Found in the second check in three views: the page got as wide as all the tabs together, and "…" never came.
  test('many tabs do not widen a column or a grid cell of a page', async ({ page }) => {
    for (const [column, id] of [['page-column', 'in-column'], ['page-grid', 'in-grid']] as const) {
      const outer = await box(page.getByTestId(column));
      expect((await box(page.getByTestId(id))).right, id).toBeLessThanOrEqual(outer.right + 1);
      await expect(more(page.getByTestId(id)), id).toBeVisible();
    }
  });

  test('tabBarStyle takes the gray line away', async ({ page }) => {
    await expect(page.getByTestId('line-medium').locator('.ads-tabs-header')).toHaveCSS('border-bottom-width', '1px');
    await expect(page.getByTestId('plain-bar').locator('.ads-tabs-header')).toHaveCSS('border-bottom-style', 'none');
  });

  test('a change of the tab moves nothing', async ({ page }) => {
    const root = page.getByTestId('mixed');
    // Against the bar, because the press may scroll the page.
    const places = async () => {
      const bar = await box(root.locator('.ads-tabs-header'));
      const each = [await box(root), await box(tabOf(root, 'A')), await box(tabOf(root, 'C'))];
      return each.map((one) => [one.x - bar.x, one.y - bar.y, one.w, one.h].map(Math.round));
    };
    const before = await places();
    await tabOf(root, 'A').click();
    await expect(tabOf(root, 'A')).toHaveAttribute('aria-selected', 'true');
    expect(await places()).toEqual(before);
  });
});

test.describe('Tabs: B8 the strip', () => {
  test('lies under the selected tab, over the gray line', async ({ page }) => {
    const root = page.getByTestId('line-medium');
    const [strip, tab, header] = [await box(root.locator('.ads-tabs-indicator')), await box(tabOf(root, 'Tab 1')), await box(root.locator('.ads-tabs-header'))];
    expect([strip.x, strip.w, strip.h]).toEqual([tab.x, tab.w, 2]);
    expect(strip.bottom).toBeCloseTo(header.bottom, 0);
    const color = await tabOf(root, 'Tab 1').evaluate((element) => getComputedStyle(element).color);
    await expect(root.locator('.ads-tabs-indicator')).toHaveCSS('background-color', color);
  });

  test('size and align', async ({ page }) => {
    const root = page.getByTestId('strip');
    const [strip, tab] = [await box(root.locator('.ads-tabs-indicator')), await box(tabOf(root, 'Tab 1'))];
    expect(Math.abs(strip.w - tab.w / 2)).toBeLessThan(1);
    expect(strip.right).toBeCloseTo(tab.right, 0);
  });

  test('slides from the tab before it', async ({ page }) => {
    const root = page.getByTestId('mixed');
    // In one turn of the page: the press, and where the strip is at the start of its way.
    const start = await root.evaluate(async (element) => {
      const old = element.querySelector('.ads-tabs-indicator')!.getBoundingClientRect();
      element.querySelector<HTMLElement>('[role="tab"]')!.click();
      await Promise.resolve();
      const strip = element.querySelector('.ads-tabs-indicator')!;
      const [animation] = strip.getAnimations();
      if (!animation) return null;
      animation.pause();
      animation.currentTime = 0;
      const now = strip.getBoundingClientRect();
      animation.finish();
      return { old: [old.left, old.width], now: [now.left, now.width] };
    });
    expect(start).not.toBeNull();
    // WebKit puts the short strip on whole pixels before it is stretched, and the stretch makes a fraction of a pixel larger.
    for (const index of [0, 1]) expect(Math.abs(start!.now[index]! - start!.old[index]!)).toBeLessThan(2);
    const [strip, tab] = [await box(root.locator('.ads-tabs-indicator')), await box(tabOf(root, 'A'))];
    expect(strip.x).toBeCloseTo(tab.x, 0);
  });

  test('slides along a column, and not at all with animated false', async ({ page }) => {
    const moving = (id: string) =>
      page.getByTestId(id).evaluate(async (element) => {
        element.querySelectorAll<HTMLElement>('[role="tab"]')[2]!.click();
        await Promise.resolve();
        const [animation] = element.querySelector('.ads-tabs-indicator')!.getAnimations();
        return animation ? String((animation.effect as KeyframeEffect).getKeyframes()[0]!.transform) : null;
      });
    expect(await moving('line-start')).toMatch(/^translateY\(-/);
    expect(await moving('still')).toBeNull();
  });

  test('does not move with reduced motion, nor at the first paint', async ({ page }) => {
    const moving = () => page.evaluate(() => document.getAnimations().filter((one) => (one.effect as KeyframeEffect).target?.matches('.ads-tabs-indicator')).length);
    expect(await moving()).toBe(0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await tabOf(page.getByTestId('mixed'), 'A').click();
    expect(await moving()).toBe(0);
  });
});

test.describe('Tabs: B9 to B11 too many tabs', () => {
  test('a vertical wheel moves the bar, then the page', async ({ page, browserName }) => {
    const root = page.getByTestId('many');
    await tabOf(root, 'Tab 1').hover();
    const top = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 120);
    await expect.poll(() => scroller(root).evaluate((element) => element.scrollLeft)).toBe(120);
    expect(await page.evaluate(() => scrollY)).toBe(top);
    await expect(page.getByTestId('scrolls')).toHaveText('right');
    await scroller(root).evaluate((element) => (element.scrollLeft = element.scrollWidth));
    await expect(root.locator('.ads-tabs-view')).not.toHaveClass(/ads-tabs-hidden-after/);
    // A wheel of WebKit under automation does not scroll the page here by itself.
    if (browserName === 'webkit') return;
    await page.mouse.wheel(0, 120);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(top);
  });

  test('ontabscroll names the side of the screen, in a column and in right-to-left too', async ({ page }) => {
    const said = page.getByTestId('scrolls');
    const by = (id: string, left: number, top: number) => scroller(page.getByTestId(id)).evaluate((element, [x, y]) => element.scrollBy(x!, y!), [left, top]);
    await by('many', 100, 0);
    await expect(said).toHaveText('right');
    await by('many', -50, 0);
    await expect(said).toHaveText('left');
    await by('rtl', -100, 0);
    await expect(said).toHaveText('rtl left');
    await by('rtl', 50, 0);
    await expect(said).toHaveText('rtl right');
    await by('column', 0, 60);
    await expect(said).toHaveText('column bottom');
    await by('column', 0, -30);
    await expect(said).toHaveText('column top');
  });

  test('a wheel down goes towards the last tab in right-to-left; a wheel up at the start is the page\'s', async ({ page }) => {
    const root = page.getByTestId('rtl');
    await tabOf(root, 'Tab 1').hover();
    await page.mouse.wheel(0, 120);
    await expect.poll(() => scroller(root).evaluate((element) => element.scrollLeft)).toBe(-120);
    // What the bar does with a wheel is asked directly: a zoom (Ctrl), a sideways wheel and a wheel at the start are not its own.
    const taken = await scroller(page.getByTestId('many')).evaluate((element) =>
      [{ deltaY: 50 }, { deltaY: -50 }, { deltaY: 50, ctrlKey: true }, { deltaY: 10, deltaX: 50 }].map((init) => {
        element.scrollLeft = 0;
        const event = new WheelEvent('wheel', { ...init, cancelable: true, bubbles: true });
        element.dispatchEvent(event);
        return event.defaultPrevented;
      })
    );
    expect(taken).toEqual([true, false, false, false]);
  });

  test('a shadow marks the end that hides tabs', async ({ page }) => {
    const view = page.getByTestId('many').locator('.ads-tabs-view');
    await expect(view).toHaveClass(/ads-tabs-hidden-after/);
    await expect(view).not.toHaveClass(/ads-tabs-hidden-before/);
    const rtl = page.getByTestId('rtl').locator('.ads-tabs-view');
    await expect(rtl).toHaveClass(/ads-tabs-hidden-before/);
    await expect(rtl).not.toHaveClass(/ads-tabs-hidden-after/);
  });

  test('the selected tab is in view at once, and the page did not scroll', async ({ page }) => {
    await expect.poll(() => seen(page.getByTestId('far'))).toContain(15);
    await expect.poll(() => seen(page.getByTestId('column'))).toContain(9);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    expect((await box(page.getByTestId('column'))).h).toBe(200);
  });

  // Found in the second check in three views: every update of the page took the bar back to the selected tab.
  test('an update of a label leaves the bar where the user scrolled it', async ({ page }) => {
    const root = page.getByTestId('counter');
    await scroller(root).evaluate((element) => (element.scrollLeft = 500));
    await expect(root.locator('.ads-tabs-view')).toHaveClass(/ads-tabs-hidden-before/);
    await page.getByRole('button', { name: 'message' }).click();
    await expect(root.getByRole('tab').first()).toHaveText('Tab 1 (1)');
    // Two frames: a scroll back would have started.
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    expect(await scroller(root).evaluate((element) => element.scrollLeft)).toBe(500);
  });

  // Found in the second check in three views, in Firefox.
  test('the selected tab stays in view when the bar goes to another side', async ({ page }) => {
    const root = page.getByTestId('turned');
    await expect.poll(() => seen(root)).toContain(15);
    for (let index = 0; index < 3; index++) {
      await page.getByRole('button', { name: 'turn', exact: true }).click();
      await expect(root.getByRole('tablist')).toHaveAttribute('aria-orientation', index % 2 ? 'horizontal' : 'vertical');
      await page.waitForTimeout(700);
      expect(await seen(root), `turn ${index + 1}`).toContain(15);
    }
  });

  test('a bar that was hidden is measured when it is shown', async ({ page }) => {
    await page.getByRole('button', { name: 'show', exact: true }).click();
    await expect(more(page.getByTestId('late'))).toBeVisible();
    await expect.poll(() => seen(page.getByTestId('late'))).toContain(12);
  });

  test('the "…" button goes when the tabs fit', async ({ page }) => {
    const root = page.getByTestId('many');
    await expect(more(root)).toBeVisible();
    await page.getByRole('button', { name: 'widen' }).click();
    await expect(more(root)).toBeHidden();
    expect((await seen(root)).length).toBe(20);
  });

  test('its list has exactly the tabs that are not fully seen, and a choice brings one into view', async ({ page }) => {
    const root = page.getByTestId('many');
    await scroller(root).evaluate((element) => (element.scrollLeft = 200));
    await expect(root.locator('.ads-tabs-view')).toHaveClass(/ads-tabs-hidden-before/);
    const inView = await seen(root);
    await more(root).hover();
    const items = page.getByRole('menuitem');
    await expect(items.first()).toBeVisible();
    const listed = (await items.allTextContents()).map((text) => Number(text.replace(/\D/g, '')));
    expect([...inView, ...listed].sort((a, b) => a - b)).toEqual(Array.from({ length: 20 }, (_, index) => index + 1));
    await expect(page.getByRole('menu')).toHaveCSS('height', '200px');
    await items.last().click();
    await expect(tabOf(root, 'Tab 20')).toHaveAttribute('aria-selected', 'true');
    await expect(tabOf(root, 'Tab 20')).toBeFocused();
    await expect.poll(() => seen(root)).toContain(20);
  });

  test('arrows bring the tab into view, in right-to-left too', async ({ page }) => {
    for (const [id, key] of [['many', 'ArrowLeft'], ['rtl', 'ArrowRight']] as const) {
      const root = page.getByTestId(id);
      await tabOf(root, 'Tab 1').focus();
      await page.keyboard.press(key);
      await expect(tabOf(root, 'Tab 20')).toBeFocused();
      await expect.poll(() => seen(root), id).toContain(20);
    }
  });

  test('a bar as wide as its tabs does not flicker at a fraction of a pixel', async ({ page }) => {
    const changes = await page.getByTestId('natural').evaluate(async (element) => {
      let count = 0;
      const button = element.querySelector('.ads-tabs-more')!;
      const observer = new MutationObserver((records) => (count += records.length));
      observer.observe(button, { attributes: true });
      for (let frame = 0; frame < 30; frame++) await new Promise(requestAnimationFrame);
      observer.disconnect();
      return count;
    });
    expect(changes).toBe(0);
    await expect(more(page.getByTestId('natural'))).toBeHidden();
  });
});

test.describe('Tabs: B12 editable-card', () => {
  test('each cross lies inside the end of its own tab', async ({ page }) => {
    for (const id of ['files', 'files-column']) {
      const root = page.getByTestId(id);
      const tabs = root.getByRole('tab');
      for (let index = 0; index < (await tabs.count()); index++) {
        const [tab, cross, label] = [await box(tabs.nth(index)), await box(root.locator('.ads-tabs-remove').nth(index)), await box(tabs.nth(index).locator('.ads-tabs-label'))];
        expect(cross.x, id).toBeGreaterThanOrEqual(label.right);
        expect(cross.right, id).toBeLessThanOrEqual(tab.right);
        expect(cross.y + cross.h / 2, id).toBeCloseTo(tab.y + tab.h / 2, 0);
      }
    }
  });

  // Found in the check in three views: "+" went past the bar and left no room for the tabs, the cross lay over the label.
  test('a long text as an icon is cut: the tabs and the labels keep their room', async ({ page }) => {
    const root = page.getByTestId('long-icons');
    expect((await box(root.locator('.ads-tabs-add'))).right).toBeLessThanOrEqual((await box(root)).right + 1);
    expect((await box(scroller(root))).w).toBeGreaterThan(40);
    const cross = root.locator('.ads-tabs-remove').first();
    await expect(cross).toHaveCSS('overflow-x', 'hidden');
    expect((await box(cross)).h).toBe(24);
    expect(await cross.evaluate((element) => element.scrollHeight)).toBeLessThanOrEqual(24);
  });

  test('add and close: the focus is never lost', async ({ page }) => {
    const root = page.getByTestId('files');
    const add = root.getByRole('button', { name: 'Add tab' });
    const [last, button] = [await box(tabOf(root, 'Tab 2')), await box(add)];
    expect(button.x - last.right).toBeCloseTo(2, 0);
    await add.focus();
    for (let index = 0; index < 8; index++) await page.keyboard.press('Enter');
    await expect(add).toBeFocused();
    await expect(more(root)).toBeVisible();
    // Still in the bar, after "…".
    expect((await box(add)).x).toBeGreaterThanOrEqual((await box(more(root))).right);
    expect((await box(add)).right).toBeLessThanOrEqual((await box(root)).right + 1);
    await expect.poll(async () => seen(root)).toContain(10);
    await tabOf(root, 'File 10').focus();
    await page.keyboard.press('Delete');
    await expect(tabOf(root, 'File 9')).toBeFocused();
    await expect(tabOf(root, 'File 9')).toHaveAttribute('aria-selected', 'true');
  });

  test('the focus ring is whole on every stop', async ({ page }) => {
    // The bar clips what goes past it: the ring of 4 px around a label has to stay inside.
    for (const id of ['line-small', 'line-medium', 'card-small', 'line-start', 'rtl']) {
      const root = page.getByTestId(id);
      const inside = await root.evaluate((element) => {
        const view = element.querySelector('.ads-tabs-scroller')!.getBoundingClientRect();
        const label = element.querySelector('.ads-tabs-tab-content')!.getBoundingClientRect();
        return [label.left - view.left, label.top - view.top, view.right - label.right, view.bottom - label.bottom].every((gap) => gap >= 4);
      });
      expect(inside, id).toBe(true);
    }
  });
});

test.describe('Tabs: touch', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 800 } });

  test('a tap selects; "…" is there on a phone, and a tap opens its list', async ({ page }) => {
    const root = page.getByTestId('many');
    await tabOf(root, 'Tab 2').tap();
    await expect(tabOf(root, 'Tab 2')).toHaveAttribute('aria-selected', 'true');
    await page.getByTestId('many').evaluate((element) => (element.parentElement!.style.width = '340px'));
    await more(root).tap();
    const items = page.getByRole('menuitem');
    await expect(items.first()).toBeVisible();
    // Found in the second check in three views: another tap on "…" did not close the list.
    await page.waitForTimeout(300);
    await more(root).tap();
    await expect(more(root)).toHaveAttribute('aria-expanded', 'false');
    await page.waitForTimeout(300);
    await more(root).tap();
    await expect(items.first()).toBeVisible();
    const list = await box(page.getByRole('menu'));
    expect(list.x).toBeGreaterThanOrEqual(0);
    expect(list.right).toBeLessThanOrEqual(390);
    await items.last().tap();
    await expect(tabOf(root, 'Tab 20')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('menu')).toBeHidden();
  });
});

