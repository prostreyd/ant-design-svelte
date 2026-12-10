// Table with a real screen reader (Orca with Firefox through Guidepup), on the small lab `/#table-speech`
// (e2e/fixtures/TableSpeechLab.svelte). What is asserted is what Orca says (specs/table.md, A1 to A5, Q5), in the form of
// Orca with Firefox 2026-12-09: the table by its title with its size, the sort buttons by the column name with the hint of the
// next order, a sorted header, the filter button and its menu, the expand buttons and the boxes of the rows with their state,
// and the state they take after a key press.
//
// What this does NOT show, and Orca does not say in this setup (2026-12-09): the new order at the moment Enter sorts (a change
// of `aria-sort` under the focus is silent; the header is heard sorted when it is reached again), and which row a box selects
// (the box is named "Select row", as in Ant Design, unless the app gives it a name through `getCheckboxProps`). The words Orca
// adds around a phrase ("main content", "Focus mode", the echo of a key) are not asserted. NVDA, JAWS, VoiceOver and a phone
// screen reader are not driven here.
import { orcaTest as test } from '@guidepup/playwright';
import { expect } from '@playwright/test';
import { BASE, joined, open, settle, toWebContent } from './helpers';
import { cleanSpoken } from './spoken';

test.use({ orcaStartOptions: { capture: true } });
test.setTimeout(240_000);

type Orca = {
  spokenPhraseLog(): Promise<string[]>;
  clearSpokenPhraseLog(): Promise<void>;
  press(key: string): Promise<void>;
};

test('Table: Orca reads the controls of the table by name and state, and their new state after a key', async ({ page, orca }) => {
  const reader = orca as unknown as Orca;
  /** What Orca says after `act`. */
  const said = async (act: () => Promise<unknown>, ms = 1500): Promise<string> => {
    await reader.clearSpokenPhraseLog();
    await act();
    await settle(page, ms);
    return cleanSpoken(joined(await reader.spokenPhraseLog()));
  };
  const heard: string[] = [];
  /** What Orca says after a key, kept for the log of a failed run. */
  const key = async (step: string, name: string) => {
    const phrase = await said(() => reader.press(name));
    heard.push(`${step}: ${phrase}`);
    return phrase;
  };

  await open(page, `${BASE}/#table-speech`);
  await page.locator('table').waitFor();
  await toWebContent(page, orca);

  try {
    // The first stop is the box of the page, in the header of the table that its title names.
    const pageBox = await key('page box', 'Tab');
    expect(pageBox).toContain('Staff. table with 4 rows 5 columns');
    expect(pageBox).toContain('Select current page. check box not checked');

    // A sort button by the name of its column, with the hint of the next order; the carets are not read.
    const name = await key('name', 'Tab');
    expect(name).toContain('Name. button. Click to sort ascending');
    expect(name).not.toMatch(/caret/i);
    expect(await key('age', 'Tab')).toContain('Age. button. Click to sort ascending');
    await key('age sorted', 'Enter');
    await expect(page.locator('th', { hasText: 'Age' })).toHaveAttribute('aria-sort', 'ascending');
    // Reached again, the header is said to be sorted, and the hint is the next order.
    await key('back to name', 'Shift+Tab');
    const again = await key('age again', 'Tab');
    expect(again).toContain('column header sorted ascending');
    expect(again).toContain('Age. button. Click to sort descending');

    // The filter button by its name, a button that opens a menu; Enter opens the menu, named after the column, on its first
    // value with its state.
    const filter = await key('filter', 'Tab');
    expect(filter).toContain('Filter menu: City. collapsed button. opens menu');
    const menu = await key('filter open', 'Enter');
    expect(menu).toContain('City. menu. Oslo. check menu item not checked');
    expect(await key('filter close', 'Escape')).toContain('Filter menu: City. collapsed button');

    // The expand button of the first row and the box of the row, with their state; their key changes it.
    expect(await key('expand', 'Tab')).toContain('Expand row. collapsed button');
    expect(await key('expand pressed', 'Space')).toContain('Collapse row. expanded');
    expect(await key('row box', 'Tab')).toContain('Select row. check box not checked');
    expect(await key('row box pressed', 'Space')).toContain('checked');
  } finally {
    console.log(heard.join('\n'));
  }
});
