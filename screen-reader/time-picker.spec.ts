// TimePicker with a real screen reader (Orca with Firefox through Guidepup), on the TimePicker lab of the e2e fixtures
// (`/#time-picker`). What is asserted is what Orca says (specs/time-picker.md, A1 to A3): the field with its name as an
// editable combo box that opens a dialog; the columns entered with Arrow Down, with the name of the dialog, as lists with
// names and their numbers; the column beside; the focus back on the field after Escape, and with the value after a time is
// confirmed; the clear button named; a range said as its group with the input of the end that is asked, and the focus moving
// to the other.
//
// One test, one walk: Orca keeps its state (the caret, the mode) from a test to the next, and a series of short tests on one
// page reads the wrong control.
//
// What this does NOT show, and Orca does not do on a plain listbox either (probed 2026-12-02): it does not say that an option
// is disabled (`aria-disabled`), so a disabled number sounds as any other. For the Enter that chooses a number it says only
// the key (a number arrived at says "not selected" when it is not). NVDA, JAWS, VoiceOver and a phone are not checked.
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

test('TimePicker: Orca says the field, the columns and their numbers and the ends of a range', async ({ page, orca }) => {
  const o = orca as unknown as Orca;
  await open(page, `${BASE}/#time-picker`);
  await page.waitForSelector('[data-testid="basic"]');
  await settle(page, 800);
  await toWebContent(page, orca);

  /** One key, then what Orca said for it. */
  const press = async (key: string, wait = 1500): Promise<string> => {
    await o.clearSpokenPhraseLog();
    await o.press(key);
    await settle(page, wait);
    const said = (await o.spokenPhraseLog()).map(cleanSpoken).join(' | ');
    console.log(`${key}: ${said}`);
    return said;
  };
  const focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');

  // ---- one time ------------------------------------------------------------------------------------------------------
  await page.getByTestId('after').focus();
  await settle(page);
  expect(await press('Shift+Tab')).toMatch(/Start\. editable combo box.*opens dialog/);
  // Arrow Down opens the panel on the first column.
  expect(await press('ArrowDown', 2500)).toMatch(/Choose time\. dialog.*Hour\. List with 24 items.*00\. not selected/);
  expect(await press('ArrowDown')).toMatch(/01\. not selected/);
  await press('Enter', 2000);
  await expect(page.getByTestId('basic')).toHaveValue('01:00:00');
  expect(await press('ArrowRight', 2000)).toMatch(/Minute\. List with 60 items.*00/);
  expect(await press('ArrowDown')).toMatch(/01/);
  expect(await focused()).toBe('01');
  // Escape drops what waited and returns to the field.
  expect(await press('Escape', 2000)).toMatch(/Start\. editable combo box/);
  await expect(page.getByTestId('basic')).toHaveValue('');
  // Opened again, the column starts from the value, not from where the arrows were. Enter twice takes a time and returns to
  // the field, which is said with it.
  expect(await press('ArrowDown', 2500)).toMatch(/Hour\. List with 24 items.*00\. not selected/);
  await press('Enter', 2000);
  expect(await press('Enter', 2500)).toMatch(/Start\. editable combo box.*00:00:00/);
  await expect(page.getByTestId('value')).toHaveText('00:00:00');
  expect(await press('Tab')).toMatch(/Clear\. button/);

  // ---- a chosen time, Tab through the columns ------------------------------------------------------------------------
  await page.getByTestId('twelve').focus();
  await settle(page);
  expect(await press('ArrowDown', 2500)).toMatch(/Hour\. List with 12 items.*02/);
  expect(await press('Tab', 2000)).toMatch(/Minute\. List with 60 items.*30/);
  expect(await press('Tab', 2000)).toMatch(/Second\. List with 60 items.*45/);
  expect(await press('Tab', 2000)).toMatch(/AM or PM\. List with 2 items.*PM/);
  expect(await press('Tab', 2000)).toMatch(/Now\. button/);
  expect(await press('Escape', 2000)).toMatch(/Twelve\. editable combo box/);

  // ---- a range -------------------------------------------------------------------------------------------------------
  await page.getByTestId('compact').getByRole('button', { name: 'Go' }).focus();
  await settle(page);
  expect(await press('Tab', 2000)).toMatch(/Shift.*Start time\. editable combo box.*opens dialog/);
  expect(await press('ArrowDown', 2500)).toMatch(/Hour\. List with 24 items/);
  await press('Enter', 2000);
  // The start is confirmed: the focus goes to the input of the end.
  expect(await press('Enter', 2500)).toMatch(/End time\. editable combo box/);
  expect(await press('ArrowDown', 2500)).toMatch(/Hour/);
  await press('End', 2000);
  await press('Enter', 2000);
  expect(await press('Enter', 2500)).toMatch(/End time\. editable combo box/);
  await expect(page.getByTestId('shift-value')).toHaveText('00:00:00 / 23:00:00');
});
