// Panels inside a box that clips them (specs/popup.md, "Keeping a panel inside what its container shows", K1 to K6), in the
// lab at `/#popup-box` (e2e/fixtures/PopupBoxLab.svelte). The box shows 260 x 160 px in the middle of the window.
import { expect, test, type Page } from '@playwright/test';

type Edges = { left: number; top: number; right: number; bottom: number };

async function lab(page: Page, patch: Record<string, unknown>): Promise<void> {
  await page.evaluate((p) => (window as unknown as { __popupBoxLab: { set(p: unknown): void } }).__popupBoxLab.set(p), patch);
  if (patch.kind && patch.kind !== 'none') await expect(page.locator('.ads-popup[data-positioned]')).toBeVisible();
  await settle(page);
}

/** Three frames: the event, the placement it schedules, and the frame that shows it. */
async function settle(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
  });
}

const edges = (page: Page, selector: string): Promise<Edges> =>
  page.locator(selector).evaluate((element) => {
    const r = element.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  });

/** What a box shows: its padding box without the scrollbars. */
const shown = (page: Page, name = 'box'): Promise<Edges> =>
  page.getByTestId(name).evaluate((element) => {
    const r = element.getBoundingClientRect();
    const left = r.left + element.clientLeft;
    const top = r.top + element.clientTop;
    return { left, top, right: left + element.clientWidth, bottom: top + element.clientHeight };
  });

const panel = (page: Page) => edges(page, '.ads-popup');
const placement = (page: Page) => page.locator('.ads-popup-frame').getAttribute('data-placement');

function expectInside(inner: Edges, outer: Edges): void {
  expect(inner.left, 'left').toBeGreaterThanOrEqual(outer.left - 1);
  expect(inner.top, 'top').toBeGreaterThanOrEqual(outer.top - 1);
  expect(inner.right, 'right').toBeLessThanOrEqual(outer.right + 1);
  expect(inner.bottom, 'bottom').toBeLessThanOrEqual(outer.bottom + 1);
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#popup-box');
  await page.waitForFunction(() => Boolean((window as unknown as { __popupBoxLab?: unknown }).__popupBoxLab));
});

test.describe('the visible area (K1)', () => {
  test('a Select at the bottom of the box opens its list upwards, all of it in sight', async ({ page }) => {
    await lab(page, { kind: 'select', top: 110 });
    expect(await placement(page)).toBe('topLeft');
    expectInside(await panel(page), await shown(page));
  });

  test('a Tooltip at the top of the box opens below, all of it in sight', async ({ page }) => {
    await lab(page, { kind: 'tooltip', top: 4 });
    expect(await placement(page)).toBe('bottom');
    expectInside(await panel(page), await shown(page));
  });

  test('`overflow: hidden` clips as well', async ({ page }) => {
    await lab(page, { kind: 'popup', top: 110, box: 'overflow: hidden' });
    expect(await placement(page)).toBe('topLeft');
    expectInside(await panel(page), await shown(page));
  });

  test('nested boxes: the outer one may be what clips', async ({ page }) => {
    await lab(page, { kind: 'popup', top: 60, panelHeight: 50, outer: 'width: 262px; height: 110px; overflow: hidden' });
    expect(await placement(page)).toBe('topLeft');
    expectInside(await panel(page), await shown(page, 'outer'));
  });

  test('nested boxes: the inner one may be what clips', async ({ page }) => {
    await lab(page, { kind: 'popup', top: 110, outer: 'width: 500px; height: 400px; overflow: hidden' });
    expect(await placement(page)).toBe('topLeft');
    expectInside(await panel(page), await shown(page));
  });

  test('a box with no position between the panel and its containing block does not clip it', async ({ page }) => {
    // The panel is absolute and `outer` is positioned: `box` and `middle` cut the anchor, not the panel.
    await lab(page, { kind: 'popup', top: 110, box: 'position: static', middle: 'overflow: hidden' });
    expect(await placement(page)).toBe('bottomLeft');
    expect((await panel(page)).bottom).toBeGreaterThan((await shown(page)).bottom);
  });

  test('a fixed panel is not clipped by a box that does not hold fixed elements', async ({ page }) => {
    await lab(page, { kind: 'popup', top: 110, outer: 'position: fixed', box: 'overflow: auto' });
    await expect(page.locator('.ads-popup')).toHaveAttribute('data-fixed', '');
    expect(await placement(page)).toBe('bottomLeft');
  });

  test('a fixed panel is clipped by a box with a transform', async ({ page }) => {
    await lab(page, { kind: 'popup', top: 110, outer: 'position: fixed', box: 'transform: translateX(0)' });
    await expect(page.locator('.ads-popup')).toHaveAttribute('data-fixed', '');
    expect(await placement(page)).toBe('topLeft');
    expectInside(await panel(page), await shown(page));
  });

  test('`overflow: clip` on one axis leaves the other alone', async ({ page }) => {
    await lab(page, { kind: 'popup', height: 160, top: 110, box: 'overflow: visible; overflow-x: clip' });
    expect(await placement(page)).toBe('bottomLeft');
    await lab(page, { kind: 'none' });
    await lab(page, { kind: 'popup', box: 'overflow: visible; overflow-y: clip' });
    expect(await placement(page)).toBe('topLeft');
  });

  test('the overflow of `body` belongs to the window and clips nothing itself', async ({ page }) => {
    await page.evaluate(() => (document.body.style.cssText = 'position: relative; height: 420px; overflow: hidden'));
    await lab(page, { kind: 'popup', top: 110, outer: '', box: 'overflow: visible' });
    expect(await placement(page)).toBe('bottomLeft');
  });

  test('with an overflow on `html` too, `body` is a box like any other', async ({ page }) => {
    await page.evaluate(() => {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.cssText = 'position: relative; height: 450px; overflow: hidden';
    });
    await lab(page, { kind: 'popup', top: 110, box: 'overflow: visible' });
    expect(await placement(page)).toBe('topLeft');
  });

  test('right-to-left: the panel stays between the scrollbar and the edge', async ({ page }) => {
    await lab(page, { kind: 'popup', rtl: true, placement: 'bottom', panelWidth: 180, top: 110 });
    expect(await placement(page)).toBe('top');
    const area = await shown(page);
    const at = await panel(page);
    expectInside(at, area);
    // Moved along the edge, 8 px from it.
    expect(Math.abs(area.right - at.right - 8)).toBeLessThanOrEqual(1);
  });

  test('right-to-left: `left` and `right` mirror first and flip inside the box', async ({ page }) => {
    // `right` is the left side here; the anchor is at the left edge of the box, so there is room only on the right.
    await lab(page, { kind: 'popup', rtl: true, placement: 'right', left: 180, anchorWidth: 60 });
    expect(await placement(page)).toBe('right');
    expectInside(await panel(page), await shown(page));
  });
});

test.describe('a panel in the body does not change (K2)', () => {
  test('it is placed by the window, past the edge of the box of its anchor', async ({ page }) => {
    await lab(page, { kind: 'popup', toBody: true, top: 110 });
    const anchor = await edges(page, '[data-testid=anchor]');
    const at = await panel(page);
    expect(await placement(page)).toBe('bottomLeft');
    expect([at.left, at.top].map(Math.round)).toEqual([anchor.left, anchor.bottom + 4].map(Math.round));
  });
});

test.describe('neither side fits (K3)', () => {
  test('`hidden`: the side with more room, above or below', async ({ page }) => {
    await lab(page, { kind: 'popup', box: 'overflow: hidden', panelHeight: 200, top: 100 });
    expect(await placement(page)).toBe('topLeft');
    await lab(page, { top: 20 });
    expect(await placement(page)).toBe('bottomLeft');
  });

  test('a box that scrolls: not upwards past its start, where no scroll reaches', async ({ page }) => {
    await lab(page, { kind: 'date', top: 110 });
    expect(await placement(page)).toBe('bottomLeft');
    // The whole calendar can be scrolled to.
    const reach = await page.getByTestId('box').evaluate((box) => {
      const r = box.querySelector('.ads-popup')!.getBoundingClientRect();
      const start = box.getBoundingClientRect().top + box.clientTop - box.scrollTop;
      return r.top >= start && r.bottom <= start + box.scrollHeight + 1;
    });
    expect(reach).toBe(true);
  });

  test('a box that scrolls: upwards when what sticks out can be scrolled to', async ({ page }) => {
    await lab(page, { kind: 'none', height: 900, top: 400 });
    await page.getByTestId('box').evaluate((box) => (box.scrollTop = 300));
    await lab(page, { kind: 'popup', panelHeight: 200 });
    expect(await placement(page)).toBe('topLeft');
  });
});

test.describe('the panel follows the box (K4)', () => {
  test('a scroll with the panel open changes the side, and back', async ({ page }) => {
    await lab(page, { kind: 'select', top: 110 });
    expect(await placement(page)).toBe('topLeft');
    await page.getByTestId('box').evaluate((box) => (box.scrollTop = 100));
    await expect.poll(() => placement(page)).toBe('bottomLeft');
    expectInside(await panel(page), await shown(page));
    await page.getByTestId('box').evaluate((box) => (box.scrollTop = 0));
    await expect.poll(() => placement(page)).toBe('topLeft');
    expectInside(await panel(page), await shown(page));
  });

  test('a box that changes its size with the panel open places it again', async ({ page }) => {
    await lab(page, { kind: 'popup', top: 60, panelHeight: 50 });
    expect(await placement(page)).toBe('bottomLeft');
    // Neither the anchor nor the panel moves or changes its size.
    await page.getByTestId('box').evaluate((box) => (box.style.height = '110px'));
    await expect.poll(() => placement(page)).toBe('topLeft');
    await page.getByTestId('box').evaluate((box) => (box.style.height = '160px'));
    await expect.poll(() => placement(page)).toBe('bottomLeft');
  });

  test('a panel leaves the box with an anchor that was scrolled away', async ({ page }) => {
    await lab(page, { kind: 'popup', placement: 'right', top: 20 });
    await page.getByTestId('box').evaluate((box) => (box.scrollTop = 200));
    await settle(page);
    expect((await panel(page)).bottom).toBeLessThan((await shown(page)).top);
  });
});

test.describe('width (K5)', () => {
  test('a Popover with a long text wraps inside the box', async ({ page }) => {
    await lab(page, { kind: 'popover', top: 4 });
    expectInside(await panel(page), await shown(page));
  });

  test('a DateRangePicker keeps the width its content needs, and the box scrolls to the rest', async ({ page }) => {
    await lab(page, { kind: 'range', top: 10 });
    const at = await page.getByTestId('box').evaluate((box) => {
      const frame = box.querySelector('.ads-popup-frame')!;
      return { spill: frame.scrollWidth - frame.clientWidth, width: frame.clientWidth, box: box.clientWidth };
    });
    expect(at.spill).toBe(0);
    expect(at.width).toBeGreaterThan(at.box);
    expect(at.width).toBeLessThan(500);
    // A placement (after every scroll) does not throw the scroll back.
    await page.getByTestId('box').evaluate((box) => (box.scrollLeft = 80));
    await settle(page);
    expect(await page.getByTestId('box').evaluate((box) => box.scrollLeft)).toBe(80);
  });

  test('a `matchWidth` number is limited by the box, the width of the anchor is not', async ({ page }) => {
    await lab(page, { kind: 'popup', matchWidth: 600, top: 20 });
    const width = async () => {
      const at = await panel(page);
      return Math.round(at.right - at.left);
    };
    const area = await shown(page);
    expect(await width()).toBe(Math.round(area.right - area.left));
    await lab(page, { matchWidth: true, anchorWidth: 300 });
    expect(await width()).toBe(300);
  });

  test('the width does not follow how much of the box is on the screen', async ({ page }) => {
    await lab(page, { kind: 'popover', top: 4 });
    const before = await panel(page);
    await page.getByTestId('outer').evaluate((outer) => (outer.style.left = '-200px'));
    await settle(page);
    const after = await panel(page);
    expect(Math.round(after.right - after.left)).toBe(Math.round(before.right - before.left));
  });

  test('a box below 400 px is a narrow screen for `keepInNarrowWidth`: the panel lies over its anchor', async ({ page }) => {
    await lab(page, { kind: 'popup', placement: 'right', left: 80, panelWidth: 150, keepInNarrowWidth: true });
    expectInside(await panel(page), await shown(page));
  });

  test('a Dropdown higher than the box scrolls inside, in the room there is', async ({ page }) => {
    await lab(page, { kind: 'dropdown', top: 0, box: 'height: 260px' });
    expectInside(await panel(page), await shown(page));
  });
});

test('`autoAdjustOverflow={false}` neither flips nor shifts in a box (K6)', async ({ page }) => {
  await lab(page, { kind: 'popup', top: 110, left: 200, autoAdjustOverflow: false, placement: 'bottom' });
  const anchor = await edges(page, '[data-testid=anchor]');
  const at = await panel(page);
  expect(await placement(page)).toBe('bottom');
  expect(Math.round(at.top)).toBe(Math.round(anchor.bottom + 4));
  expect(Math.abs((at.left + at.right) / 2 - (anchor.left + anchor.right) / 2)).toBeLessThanOrEqual(1);
});

// "Another side when neither has room": the choices of a Tooltip and a Popover (`turnSide`) and of a Menu (`keepInWidth`).
test.describe('no room on either side of the anchor, in the box', () => {
  const tight = { kind: 'popup', placement: 'right', top: 70, left: 100, panelWidth: 150, panelHeight: 40 };

  test('`turnSide` goes above the anchor, or below it, all of it in sight', async ({ page }) => {
    await lab(page, { ...tight, turnSide: true });
    expect(await placement(page)).toBe('top');
    expectInside(await panel(page), await shown(page));
    await lab(page, { top: 10 });
    expect(await placement(page)).toBe('bottom');
    expectInside(await panel(page), await shown(page));
  });

  test('`keepInWidth` lays it over the anchor, inside the box', async ({ page }) => {
    await lab(page, { ...tight, keepInWidth: true });
    expect(await placement(page)).toBe('right');
    expectInside(await panel(page), await shown(page));
  });
});
