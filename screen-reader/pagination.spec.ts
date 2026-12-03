// Pagination with a real screen reader (Orca with Firefox through Guidepup), on the Pagination lab of the e2e fixtures (`/#pagination`).
// What is asserted is what Orca says (specs/pagination.md, K1 to K5): the navigation landmark and the controls by name with the current page,
// the size changer with its value and the quick jumper, a page that is reached again after a press being the current one, focus that moves to
// the current page (and is spoken) when the pressed control goes away or becomes disabled, a disabled "previous" that is no stop for Tab, and
// the field of the simple form with its value.
//
// What this does NOT show, and Orca does not say in this setup (2026-12-03): that the page changed at the moment of a press that leaves focus
// where it is (the state is heard when a control is reached), the page after an arrow key in the field of the simple form, and a value of one
// character (a plain field of the browser with the same value is read the same way). NVDA, JAWS, VoiceOver and a phone screen reader are not
// driven here.
import { orcaKeyCodeCommands } from '@guidepup/guidepup';
import { orcaTest as test } from '@guidepup/playwright';
import { expect, type Page } from '@playwright/test';
import { BASE, joined, open, settle, toWebContent } from './helpers';
import { cleanSpoken } from './spoken';

test.use({ orcaStartOptions: { capture: true } });
test.setTimeout(240_000);

type Orca = {
  spokenPhraseLog(): Promise<string[]>;
  clearSpokenPhraseLog(): Promise<void>;
  perform(command: unknown, options?: unknown): Promise<unknown>;
  press(key: string): Promise<void>;
};

/** Sets the props of the Pagination of the lab. */
const set = (page: Page, patch: Record<string, unknown>) =>
  page.evaluate((value) => (window as unknown as { __paginationLab: { set(p: unknown): void } }).__paginationLab.set(value), patch);

test('Pagination: Orca reads the landmark, the controls by name, the current page, the size changer and the fields', async ({ page, orca }) => {
  const reader = orca as unknown as Orca;
  /** What Orca says after `act`. */
  const said = async (act: () => Promise<unknown>, ms = 1500): Promise<string> => {
    await reader.clearSpokenPhraseLog();
    await act();
    await settle(page, ms);
    return cleanSpoken(joined(await reader.spokenPhraseLog()));
  };
  const key = (name: string) => said(() => reader.press(name));

  await open(page, `${BASE}/#pagination`);
  await page.waitForFunction(() => '__paginationLab' in window);
  await set(page, { current: 10, showQuickJumper: true });
  await toWebContent(page, orca);

  // The caret reads the row: the navigation landmark, the controls by name, the current page, the size and the field.
  expect(await said(() => reader.perform(orcaKeyCodeCommands.CaretNavigator.StartOfFile, { capture: true }))).toMatch(/Pagination lab/);
  await said(() => reader.perform(orcaKeyCodeCommands.CaretNavigator.NextLine, { capture: true }));
  const row = await said(() => reader.perform(orcaKeyCodeCommands.CaretNavigator.NextLine, { capture: true }), 2500);
  for (const part of [
    'navigation. Pagination',
    'Previous Page. button',
    'Previous 5 Pages. button',
    'Page 10. button. (Current page)',
    'Next 5 Pages. button',
    'Page 50. button',
    'Page Size. combo box. 10 / page',
    'Go to. entry'
  ]) {
    expect(row).toContain(part);
  }

  // Tab: the same names, one control at a time. The caret goes back to the top first: Orca says nothing when focus lands where it already is.
  await said(() => reader.perform(orcaKeyCodeCommands.CaretNavigator.StartOfFile, { capture: true }));
  await page.getByTestId('before').focus();
  await settle(page, 1000);
  const heard: string[] = [];
  for (let step = 0; step < 11; step++) heard.push(await key('Tab'));
  const expected = [
    /navigation\. Pagination\. .*Previous Page\. button/,
    /^Page 1\. button/,
    /Previous 5 Pages\. button/,
    /Page 9\. button/,
    /Page 10\. button\. \(Current page\)/,
    /Page 11\. button/,
    /Next 5 Pages\. button/,
    /Page 50\. button/,
    /Next Page\. button/,
    /Page Size\. combo box\. 10 \/ page/,
    /Go to\. entry/
  ];
  expected.forEach((pattern, index) => expect(heard[index], `Tab ${index + 1}`).toMatch(pattern));
  expect(heard[1]).not.toContain('(Current page)');

  /** Starts again from the button before the row, with the caret at the top of the page, and tabs `steps` times into the row. */
  const tabInto = async (steps: number): Promise<string> => {
    await toWebContent(page, orca);
    await page.getByTestId('before').focus();
    await settle(page, 1500);
    let last = '';
    for (let step = 0; step < steps; step++) last = await key('Tab');
    return last;
  };

  // A press on a page: the control, left and reached again, is the current page.
  await set(page, { showQuickJumper: false });
  expect(await tabInto(4)).not.toContain('(Current page)');
  await reader.press('Enter');
  await settle(page, 1500);
  await key('Shift+Tab');
  expect(await key('Tab')).toMatch(/Page 9\. button\. \(Current page\)/);

  // "previous" that becomes disabled: focus goes to the current page, and Orca says so (K4).
  await set(page, { current: 2 });
  expect(await tabInto(1)).toMatch(/Previous Page\. button/);
  expect(await said(() => reader.press('Enter'), 2500)).toMatch(/Page 1\. button\. \(Current page\)/);

  // A jump control that goes away does the same.
  await set(page, { current: 6 });
  expect(await tabInto(3)).toMatch(/Previous 5 Pages\. button/);
  expect(await said(() => reader.press('Enter'), 2500)).toMatch(/Page 1\. button\. \(Current page\)/);

  // On the first page "previous" is disabled: Tab goes from the button before the row to the current page.
  await set(page, { current: 1, total: 50 });
  expect(await tabInto(1)).toMatch(/Page 1\. button\. \(Current page\)/);

  // The simple form: previous, then the field with its name and value.
  await set(page, { current: 25, total: 500, simple: true });
  expect(await tabInto(1)).toMatch(/Previous Page\. button/);
  expect(await key('Tab')).toMatch(/Page\. entry\. 25/);
  await expect(page.getByRole('textbox', { name: 'Page' })).toBeFocused();
});
