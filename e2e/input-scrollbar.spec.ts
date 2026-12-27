import { expect, test, type Locator } from '@playwright/test';

// A scrollbar that takes room, as on Windows and Linux: Playwright hides the ones of Chromium in the headless mode
// (`--hide-scrollbars`, ignored here). The engine that draws none that takes room has nothing to check here but the distance.
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'], firefoxUserPrefs: { 'widget.gtk.overlay-scrollbars.enabled': false } } });

/** The room between the clear button and the scrollbar (or the end of the area without one), and the width of the scrollbar. */
const places = (area: Locator) =>
  area.evaluate((element: HTMLTextAreaElement) => {
    const clear = element.parentElement!.querySelector('.ads-input-clear')!.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    const bar = element.offsetWidth - element.clientWidth;
    const rtl = getComputedStyle(element).direction === 'rtl';
    const free = rtl ? clear.left - (box.left + bar) : box.right - bar - clear.right;
    return { bar, free, padding: parseFloat(getComputedStyle(element).paddingInlineStart) };
  });

test.describe('InputTextArea with a scrollbar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#input');
  });

  for (const name of ['outlined', 'underlined', 'auto', 'rtl']) {
    test(`the clear button lies beside the scrollbar, not on it: ${name}`, async ({ page, browserName }) => {
      const area = page.getByTestId(`scroll-${name}`);
      await expect.poll(async () => {
        const { free, padding } = await places(area);
        return Math.abs(free - padding);
      }).toBeLessThanOrEqual(0.5);
      if (browserName === 'chromium') expect((await places(area)).bar).toBeGreaterThan(0);
    });
  }

  test('the clear button moves aside when the scrollbar appears and back when it goes', async ({ page, browserName }) => {
    const area = page.getByTestId('scroll-later');
    const off = async () => {
      const { free, padding } = await places(area);
      return Math.abs(free - padding);
    };
    expect(await off()).toBeLessThanOrEqual(0.5);
    await area.fill('1\n2\n3\n4\n5\n6');
    await expect.poll(off).toBeLessThanOrEqual(0.5);
    if (browserName === 'chromium') expect((await places(area)).bar).toBeGreaterThan(0);
    // Dragged higher by its handle, the area shows the whole text and has no scrollbar.
    await area.evaluate((element) => (element.style.height = '300px'));
    await expect.poll(async () => (await places(area)).bar).toBe(0);
    await expect.poll(off).toBeLessThanOrEqual(0.5);
    await area.evaluate((element) => (element.style.height = ''));
    await expect.poll(off).toBeLessThanOrEqual(0.5);
    // The button is pressed where it is seen.
    await area.locator('xpath=..').locator('.ads-input-clear').click();
    await expect(area).toHaveValue('');
    await expect(area).toBeFocused();
    await expect.poll(off).toBeLessThanOrEqual(0.5);
  });
});
