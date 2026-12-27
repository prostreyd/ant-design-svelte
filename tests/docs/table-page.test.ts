// The Table page of the documentation site must say what the component really does. The API, method and token tables are data
// (docs/src/docs/data/table.ts); these tests compare them with the sources.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, waitFor, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { tick, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  apiRows,
  columnRows,
  demos,
  expandableRows,
  keyRows,
  localeRows,
  methodRows,
  paginationRows,
  selectionRows,
  tokenRows
} from '../../docs/src/docs/data/table';
import { TABLE_LOCALE } from '../../src/lib/Table/locale';
import { modal } from '../../src/lib/Modal/modal';
import { withProviderFallback } from './providerDefaults';

const read = (path: string) => readFileSync(join(import.meta.dirname, '..', '..', path), 'utf8');
const table = read('src/lib/Table/Table.svelte');
const types = read('src/lib/Table/types.ts');
const tokensCss = read('src/lib/tokens.css');
const folder = join(import.meta.dirname, '..', '..', 'src/lib/Table');
const allSources = readdirSync(folder)
  .filter((file) => file.endsWith('.svelte'))
  .map((file) => readFileSync(join(folder, file), 'utf8'))
  .join('\n');

/** The property names written in a block of types.ts that starts with `start` and ends at `end`. */
function declared(start: string, end = '\n}'): string[] {
  const from = types.indexOf(start);
  expect(from, `${start} not found in types.ts`).toBeGreaterThanOrEqual(0);
  const body = types.slice(from, types.indexOf(end, from));
  return [...body.matchAll(/^ {2}'?([\w-]+)'?\??:/gm)].map((match) => match[1]);
}

/** The defaults of the `$props()` destructuring of the Table, by prop name. */
function defaults(): Map<string, string> {
  const body = /^ {2}let \{\n([\s\S]*?)\n {2}\}: [^=]*= \$props\(\);/m.exec(table)?.[1];
  expect(body, '$props() destructuring not found').toBeDefined();
  return withProviderFallback(new Map([...body!.matchAll(/^ {4}(\w+)(?:: \w+)? = ([^\n]*?),?$/gm)].map((match) => [match[1], match[2].trim()])), table);
}

const sorted = (list: string[]) => [...list].sort();

describe('Table page: API tables', () => {
  it('documents every prop of TableProps and nothing else', () => {
    const documented = apiRows.filter((row) => row.name !== 'native attributes').map((row) => row.name);
    expect(sorted(documented)).toEqual(sorted(declared('export type TableProps<T>', '\n};')));
  });

  const values = defaults();
  for (const row of apiRows.filter((r) => r.name !== 'native attributes')) {
    it(`${row.name}: the default column matches the component`, () => {
      const value = values.get(row.name);
      expect(row.default).toBe(value === undefined || value === 'undefined' ? '—' : value);
    });
  }

  it('the column table lists every field of a column', () => {
    const fields = [...declared('interface TableColumnCommon<T>'), ...declared('export interface TableColumnType<T>')];
    expect(sorted(columnRows.map((row) => row.name))).toEqual(sorted(fields));
  });

  it('rowSelection, expandable and locale tables list every field', () => {
    expect(sorted(selectionRows.map((row) => row.name))).toEqual(sorted(declared('export interface TableRowSelection<T>')));
    expect(sorted(expandableRows.map((row) => row.name))).toEqual(sorted(declared('export interface TableExpandable<T>')));
    expect(sorted(localeRows.map((row) => row.name))).toEqual(sorted(declared('export interface TableLocale')));
  });

  it('the locale table shows the English texts of TABLE_LOCALE', () => {
    for (const row of localeRows) expect(row.default).toBe(`'${TABLE_LOCALE[row.name as keyof typeof TABLE_LOCALE] as string}'`);
  });

  it('the pagination table lists what the table adds to Pagination', () => {
    expect(sorted(paginationRows.map((row) => row.name))).toEqual(sorted(declared('export type TablePaginationConfig', '\n};')));
  });

  it('lists every method the Table exports, with no other', () => {
    const exported = [...table.matchAll(/^ {2}export function (\w+)\(/gm)].map((match) => match[1]);
    expect(sorted(exported)).toEqual(sorted(methodRows.map((row) => row.name)));
  });

  it('describes every row in English, Russian and Chinese', () => {
    const rows = [...apiRows, ...columnRows, ...selectionRows, ...expandableRows, ...paginationRows, ...localeRows, ...methodRows, ...keyRows, ...tokenRows, ...demos];
    for (const row of rows) for (const lang of ['en', 'ru', 'zh'] as const) expect(row.description[lang].trim()).not.toBe('');
  });
});

describe('Table page: design tokens table', () => {
  const light = /:root\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? '';
  const tokens = new Map([...light.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim().toLowerCase()]));

  for (const row of tokenRows) {
    it(`${row.name}: exists in tokens.css with the documented default and is used by the Table`, () => {
      expect(tokens.get(row.name)).toBe(row.value.toLowerCase());
      expect(allSources).toContain(`var(${row.name})`);
    });
  }

  it('lists every --ads-table-* token of tokens.css', () => {
    const defined = [...tokens.keys()].filter((name) => name.startsWith('--ads-table-')).sort();
    expect(sorted(tokenRows.map((row) => row.name))).toEqual(defined);
  });
});

describe('Table page: examples', () => {
  const modules = import.meta.glob<{ default: Component }>('../../docs/src/docs/examples/table/*.svelte', { eager: true });
  const examples = Object.keys(modules).sort();
  const component = (slug: string) => modules[examples.find((file) => file.endsWith(`-${slug}.svelte`))!].default;

  afterEach(() => {
    modal.destroyAll();
    vi.restoreAllMocks();
  });

  /** Answers the open confirm dialog with the button of that name. */
  async function answer(name: string) {
    const dialog = await screen.findByRole('alertdialog');
    await userEvent.setup().click(within(dialog).getByRole('button', { name }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  }

  it('there is one example file for each demo, in the order of the page', () => {
    expect(examples.map((file) => file.replace(/^.*\/\d+-/, '').replace('.svelte', ''))).toEqual(demos.map((demo) => demo.slug));
  });

  it.each(demos.map((demo) => demo.slug))('%s: renders, and every table has a name', async (slug) => {
    render(component(slug));
    await tick();
    const tables = screen.getAllByRole('table');
    for (const element of tables) {
      const named = element.getAttribute('aria-label') ?? element.getAttribute('aria-labelledby');
      // The size demo names its table with its title.
      expect(named, `${slug}: a table without a name`).toBeTruthy();
    }
  });

  it('basic: a button in a cell tells below the table', async () => {
    render(component('basic'));
    await userEvent.setup().click(screen.getByRole('button', { name: 'Invite Jim Green' }));
    expect(screen.getByRole('status')).toHaveTextContent('Invited Jim Green');
  });

  it('selection: a box tells the selected keys below the table', async () => {
    render(component('selection'));
    await userEvent.setup().click(screen.getAllByRole('checkbox', { name: 'Select row' })[1]);
    expect(screen.getByRole('status')).toHaveTextContent('Selected: 1');
  });

  it('own-search: a search on another page shows its results from page 1, and a cleared one stays there', async () => {
    const { container } = render(component('own-search'));
    const user = userEvent.setup();
    const page = () => container.querySelector('.ads-pagination [aria-current="page"]')?.textContent?.trim();
    const titles = () => [...container.querySelectorAll('tbody .ads-table-row')].map((row) => row.querySelector('td')!.textContent!.trim());
    const second = async () => {
      await user.click(screen.getByRole('button', { name: 'Page 2' }));
      expect(page()).toBe('2');
    };
    await second();
    expect(titles()).toEqual(['The Time Machine', 'Frankenstein', 'The Trial', 'Brave New World']);
    // Six titles match: there still is a second page to stay on by mistake.
    await user.type(screen.getByRole('textbox', { name: 'Search titles' }), 'the');
    expect(page()).toBe('1');
    expect(titles()).toEqual(['The Great Gatsby', 'The Hobbit', 'The Time Machine', 'The Trial']);
    await second();
    expect(titles()).toEqual(['The Old Man and the Sea', 'The Catcher in the Rye']);
    await user.clear(screen.getByRole('textbox', { name: 'Search titles' }));
    expect(page()).toBe('1');
    expect(titles()).toHaveLength(4);
  });

  it('fixed: Edit names its row and tells below the table', async () => {
    render(component('fixed'));
    await userEvent.setup().click(screen.getByRole('button', { name: 'Edit Edward 3' }));
    expect(screen.getByRole('status')).toHaveTextContent('Edit Edward 3');
  });

  it('ajax: the server answers with a page; sort and filter ask again, and a late answer is dropped', async () => {
    const { container } = render(component('ajax'));
    const said = container.querySelector('.output')!;
    await waitFor(() => expect(said).toHaveTextContent('Loaded page 1 of 9'), { timeout: 2000 });
    expect(screen.getAllByText(/^User \d+$/)[0]).toHaveTextContent('User 1');
    const user = userEvent.setup();
    // Two sorts in a row: the answer to the first one comes after the second request and is dropped.
    await user.click(screen.getByText('Name'));
    await user.click(screen.getByText('Name'));
    await waitFor(() => expect(said).toHaveTextContent('Loaded page 1 of 9, descend'), { timeout: 2000 });
    expect(screen.getAllByText(/^User \d+$/)[0]).toHaveTextContent('User 87');
    await user.click(screen.getByRole('button', { name: 'Filter menu: Gender' }));
    await user.click(await screen.findByRole('menuitemcheckbox', { name: /Female/ }));
    await user.click(screen.getByRole('button', { name: 'OK' }));
    await waitFor(() => expect(said).toHaveTextContent('Loaded page 1 of 3, descend, female'), { timeout: 2000 });
    expect(new Set(screen.getAllByText(/^(fe)?male$/).map((cell) => cell.textContent!.trim()))).toEqual(new Set(['female']));
  });

  it('ajax: with the switch on the request fails, the table shows the error, and Try again turns it off and loads', async () => {
    const { container } = render(component('ajax'));
    const said = container.querySelector('.output')!;
    await waitFor(() => expect(said).toHaveTextContent('Loaded page 1 of 9'), { timeout: 2000 });
    const user = userEvent.setup();
    const failing = screen.getByRole('switch', { name: /Server fails/ });
    await user.click(failing);
    expect(failing).toBeChecked();

    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    const alert = await screen.findByRole('alert', {}, { timeout: 2000 });
    expect(alert).toHaveTextContent('Page 2 did not load: the server did not answer.');
    expect(screen.queryByText(/^User \d+$/)).toBeNull();
    // Said once, by the alert; the Page 2 that was pressed is gone with the pages, so the focus goes to Try again.
    expect(said).toHaveTextContent('');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Try again' })).toHaveFocus());

    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(failing).not.toBeChecked();
    await waitFor(() => expect(said).toHaveTextContent('Loaded page 2 of 9'), { timeout: 2000 });
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getAllByText(/^User \d+$/)[0]).toHaveTextContent('User 11');
    // Try again went away with the error: the focus goes to the first control of the table.
    await waitFor(() => expect(screen.getByText('Name').closest('th')!.contains(document.activeElement)).toBe(true));
  });

  it('ajax: the switch counts for the next request, not for one already sent; the first load takes no focus', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    try {
      const { container } = render(component('ajax'));
      // The first request has gone; the switch decides for the next one.
      screen.getByRole('switch', { name: /Server fails/ }).click();
      await vi.advanceTimersByTimeAsync(700);
      expect(container.querySelector('.output')).toHaveTextContent('Loaded page 1 of 9');
      expect(document.body).toHaveFocus();
    } finally {
      vi.useRealTimers();
    }
  });

  it('editable-cells: a click opens the field, Enter saves, Escape cancels, an empty text is refused', async () => {
    render(component('editable-cells'));
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Edit name: Edward King 1' }));
    const field = screen.getByRole('textbox', { name: 'Name' });
    expect(field).toHaveFocus();
    expect(field).toHaveValue('Edward King 1');
    await user.clear(field);
    await user.keyboard('{Enter}');
    expect(screen.getByRole('status')).toHaveTextContent('The cell cannot be empty');
    expect(field).toHaveAttribute('aria-invalid', 'true');
    await user.type(field, 'Ann{Enter}');
    expect(screen.getByRole('status')).toHaveTextContent('Saved name: Ann');
    expect(screen.queryByRole('textbox')).toBeNull();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Edit name: Ann' })).toHaveFocus());

    await user.click(screen.getByRole('button', { name: 'Edit address: London, Park Lane no. 0' }));
    await user.keyboard('Elsewhere{Escape}');
    expect(screen.getByRole('button', { name: 'Edit address: London, Park Lane no. 0' })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Edit address: London, Park Lane no. 0' })).toHaveFocus());

    // Leaving the field saves; leaving it empty keeps the old text.
    await user.click(screen.getByRole('button', { name: 'Edit name: Edward King 0' }));
    await user.keyboard('Eve');
    await user.click(screen.getByRole('button', { name: 'Add a row' }));
    expect(screen.getByRole('button', { name: 'Edit name: Eve' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Edit name: Eve' }));
    await user.clear(screen.getByRole('textbox', { name: 'Name' }));
    await user.click(document.body);
    expect(screen.getByRole('button', { name: 'Edit name: Eve' })).toBeInTheDocument();
  });

  it('editable-cells: rows are added and deleted, and the focus stays in the table', async () => {
    render(component('editable-cells'));
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Add a row' }));
    expect(screen.getByRole('status')).toHaveTextContent('Added Edward King 2');
    // Delete asks first, in a Popconfirm next to it (not a modal dialog); Cancel keeps the row.
    await user.click(screen.getByRole('button', { name: 'Delete Edward King 0' }));
    const question = await screen.findByRole('alertdialog', { name: 'Delete Edward King 0?' });
    expect(question).toHaveClass('ads-popover');
    expect(question).not.toHaveAttribute('aria-modal');
    await answer('Cancel');
    expect(screen.getByRole('status')).toHaveTextContent('Kept Edward King 0');
    expect(screen.getByRole('button', { name: 'Delete Edward King 0' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Delete Edward King 0' }));
    await answer('Delete');
    expect(screen.getByRole('status')).toHaveTextContent('Deleted Edward King 0');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Delete Edward King 1' })).toHaveFocus());
    await user.click(screen.getByRole('button', { name: 'Delete Edward King 2' }));
    await answer('Delete');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Delete Edward King 1' })).toHaveFocus());
    await user.click(screen.getByRole('button', { name: 'Delete Edward King 1' }));
    await answer('Delete');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Add a row' })).toHaveFocus());
  });

  it('editable-rows: Edit opens one row, Save checks it, Cancel and a new page drop the changes', async () => {
    render(component('editable-rows'));
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Edit Edward 1' }));
    const row = screen.getByRole('textbox', { name: 'Name' }).closest('tr')!;
    expect(within(row).getByRole('textbox', { name: 'Name' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Edit Edward 2' })).toBeDisabled();

    await user.clear(within(row).getByRole('textbox', { name: 'Name' }));
    await user.clear(within(row).getByRole('textbox', { name: 'Age' }));
    await user.type(within(row).getByRole('textbox', { name: 'Age' }), 'old');
    await user.click(screen.getByRole('button', { name: 'Save Edward 1' }));
    expect(screen.getByRole('status')).toHaveTextContent('Name is required. Age is a whole number');
    expect(within(row).getByRole('textbox', { name: 'Name' })).toHaveFocus();
    expect(within(row).getByRole('textbox', { name: 'Age' })).toHaveAttribute('aria-invalid', 'true');
    // Typing in a field takes its mark away.
    await user.type(within(row).getByRole('textbox', { name: 'Name' }), 'Bob');
    expect(within(row).getByRole('textbox', { name: 'Name' })).not.toHaveAttribute('aria-invalid');

    await user.clear(within(row).getByRole('textbox', { name: 'Age' }));
    await user.type(within(row).getByRole('textbox', { name: 'Age' }), '40{Enter}');
    expect(screen.getByRole('status')).toHaveTextContent('Saved Bob');
    expect(screen.getByRole('cell', { name: '40' })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Edit Bob' })).toHaveFocus());

    await user.click(screen.getByRole('button', { name: 'Edit Edward 2' }));
    await user.keyboard('X');
    // Cancel asks first: Keep editing leaves the row open, Discard drops the changes.
    await user.click(screen.getByRole('button', { name: 'Cancel editing Edward 2' }));
    expect(await screen.findByRole('alertdialog', { name: 'Discard the changes to Edward 2?' })).toBeInTheDocument();
    await answer('Keep editing');
    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Edward 2X');
    await user.click(screen.getByRole('button', { name: 'Cancel editing Edward 2' }));
    await answer('Discard');
    expect(screen.getByRole('status')).toHaveTextContent('Not saved');
    expect(screen.getByRole('button', { name: 'Edit Edward 2' })).toBeEnabled();

    // Escape asks too, with the focus on "Keep editing", which gives the focus back to the field of the Escape.
    await user.click(screen.getByRole('button', { name: 'Edit Edward 3' }));
    await user.click(screen.getByRole('textbox', { name: 'Address' }));
    await user.keyboard('{Escape}');
    expect(await screen.findByRole('alertdialog')).toHaveClass('ads-popover');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Keep editing' })).toHaveFocus());
    await answer('Keep editing');
    expect(screen.getByRole('textbox', { name: 'Address' })).toHaveFocus();
    await user.keyboard('{Escape}');
    await answer('Discard');
    expect(screen.queryByRole('textbox')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Edit Edward 4' }));
    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.getByRole('button', { name: 'Edit Edward 5' })).toBeEnabled();
  });

  it('resizable: the keys change the width that the page shows', async () => {
    render(component('resizable'));
    const handle = screen.getByRole('separator', { name: 'Resize column: Name' });
    handle.focus();
    await userEvent.setup().keyboard('{ArrowRight}');
    expect(screen.getByRole('status')).toHaveTextContent('Name 190 px');
  });
});
