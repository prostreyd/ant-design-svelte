// Dropdown with a real screen reader (Orca with Firefox through Guidepup), on the Dropdown lab of the e2e fixtures
// (`/#dropdown`). What is asserted is what Orca says, in the form of Orca 51 with Firefox 159 (specs/dropdown.md, A11y):
// the trigger said with its name, "collapsed" and "opens menu"; the menu it opens named by the trigger; a submenu said as
// "collapsed"; the focus back on the trigger after Escape and after a choice, with "collapsed" again; the
// context menu of Shift+F10 named by its `aria-label`; and the selected item of a selectable menu.
//
// One test, one walk: Orca keeps its state (the caret, the mode) from a test to the next, and a series of short tests on one
// page reads the wrong control.
//
// What this does NOT show: how NVDA, JAWS or VoiceOver read a Dropdown, a phone, and the opening by hover (a screen reader
// user opens it with the keys).
import { orcaTest as test } from '@guidepup/playwright';
import { expect } from '@playwright/test';
import { BASE, open, settle, toWebContent } from './helpers';
import { cleanSpoken } from './spoken';

test.use({ orcaStartOptions: { capture: true } });
test.setTimeout(480_000);

type Orca = {
  spokenPhraseLog(): Promise<string[]>;
  clearSpokenPhraseLog(): Promise<void>;
  press(key: string): Promise<void>;
};

test('Dropdown: Orca says the trigger with its state, the menu named by it, the submenu, the context menu and the selected item, and the focus comes back', async ({ page, orca }) => {
  const o = orca as unknown as Orca;
  await open(page, `${BASE}/#dropdown`);
  await page.waitForSelector('#main');
  await settle(page, 800);
  await toWebContent(page, orca);

  const lab = (patch: Record<string, unknown>) =>
    page.evaluate((next) => (window as unknown as { __dropdownLab: { set(patch: unknown): void } }).__dropdownLab.set(next), patch);
  /** One key, then what Orca said for it. */
  const press = async (key: string, wait = 1200): Promise<string> => {
    await o.clearSpokenPhraseLog();
    await o.press(key);
    await settle(page, wait);
    return (await o.spokenPhraseLog()).map(cleanSpoken).join(' | ');
  };
  const focused = () => page.evaluate(() => (document.activeElement as HTMLElement | null)?.textContent?.trim() ?? '');

  // ---- a menu written as markup, with a submenu ---------------------------------------------------------------------
  await page.locator('#before-written').focus();
  await settle(page);
  expect(await press('Tab')).toMatch(/Written\. collapsed.*opens menu/);
  // Enter opens the menu on its first item; the menu has the name of the button that opened it.
  expect(await press('Enter', 1800)).toMatch(/Written\..*One/);
  await expect(page.locator('#written')).toHaveAttribute('aria-expanded', 'true');
  expect(await press('ArrowDown')).toMatch(/More\. collapsed\. opens menu/);
  // "expanded" may be left out before the item: Orca drops it when the focus is in a menu already (see menu.spec.ts).
  expect(await press('ArrowRight', 1800)).toMatch(/Deep one/);
  await expect(page.locator('[data-ads-key="more"]')).toHaveAttribute('aria-expanded', 'true');
  expect(await press('Escape', 1500)).toMatch(/More\. collapsed\. opens menu/);
  // The second Escape closes the menu: the focus is on the button again, which says that it is collapsed.
  expect(await press('Escape', 1500)).toMatch(/Written\. collapsed.*opens menu/);
  await expect(page.locator('#written')).toHaveAttribute('aria-expanded', 'false');
  // ArrowUp opens on the last item.
  expect(await press('ArrowUp', 1800)).toMatch(/Written\..*Two/);
  expect(await press('Escape', 1500)).toMatch(/Written\. collapsed.*opens menu/);

  // ---- the context menu of the keyboard -----------------------------------------------------------------------------
  await page.locator('#next').focus();
  await settle(page);
  expect(await press('Tab', 1500)).toMatch(/Right click here/);
  expect(await press('Shift+F10', 1800)).toMatch(/Row actions\..*Edit/);
  expect(await press('ArrowDown')).toMatch(/Copy/);
  expect(await press('Escape', 1500)).toMatch(/Right click here/);

  // ---- a selectable menu from an object, and a link item ------------------------------------------------------------
  await lab({ selectable: true });
  await page.locator('#next').focus();
  await settle(page);
  expect(await press('Shift+Tab', 1500)).toMatch(/Actions\. collapsed.*opens menu/);
  expect(await press('Enter', 1800)).toMatch(/Actions\..*Edit.*not selected/);
  expect(await press('ArrowDown')).toMatch(/Copy\..*not selected/);
  // A choice closes the menu and the focus is on the button.
  expect(await press('Enter', 1500)).toMatch(/Actions\. collapsed.*opens menu/);
  // Opened again, the chosen item says that it is selected.
  await press('Enter', 1800);
  expect(await press('ArrowDown')).toMatch(/Copy\..*menu item selected/);
  expect(await press('ArrowDown')).toMatch(/Share\. collapsed\. opens menu/);
  await press('ArrowDown');
  expect(await press('ArrowDown')).toMatch(/Documentation/);
  expect(await focused()).toBe('Documentation');
  expect(await press('Escape', 1500)).toMatch(/Actions\. collapsed.*opens menu/);
});
