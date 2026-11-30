// The context menu of the keyboard (specs/dropdown.md, A11y): `Shift+F10` and the menu key. Chromium is the only engine
// that turns these keys into a `contextmenu` event under automation (Firefox 159 and WebKit 27 send only the key events,
// checked 2026-11-30); the check of what the Dropdown does with the event runs in all three in dropdown.spec.ts.
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 760 });
  await page.goto('/#dropdown');
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const key of ['Shift+F10', 'ContextMenu']) {
  test(`${key} opens the context menu at the element and focuses the first item; Escape returns`, async ({ page }) => {
    const area = page.locator('#area');
    await area.focus();
    await page.keyboard.press(key);
    const menu = page.locator('.ads-dropdown:visible ul.ads-menu-root');
    await expect(menu).toBeVisible();
    await expect(menu.locator('[data-ads-key="edit"]')).toBeFocused();
    await expect
      .poll(async () => {
        const box = (await area.boundingBox())!;
        const list = (await menu.boundingBox())!;
        return [Math.round(list.x - box.x), Math.round(list.y - box.y - box.height)];
      })
      .toEqual([0, 4]);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(area).toBeFocused();
  });
}
