import { expect, test, type Page } from '@playwright/test';

// Components with no room where they were asked to be (`/#room`; specs/popup.md R2, specs/menu.md, specs/pagination.md R16).

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

async function open(page: Page, width: number): Promise<void> {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/#room');
  await expect(page.getByTestId('row')).toBeVisible();
}

/** The sides of a panel, and whether it covers its button. */
async function placeOf(page: Page, name: string) {
  const button = page.getByRole('button', { name, exact: true });
  await button.click();
  const frame = page.locator('.ads-popup:visible .ads-popup-frame');
  await expect(frame).toHaveCount(1);
  const [b, f] = [(await button.boundingBox())!, (await frame.boundingBox())!];
  return {
    side: await frame.getAttribute('data-side'),
    inside: f.x >= 0 && f.x + f.width <= page.viewportSize()!.width,
    covers: f.x < b.x + b.width && f.x + f.width > b.x && f.y < b.y + b.height && f.y + f.height > b.y
  };
}

test.describe('no room beside the button', () => {
  for (const width of [320, 390, 500]) {
    for (const name of ['tip', 'card', 'ask']) {
      test(`${name} at ${width} px: above the button, on the screen, and the button stays free`, async ({ page }) => {
        await open(page, width);
        expect(await placeOf(page, name)).toEqual({ side: 'top', inside: true, covers: false });
      });
    }
    test(`an aligned tip at ${width} px is moved along the button`, async ({ page }) => {
      await open(page, width);
      expect(await placeOf(page, 'edge')).toEqual({ side: 'bottom', inside: true, covers: false });
    });
  }

  test('with room, the tip stands where it was asked to', async ({ page }) => {
    await open(page, 1100);
    expect(await placeOf(page, 'tip')).toEqual({ side: 'right', inside: true, covers: false });
  });
});

test.describe('a bar of the Menu that is as wide as its entries', () => {
  const bar = (page: Page, name: string) => page.getByRole('menubar', { name });
  const shown = (page: Page, name: string) => bar(page, name).locator('> li:not([data-ads-hidden]):not([data-ads-more])').count();

  for (const name of ['Bar', 'Shrunk']) {
    test(`${name}: folds as many as it has to, and shows them again when there is room`, async ({ page }) => {
      await open(page, 1000);
      await expect.poll(() => shown(page, name)).toBe(5);
      const full = (await bar(page, name).boundingBox())!;
      await page.setViewportSize({ width: 360, height: 900 });
      await expect.poll(() => shown(page, name)).toBeLessThan(5);
      expect(await shown(page, name)).toBeGreaterThanOrEqual(2);
      const folded = (await bar(page, name).boundingBox())!;
      expect(folded.height).toBe(full.height);
      expect(await page.getByTestId('row').evaluate((row) => row.scrollWidth <= row.clientWidth)).toBe(true);
      await page.setViewportSize({ width: 1000, height: 900 });
      await expect.poll(() => shown(page, name)).toBe(5);
      expect((await bar(page, name).boundingBox())!.width).toBeCloseTo(full.width, 0);
    });
  }

  test('entries of a fractional width are all shown, and the bar does not blink', async ({ page }) => {
    await open(page, 1000);
    const seen = await page.evaluate(async () => {
      const bars = Array.from(document.querySelectorAll<HTMLElement>('.ads-menu-root.ads-menu-horizontal'));
      const counts = new Set<number>();
      for (let step = 0; step < 12; step++) {
        for (const one of bars) one.style.letterSpacing = `${step * 0.013}px`;
        for (let frame = 0; frame < 8; frame++) {
          await new Promise(requestAnimationFrame);
          // The first frames after the change may still be measured.
          if (frame > 3) for (const one of bars) counts.add(one.querySelectorAll(':scope > li[data-ads-top]:not([data-ads-hidden])').length);
        }
      }
      return [...counts];
    });
    expect(seen).toEqual([5]);
  });

  test('does not take more of the row than its entries need', async ({ page }) => {
    await open(page, 1000);
    const after = (await page.getByTestId('after').boundingBox())!;
    const menu = (await bar(page, 'Bar').boundingBox())!;
    expect(after.x).toBeCloseTo(menu.x + menu.width, 0);
    expect(after.x + after.width).toBeLessThan(700);
  });

  test('the entries behind "…" stay out of reach and its popup opens', async ({ page }) => {
    await open(page, 360);
    const more = bar(page, 'Bar').getByRole('menuitem', { name: 'More' });
    await expect(more).toBeVisible();
    const box = (await more.boundingBox())!;
    const edge = (await bar(page, 'Bar').boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(edge.x + edge.width + 1);
    await more.click();
    await expect(page.locator('.ads-popup:visible').getByRole('menuitemradio', { name: 'News' })).toBeVisible();
    expect(await bar(page, 'Bar').evaluate((element) => element.scrollWidth - element.clientWidth), 'nothing to scroll to').toBeLessThanOrEqual(0);
  });
});

test.describe('a row of pages wider than its place (R16)', () => {
  for (const width of [320, 390, 600]) {
    for (const name of ['Digits', 'Large', 'Options']) {
      test(`${name} at ${width} px stays in its place`, async ({ page }) => {
        await open(page, width);
        const past = await page.getByRole('navigation', { name }).evaluate((nav) => {
          const edge = nav.getBoundingClientRect();
          return Array.from(nav.querySelectorAll('li')).filter((item) => {
            const r = item.getBoundingClientRect();
            return r.width > 0 && (r.right > edge.right + 0.5 || r.left < edge.left - 0.5);
          }).length;
        });
        expect(past).toBe(0);
      });
    }
  }

  test('a row that fits is one line, and a row that does not has a second one', async ({ page }) => {
    await open(page, 320);
    const lines = (name: string) =>
      page.getByRole('navigation', { name }).evaluate((nav) => new Set(Array.from(nav.querySelectorAll('li')).filter((li) => li.offsetWidth).map((li) => li.offsetTop)).size);
    expect(await lines('Short')).toBe(1);
    expect(await lines('Digits')).toBe(2);
  });
});

test.describe('a submenu of a vertical Menu with no room on either side', () => {
  const lists = (page: Page) => page.locator('.ads-popup:visible ul.ads-menu-popup-list');
  const inside = (page: Page) =>
    lists(page).evaluateAll((all) => all.map((list) => list.getBoundingClientRect()).every((r) => r.left >= 0 && r.right <= document.documentElement.clientWidth));

  for (const width of [390, 420, 600]) {
    for (const name of ['Wide', 'Side']) {
      test(`${name} at ${width} px: both levels stay on the screen`, async ({ page }) => {
        await open(page, width);
        await page.getByRole('menu', { name, exact: true }).getByRole('menuitem', { name: 'Section' }).focus();
        await page.keyboard.press('ArrowRight');
        await expect(lists(page)).toHaveCount(1);
        await expect.poll(() => inside(page)).toBe(true);
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('ArrowRight');
        await expect(lists(page)).toHaveCount(2);
        await expect.poll(() => inside(page)).toBe(true);
      });
    }
  }

  test('with room it stands beside its title', async ({ page }) => {
    await open(page, 1000);
    const title = page.getByRole('menu', { name: 'Side', exact: true }).getByRole('menuitem', { name: 'Section' });
    await title.focus();
    await page.keyboard.press('ArrowRight');
    await expect(lists(page)).toHaveCount(1);
    const [t, l] = [(await title.boundingBox())!, (await lists(page).boundingBox())!];
    expect(l.x).toBeGreaterThanOrEqual(t.x + t.width);
  });

  test('the tip of a collapsed menu stays on the screen', async ({ page }) => {
    await open(page, 420);
    await page.getByRole('menu', { name: 'Folded' }).getByRole('menuitemradio').hover();
    const tip = page.locator('.ads-popup:visible .ads-menu-tip');
    await expect(tip).toBeVisible();
    await expect.poll(() => tip.evaluate((one) => { const r = one.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })).toBe(true);
  });

  test('a popup that opens under a resting pointer stays open, and closes when the pointer goes away', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open(page, 600);
    const title = page.getByRole('menu', { name: 'Wide', exact: true }).getByRole('menuitem', { name: 'Section' });
    await title.scrollIntoViewIfNeeded();
    const box = (await title.boundingBox())!;
    await page.mouse.move(box.x + box.width - 20, box.y + box.height / 2, { steps: 4 });
    await expect(lists(page)).toHaveCount(1);
    const states = await page.evaluate(async () => {
      const seen = new Set<string | null>();
      for (let frame = 0; frame < 60; frame++) {
        await new Promise(requestAnimationFrame);
        seen.add(document.querySelector('.ads-popup:not([hidden]) .ads-popup-frame')?.getAttribute('data-state') ?? null);
      }
      return [...seen];
    });
    expect(states).toEqual(['open']);
    await page.mouse.move(300, box.y - 60, { steps: 4 });
    await expect(lists(page)).toHaveCount(0);
  });

  test('an item of a popup that covers its title can be chosen with the mouse', async ({ page }) => {
    await open(page, 600);
    const title = page.getByRole('menu', { name: 'Wide', exact: true }).getByRole('menuitem', { name: 'Section' });
    await title.scrollIntoViewIfNeeded();
    const box = (await title.boundingBox())!;
    await page.mouse.move(box.x + box.width - 20, box.y + box.height / 2, { steps: 4 });
    await expect(lists(page)).toHaveCount(1);
    // A press in the first 0.3 s is meant for the title (tests/MenuPopup.test.ts).
    await page.waitForTimeout(500);
    await page.mouse.down();
    await page.mouse.up();
    await expect(page.locator('.ads-menu-item-selected')).toHaveCount(1);
  });
});
