// Drawer with a real screen reader (Orca with Firefox through Guidepup), on the Drawer lab of the e2e fixtures (`/#drawer`).
// What is asserted is what Orca says when its caret reads an open Drawer and when Tab moves inside it (specs/drawer.md, A11y): the document
// starts inside a modal Drawer (the page behind is out of reach), the name and the text, the controls by name and role, the resize strip as a
// separator with its value, Tab that stays inside, a Drawer with no mask that leaves the page readable, and the page that is readable again after a close.
//
// What this does NOT show: whether Orca announces a Drawer at the moment it opens. A move of focus by a script is not spoken in this setup
// (Firefox under Xvfb, no window manager), so the test reads the panel with the caret instead. NVDA, JAWS, VoiceOver and a phone screen reader
// are not driven here.
import { orcaKeyCodeCommands } from '@guidepup/guidepup';
import { orcaTest as test } from '@guidepup/playwright';
import { expect, type Page } from '@playwright/test';
import { BASE, joined, open, settle, toWebContent } from './helpers';

test.use({ orcaStartOptions: { capture: true } });
test.setTimeout(240_000);

type Orca = {
  spokenPhraseLog(): Promise<string[]>;
  clearSpokenPhraseLog(): Promise<void>;
  perform(command: unknown, options?: unknown): Promise<unknown>;
  press(key: string): Promise<void>;
};

/** Runs `code` in the page with the lab as `lab`. */
const run = (page: Page, code: string) => page.evaluate((source) => new Function('lab', source)((window as unknown as { __drawerLab: unknown }).__drawerLab), code);

test('Drawer: Orca starts the document inside a modal Drawer, reads its name, text and controls, keeps Tab inside, reads the strip as a separator, leaves the page readable with no mask, and reads the page again after a close', async ({ page, orca }) => {
  const reader = orca as unknown as Orca;
  await open(page, `${BASE}/#drawer`);
  await page.locator('[data-testid="open"]').waitFor();
  await page.waitForFunction(() => '__drawerLab' in window);
  await toWebContent(page, orca);

  /** What the caret says at the start of the document, and then line after line (`lines` of them). */
  const readFromStart = async (lines: number): Promise<string[]> => {
    const said: string[] = [];
    await reader.clearSpokenPhraseLog();
    await reader.perform(orcaKeyCodeCommands.CaretNavigator.StartOfFile, { capture: true });
    said.push(joined(await reader.spokenPhraseLog()));
    for (let line = 0; line < lines; line++) {
      await reader.clearSpokenPhraseLog();
      await reader.perform(orcaKeyCodeCommands.CaretNavigator.NextLine, { capture: true });
      said.push(joined(await reader.spokenPhraseLog()));
    }
    return said;
  };

  expect((await readFromStart(0))[0]).toMatch(/Drawer lab/);

  // A modal Drawer: the document now starts inside it. Orca reads the close button and the title first, then the body lines, the field, the button and
  // the resize strip as a splitter with its value; nothing of the page behind is reachable.
  await run(page, "lab.set({ open: true, title: 'Basic Drawer', resizable: true })");
  await settle(page, 2500);
  const drawer = await readFromStart(5);
  expect(drawer[0]).toMatch(/Close\. button/);
  expect(drawer[0]).toMatch(/Basic Drawer/);
  const drawerText = drawer.join(' | ');
  for (const part of ['Body line 1', 'Body line 2', 'Body line 3', 'Field. entry', 'Open nested. button', 'Resize. vertical splitter. 378']) expect(drawerText).toContain(part);
  expect(drawerText).not.toMatch(/Drawer lab|Open Drawer|Page button|Page input/);

  // Tab goes around inside: the field, the button, the strip, the close button, and again. The page is never reached.
  await page.locator('.ads-drawer-close').focus();
  const tabbed: string[] = [];
  for (let step = 0; step < 5; step++) {
    await reader.clearSpokenPhraseLog();
    await reader.press('Tab');
    await settle(page, 1500);
    tabbed.push(joined(await reader.spokenPhraseLog()).replace(/tab\. /g, ''));
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);
  }
  expect(tabbed[0]).toMatch(/Field\. entry/);
  expect(tabbed[1]).toMatch(/Open nested\. button/);
  expect(tabbed[2]).toMatch(/Resize\. vertical splitter\. 378/);
  expect(tabbed[3]).toMatch(/Close\. button/);
  expect(tabbed[4]).toMatch(/Field\. entry/);
  expect(tabbed.join(' | ')).not.toMatch(/Page button|Page input|Open Drawer/);

  // The strip: an arrow key widens the panel by 10 px and Orca says the new value.
  await page.locator('.ads-drawer-dragger').focus();
  await reader.clearSpokenPhraseLog();
  await reader.press('ArrowLeft');
  await settle(page, 1500);
  expect(await page.locator('.ads-drawer-dragger').getAttribute('aria-valuenow')).toBe('388');
  expect(joined(await reader.spokenPhraseLog())).toMatch(/388/);

  // Escape closes it and the page is readable again from its heading.
  await reader.press('Escape');
  await settle(page, 2000);
  await expect(page.locator('.ads-drawer-root')).toBeHidden();
  await toWebContent(page, orca);
  expect((await readFromStart(0))[0]).toMatch(/Drawer lab/);

  // A Drawer with no mask is a panel beside the page: the page stays readable and reachable, from its heading to its buttons.
  await run(page, "lab.set({ open: false })");
  await settle(page, 1000);
  await run(page, "lab.set({ open: true, mask: false, resizable: false })");
  await settle(page, 2500);
  expect(await page.evaluate(() => !!document.querySelector('[data-testid="page"]')?.closest('[inert]'))).toBe(false);
  const beside = await readFromStart(1);
  expect(beside[0]).toMatch(/Drawer lab/);
  expect(beside[1]).toMatch(/Open Drawer\. button/);
  expect(beside[1]).toMatch(/Page button\. button/);
  await page.locator('.ads-drawer-section').focus();
  await reader.press('Escape');
  await settle(page, 2000);
  await expect(page.locator('.ads-drawer-root')).toBeHidden();
});
