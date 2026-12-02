// DatePicker with a real screen reader (Orca with Firefox through Guidepup), on the DatePicker lab of the e2e fixtures
// (`/#date-picker`). What is asserted is what Orca says, in the form of Orca 51 with Firefox 159 (specs/date-picker.md, A1 to
// A5 and D10): the field with its name and its value as an editable combo box that opens a dialog; the name of the dialog and
// then the calendar, entered with Arrow Down, with the full date of the cell, its weekday and whether it is selected; the month
// said when it changes and not when the panel opens; a day past a limit said as grayed; the focus back on the field after a
// choice and after Escape; the clear button named; a date of several said as chosen or removed; a range said as its group with
// the input of the end that is asked and its value, the dialog naming that end, and the focus moving to the other end; the
// columns of a time as lists with names, one Tab stop each.
//
// One test, one walk: Orca keeps its state (the caret, the mode) from a test to the next, and a series of short tests on one
// page reads the wrong control.
//
// What this does NOT show: Orca does not say the value of an editable combo box by itself (a plain one on a bare page neither),
// so the pickers give it as the description of the input; when the value changed while the focus was in the calendar, Orca says
// it once more after the description changed under the focused input. NVDA, JAWS, VoiceOver and a phone are not checked: the
// description may be said twice there, after the value of the input.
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
  // Arrow Down opens the panel on a day of the shown month: the dialog is named, then the calendar; the month once, not twice.
  const entered = await press('ArrowDown', 2500);
  expect(entered).toMatch(/Choose date\. dialog\. December 2026\. table with 7 rows 7 columns.*December 15, 2026\. not selected/);
  expect(entered).not.toMatch(/December 2026\. December 2026/);
  expect(await press('ArrowRight')).toMatch(/December 16, 2026/);
  expect(await press('ArrowDown')).toMatch(/December 23, 2026/);
  // Another month: the day and the month are said.
  const paged = await press('PageDown', 2500);
  expect(paged).toMatch(/January 23, 2027/);
  expect(paged).toMatch(/January 2027(?!\.? ?\d)/);
  // A choice closes the panel and returns to the field, which says its value.
  expect(await press('Enter', 2500)).toMatch(/Day\. editable combo box\. 2027-01-23\. opens dialog/);
  await expect(page.getByTestId('basic')).toHaveValue('2027-01-23');
  // Opened again, the dialog is named again, and the chosen day no longer says "not selected".
  const again = await press('ArrowDown', 2500);
  expect(again).toMatch(/Choose date\. dialog\. January 2027\. table.*January 23, 2027/);
  expect(again).not.toMatch(/January 23, 2027\. not selected/);
  expect(await press('Escape', 2000)).toMatch(/Day\. editable combo box\. 2027-01-23\. opens dialog/);
  expect(await press('Tab')).toMatch(/Clear\. button/);

  // ---- several dates -----------------------------------------------------------------------------------------------
  await page.getByTestId('several').focus();
  await settle(page, 1500);
  expect(await press('ArrowDown', 2500)).toMatch(/Choose date\. dialog\. December 2026\. table/);
  // The date that is chosen, chosen again: removed; and chosen once more: selected; the next day: selected.
  expect(await press('Enter', 2500)).toMatch(/2026-12-02 removed/);
  expect(await press('Enter', 2500)).toMatch(/2026-12-02 selected/);
  await press('ArrowRight', 1500);
  expect(await press('Enter', 2500)).toMatch(/2026-12-03 selected/);
  expect(await press('Escape', 2500)).toMatch(/Several\. editable combo box\. 2026-12-02, 2026-12-03\. opens dialog/);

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
  // The dialog names the end that is asked.
  expect(await press('ArrowDown', 2500)).toMatch(/Choose start date\. dialog\..*December 15, 2026/);
  // The start is chosen: the focus goes to the input of the end, and Orca says that field and the dialog that names the end
  // with the calendar.
  expect(await press('Enter', 3500)).toMatch(/End date\. editable combo box.*Choose end date\. dialog/);
  // Orca has said the calendar: the focus goes into it without a word.
  await press('ArrowDown', 2500);
  expect(await press('ArrowRight')).toMatch(/December 16, 2026/);
  expect(await press('Enter', 2500)).toMatch(/End date\. editable combo box\. 2026-12-16\. opens dialog/);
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
