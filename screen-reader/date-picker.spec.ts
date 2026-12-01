// DatePicker with a real screen reader (Orca with Firefox through Guidepup), on the DatePicker lab of the e2e fixtures
// (`/#date-picker`). What is asserted is what Orca says, in the form of Orca 51 with Firefox 159 (specs/date-picker.md, A1 to
// A5): the field with its name as an editable combo box that opens a dialog; the calendar entered with Arrow Down, with the full
// date of the cell, its weekday and whether it is selected; the month said when it changes; a day past a limit said as grayed;
// the focus back on the field after a choice and after Escape; the clear button named; a range said as its group with the input
// of the end that is asked, and the focus moving to the other end; the columns of a time as lists with names, one Tab stop each.
//
// One test, one walk: Orca keeps its state (the caret, the mode) from a test to the next, and a series of short tests on one
// page reads the wrong control.
//
// What this does NOT show, and Orca does not do on a plain page either (probed 2026-12-01): it does not say the value of an
// editable combo box when it takes the focus, and it does not say that a focused cell of a grid became selected (several dates).
// It does not say the name of the panel's dialog. NVDA, JAWS, VoiceOver and a phone are not checked.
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

test('DatePicker: Orca says the field, the dates of the calendar with their state, the month, the ends of a range and the columns of a time', async ({ page, orca }) => {
  const o = orca as unknown as Orca;
  await open(page, `${BASE}/#date-picker`);
  await page.waitForSelector('[data-testid="basic"]');
  await settle(page, 800);
  await toWebContent(page, orca);

  /** One key, then what Orca said for it. */
  const press = async (key: string, wait = 1500): Promise<string> => {
    await o.clearSpokenPhraseLog();
    await o.press(key);
    await settle(page, wait);
    return (await o.spokenPhraseLog()).map(cleanSpoken).join(' | ');
  };
  const focused = () => page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent?.trim() ?? '');

  // ---- one date ------------------------------------------------------------------------------------------------------
  await page.getByTestId('after').focus();
  await settle(page);
  expect(await press('Shift+Tab')).toMatch(/Day\. editable combo box.*opens dialog/);
  // Arrow Down opens the panel on a day of the shown month.
  expect(await press('ArrowDown', 2500)).toMatch(/December 2026.*table.*December 15, 2026\. not selected/);
  expect(await press('ArrowRight')).toMatch(/December 16, 2026/);
  expect(await press('ArrowDown')).toMatch(/December 23, 2026/);
  // Another month: the day and the month are said.
  const paged = await press('PageDown', 2500);
  expect(paged).toMatch(/January 23, 2027/);
  expect(paged).toMatch(/January 2027(?!\.? ?\d)/);
  // A choice closes the panel and returns to the field.
  expect(await press('Enter', 2500)).toMatch(/Day\. editable combo box/);
  await expect(page.getByTestId('basic')).toHaveValue('2027-01-23');
  // Opened again, the chosen day no longer says "not selected".
  const again = await press('ArrowDown', 2500);
  expect(again).toMatch(/January 23, 2027/);
  expect(again).not.toMatch(/January 23, 2027\. not selected/);
  expect(await press('Escape', 2000)).toMatch(/Day\. editable combo box/);
  expect(await press('Tab')).toMatch(/Clear\. button/);

  // ---- a day past a limit ------------------------------------------------------------------------------------------
  await page.getByTestId('limits').focus();
  await settle(page);
  expect(await press('ArrowDown', 2500)).toMatch(/December 15, 2026/);
  for (let day = 16; day <= 20; day++) await press('ArrowRight', 1000);
  expect(await press('ArrowRight')).toMatch(/December 21, 2026\. grayed/);
  expect(await press('Escape', 2000)).toMatch(/Limits\. editable combo box/);

  // ---- a range -------------------------------------------------------------------------------------------------------
  await page.getByTestId('compact').getByRole('button', { name: 'Go' }).focus();
  await settle(page);
  expect(await press('Tab', 2000)).toMatch(/Stay.*Start date\. editable combo box.*opens dialog/);
  expect(await press('ArrowDown', 2500)).toMatch(/December 15, 2026/);
  // The start is chosen: the focus goes to the input of the end.
  expect(await press('Enter', 2500)).toMatch(/End date\. editable combo box/);
  await press('ArrowDown', 2500);
  expect(await press('ArrowRight')).toMatch(/December 16, 2026/);
  expect(await press('Enter', 2500)).toMatch(/End date\. editable combo box/);
  await expect(page.getByTestId('stay-value')).toHaveText('2026-12-15 / 2026-12-16');

  // ---- a time --------------------------------------------------------------------------------------------------------
  await page.getByTestId('moment').focus();
  await settle(page);
  expect(await press('ArrowDown', 2500)).toMatch(/December 15, 2026/);
  expect(await press('Tab', 2000)).toMatch(/Hour\. List with 24 items.*14/);
  expect(await press('Tab', 2000)).toMatch(/Minute\. List with 60 items.*30/);
  expect(await press('ArrowDown', 2000)).toMatch(/31/);
  expect(await focused()).toBe('31');
  expect(await press('Escape', 2000)).toMatch(/Moment\. editable combo box/);
});
