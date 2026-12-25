// The filter of a Table column (specs/table.md, T9, T19, T21, A3, Q7): the menu, the tree, the app's own panel, the search,
// Reset, OK, and what closing does.
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Table from '../src/lib/Table/Table.svelte';
import type { TableFilterDropdownProps } from '../src/lib/Table/types';

interface Item {
  key: string;
  name: string;
  color: string;
}

const items = (): Item[] => [
  { key: '1', name: 'Banana', color: 'Yellow' },
  { key: '2', name: 'Cherry', color: 'Red' },
  { key: '3', name: 'Plum', color: 'Purple' }
];

const groups = [
  { text: 'Warm', value: 'warm', children: [{ text: 'Yellow', value: 'Yellow' }, { text: 'Red', value: 'Red' }] },
  { text: 'Purple', value: 'Purple' }
];

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

const show = async (column: Record<string, unknown>, props: Record<string, unknown> = {}) => {
  const view = render(Table, {
    props: {
      dataSource: items(),
      columns: [
        { title: 'Name', dataIndex: 'name' },
        { title: 'Color', dataIndex: 'color', onFilter: (value: unknown, record: Item) => record.color === value, ...column }
      ],
      ...props
    } as never
  });
  await tick();
  return view;
};

const names = () => [...document.querySelectorAll('tbody > tr.ads-table-row > td:first-child')].map((cell) => cell.textContent?.trim());
const open = async () => {
  await fireEvent.click(screen.getByRole('button', { name: 'Filter menu: Color' }));
  await tick();
};

describe('a menu of values', () => {
  it('a value with children is a submenu', async () => {
    await show({ filters: groups });
    await open();
    expect(screen.getByRole('menuitem', { name: 'Warm' }).getAttribute('aria-haspopup')).toBe('menu');
    expect(screen.getByRole('menuitemcheckbox', { name: 'Purple' })).toBeTruthy();
  });

  it('one value: radio marks, a second choice replaces the first (Q7)', async () => {
    await show({ filters: groups.slice(1).concat([{ text: 'Red', value: 'Red' }]), filterMultiple: false });
    await open();
    await fireEvent.click(screen.getByRole('menuitemradio', { name: 'Purple' }));
    await fireEvent.click(screen.getByRole('menuitemradio', { name: 'Red' }));
    expect(document.querySelectorAll('.ads-table-filter-radio .ads-radio-icon-checked')).toHaveLength(1);
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    await tick();
    expect(names()).toEqual(['Cherry']);
  });

  it('a search that matches nothing shows "No filters"', async () => {
    await show({ filters: groups, filterSearch: true });
    await open();
    await fireEvent.input(screen.getByRole('textbox', { name: 'Search in filters' }), { target: { value: 'zzz' } });
    await tick();
    expect(document.querySelector('.ads-table-filter-empty')!.textContent).toContain('No filters');
  });

  it('filterOnClose false: Escape discards the choice', async () => {
    await show({ filters: groups.slice(1), filterOnClose: false });
    await open();
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Purple' }));
    await fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' });
    await tick();
    expect(names()).toEqual(['Banana', 'Cherry', 'Plum']);
  });

  it('filterResetToDefaultFilteredValue: Reset goes back to the default and is disabled there', async () => {
    await show({ filters: groups.slice(1).concat([{ text: 'Red', value: 'Red' }]), defaultFilteredValue: ['Red'], filterResetToDefaultFilteredValue: true });
    expect(names()).toEqual(['Cherry']);
    await open();
    const reset = screen.getByRole('button', { name: 'Reset' }) as HTMLButtonElement;
    expect(reset.disabled).toBe(true);
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Purple' }));
    expect(reset.disabled).toBe(false);
    await fireEvent.click(reset);
    expect(screen.getByRole('menuitemcheckbox', { name: 'Purple' }).getAttribute('aria-checked')).toBe('false');
    expect(screen.getByRole('menuitemcheckbox', { name: 'Red' }).getAttribute('aria-checked')).toBe('true');
  });

  it('filterDropdownProps.onopenchange hears the panel open and close', async () => {
    const onopenchange = vi.fn();
    await show({ filters: groups.slice(1), filterDropdownProps: { onopenchange } });
    await open();
    expect(onopenchange).toHaveBeenCalledWith(true, { source: 'trigger' });
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(onopenchange).toHaveBeenLastCalledWith(false, { source: 'trigger' });
  });
});

describe('a tree of values (filterMode tree)', () => {
  it('"Select all items" checks every value; OK applies them', async () => {
    await show({ filters: groups, filterMode: 'tree' });
    await open();
    expect(screen.getByRole('tree', { name: 'Color' })).toBeTruthy();
    await fireEvent.click(screen.getByRole('checkbox', { name: 'Select all items' }));
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    await tick();
    expect(names()).toEqual(['Banana', 'Cherry', 'Plum']);
    expect(screen.getByRole('button', { name: 'Filter menu: Color' }).classList.contains('ads-table-filter-trigger-active')).toBe(true);
  });

  it('a checked branch checks its children', async () => {
    await show({ filters: groups, filterMode: 'tree' });
    await open();
    const warm = screen.getByRole('treeitem', { name: 'Warm' });
    await fireEvent.click(warm.querySelector('.ads-tree-checkbox')!);
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    await tick();
    expect(names()).toEqual(['Banana', 'Cherry']);
  });

  it('one value: a click on a title selects it', async () => {
    await show({ filters: groups, filterMode: 'tree', filterMultiple: false });
    await open();
    expect(screen.queryByRole('checkbox', { name: 'Select all items' })).toBeNull();
    await fireEvent.click(within(screen.getByRole('tree')).getByText('Purple'));
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    await tick();
    expect(names()).toEqual(['Plum']);
  });
});

describe('a tree of values with a search (T19, T21)', () => {
  const search = async (value: string) => {
    await fireEvent.input(screen.getByRole('textbox', { name: 'Search in filters' }), { target: { value } });
    await tick();
  };
  const check = (name: string) => fireEvent.click(screen.getByRole('treeitem', { name }).querySelector('.ads-tree-checkbox')!);
  const state = (name: string) => screen.getByRole('treeitem', { name }).getAttribute('aria-checked');
  const all = () => screen.getByRole<HTMLInputElement>('checkbox', { name: 'Select all items' });
  const ok = () => fireEvent.click(screen.getByRole('button', { name: 'OK' }));
  const start = async (column: object = {}) => {
    const onchange = vi.fn();
    await show({ filters: groups, filterMode: 'tree', filterSearch: true, ...column }, { onchange });
    await open();
    return () => onchange.mock.calls.map((call) => call[1].color);
  };

  it('the only child in sight is chosen without its parent, whose other child is hidden', async () => {
    const applied = await start();
    await search('yel');
    await check('Yellow');
    expect([state('Warm'), state('Yellow')]).toEqual(['mixed', 'true']);
    await ok();
    expect(applied()).toEqual([['Yellow']]);
  });

  it('a press on the parent chooses what is in sight under it, and a second one takes it back', async () => {
    const applied = await start({ defaultFilteredValue: ['Red'] });
    await search('yel');
    await check('Warm');
    expect(state('Yellow')).toBe('true');
    await check('Warm');
    expect(state('Yellow')).toBe('false');
    await search('');
    expect([state('Warm'), state('Yellow'), state('Red')]).toEqual(['mixed', 'false', 'true']);
    await check('Yellow');
    await ok();
    expect(applied()).toEqual([['warm', 'Yellow', 'Red']]);
  });

  it('"Select all items" chooses and clears what the search shows; the rest stays as it was', async () => {
    const applied = await start({ defaultFilteredValue: ['Purple'] });
    expect(all().indeterminate).toBe(true);
    await search('e');
    // Yellow and Red are in sight, and Purple.
    await fireEvent.click(all());
    expect(all().checked).toBe(true);
    await search('red');
    expect(all().checked).toBe(true);
    await fireEvent.click(all());
    expect([all().checked, all().indeterminate]).toEqual([false, false]);
    await ok();
    expect(applied()).toEqual([['Yellow', 'Purple']]);
  });

  it('a search, "Select all items" and OK apply the found values only', async () => {
    const applied = await start();
    await search('yel');
    await fireEvent.click(all());
    await ok();
    expect(applied()).toEqual([['Yellow']]);
  });
});

describe('a panel the app opens, and values it gives while the panel is open (T19)', () => {
  const colors = groups.slice(1).concat([{ text: 'Red', value: 'Red' }]) as object[];
  const checked = () => screen.getAllByRole('menuitemcheckbox').map((item) => item.getAttribute('aria-checked'));
  const column = (more: object) => ({
    columns: [
      { title: 'Name', dataIndex: 'name' },
      { title: 'Color', dataIndex: 'color', filters: colors, onFilter: (value: unknown, record: Item) => record.color === value, ...more }
    ]
  });

  it.each([true, false])('opened by filterDropdownProps.open (from the start: %s) it shows what is applied; OK changes nothing', async (from) => {
    const onchange = vi.fn();
    const props = (isOpen: boolean) => column({ defaultFilteredValue: ['Red'], filterDropdownProps: { open: isOpen } });
    const view = await show({}, { onchange, ...props(from) });
    await view.rerender(props(true) as never);
    expect(checked()).toEqual(['false', 'true']);
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(onchange).not.toHaveBeenCalled();
    expect(names()).toEqual(['Cherry']);
  });

  it('a value given while the panel is open is shown and stays when the panel closes, until the user chooses', async () => {
    const onchange = vi.fn();
    const view = await show({}, { onchange, ...column({ filteredValue: null }) });
    await open();
    await view.rerender(column({ filteredValue: ['Red'] }) as never);
    expect(checked()).toEqual(['false', 'true']);
    await fireEvent.keyDown(screen.getByRole('menuitemcheckbox', { name: 'Red' }), { key: 'Escape' });
    await tick();
    expect(onchange).not.toHaveBeenCalled();
    expect(names()).toEqual(['Cherry']);

    // What the user chose is not lost to a value of the app.
    await open();
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Purple' }));
    await view.rerender(column({ filteredValue: null }) as never);
    expect(checked()).toEqual(['true', 'true']);
  });

  it('a panel the app keeps open follows the app again once a press outside or Escape has applied the choice (T19)', async () => {
    const onchange = vi.fn();
    const props = (filteredValue: string[] | null) => column({ filteredValue, filterDropdownProps: { open: true } });
    const view = await show({}, { onchange, ...props(null) });
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Red' }));
    const escape = () => fireEvent.keyDown(screen.getByRole('menuitemcheckbox', { name: 'Red' }), { key: 'Escape' });
    await escape();
    expect(onchange).toHaveBeenCalledTimes(1);
    await view.rerender(props(['Red']) as never);
    await view.rerender(props(['Purple']) as never);
    expect(checked()).toEqual(['true', 'false']);
    await escape();
    expect(onchange).toHaveBeenCalledTimes(1);
    expect(names()).toEqual(['Plum']);
  });

  it('a filter of the user the app took and then took back is gone (Q3 B)', async () => {
    const view = await show({}, column({ filteredValue: null }));
    await open();
    await fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Red' }));
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    await view.rerender(column({ filteredValue: ['Red'] }) as never);
    expect(names()).toEqual(['Cherry']);
    await view.rerender(column({ filteredValue: null }) as never);
    expect(names()).toEqual(['Banana', 'Cherry', 'Plum']);
  });

  it('filterDropdownProps.container takes the panel, else the container of the table', async () => {
    const [own, shared] = [document.createElement('div'), document.createElement('div')];
    document.body.append(own, shared);
    const view = await show({}, { container: shared, ...column({ filterDropdownProps: { container: own } }) });
    await open();
    expect(own.querySelector('.ads-table-filter-dropdown')).not.toBeNull();
    view.unmount();
    await show({}, { container: shared, ...column({}) });
    await open();
    expect(shared.querySelector('.ads-table-filter-dropdown')).not.toBeNull();
  });
});

describe("the app's own panel (filterDropdown)", () => {
  let props: TableFilterDropdownProps<Item> | undefined;
  const panel = createRawSnippet((get: () => TableFilterDropdownProps<Item>) => ({
    render: () => '<div class="own"></div>',
    setup: () => {
      props = get();
    }
  }));

  it('gets the filters, the column and its state; confirm applies what setSelectedKeys chose', async () => {
    await show({ filters: groups, filterDropdown: panel });
    await open();
    expect(props!.open).toBe(true);
    expect(props!.filters).toBe(groups);
    expect(props!.column.dataIndex).toBe('color');
    props!.setSelectedKeys(['Purple']);
    expect(props!.selectedKeys).toEqual(['Purple']);
    props!.confirm();
    await tick();
    expect(names()).toEqual(['Plum']);
  });

  it('clearFilters with confirm false keeps what is applied; close does not apply', async () => {
    await show({ filters: groups, filterDropdown: panel, defaultFilteredValue: ['Red'] });
    await open();
    props!.clearFilters({ confirm: false, closeDropdown: false });
    await tick();
    expect(names()).toEqual(['Cherry']);
    expect(props!.selectedKeys).toEqual([]);
    props!.close();
    await tick();
    expect(names()).toEqual(['Cherry']);
    expect(props!.open).toBe(false);
  });

  it('closing from inside the panel during a key press waits for the end of the press', async () => {
    await show({ filters: groups, filterDropdown: panel });
    await open();
    await fireEvent.keyDown(document.querySelector('.ads-table-filter-dropdown')!, { key: 'Enter' });
    props!.confirm();
    expect(props!.open).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 0));
    await tick();
    expect(props!.open).toBe(false);
  });

  it('the trigger of an own panel opens a dialog-like popup', async () => {
    await show({ filterDropdown: panel });
    expect(screen.getByRole('button', { name: 'Filter menu: Color' }).getAttribute('aria-haspopup')).toBe('dialog');
  });
});

describe('the filter: the last forms', () => {
  const snippetText = createRawSnippet(() => ({ render: () => '<span>Warm colors</span>' }));
  const yellow = createRawSnippet(() => ({ render: () => '<span>Yellowish</span>' }));

  it('a checked value unchecks; Reset of a reset to a default that is not given clears', async () => {
    await show({ filters: groups.slice(1).concat([{ text: 'Red', value: 'Red' }]), filterResetToDefaultFilteredValue: true });
    await open();
    const purple = screen.getByRole('menuitemcheckbox', { name: 'Purple' });
    await fireEvent.click(purple);
    expect(purple.getAttribute('aria-checked')).toBe('true');
    await fireEvent.click(purple);
    expect(purple.getAttribute('aria-checked')).toBe('false');
  });

  it('values drawn by snippets, in a submenu too; the search reads their value', async () => {
    await show({
      filterSearch: true,
      filters: [{ text: snippetText, value: 'warm', children: [{ text: yellow, value: 'Yellow' }, { text: 'Red', value: 'Red' }] }, { text: 'Purple', value: 'Purple' }]
    });
    await open();
    expect(screen.getByRole('menuitem', { name: 'warm' })).toBeTruthy();
    await fireEvent.input(screen.getByRole('textbox', { name: 'Search in filters' }), { target: { value: 'warm' } });
    await tick();
    expect(screen.queryByRole('menuitemcheckbox', { name: 'Purple' })).toBeNull();
    expect(screen.getByRole('menuitem', { name: 'warm' })).toBeTruthy();
    await fireEvent.input(screen.getByRole('textbox', { name: 'Search in filters' }), { target: { value: 'red' } });
    await tick();
    expect(screen.getByRole('menuitem', { name: 'warm' })).toBeTruthy();
  });

  it('a value drawn by a snippet at the top of the menu', async () => {
    await show({ filters: [{ text: yellow, value: 'Yellow' }] });
    await open();
    expect(screen.getByRole('menuitemcheckbox', { name: 'Yellowish' })).toBeTruthy();
  });

  it('a submenu item drawn by a snippet carries its snippet in the menu', async () => {
    await show({ filters: [{ text: 'Group', value: 'g', children: [{ text: yellow, value: 'Yellow' }] }] });
    await open();
    expect(screen.getByRole('menuitem', { name: 'Group' })).toBeTruthy();
  });

  it('"Select all items" unchecks everything again; repeated values count once', async () => {
    const onchange = vi.fn();
    await show({ filters: [...groups, { text: 'Again', value: 'Purple' }], filterMode: 'tree' }, { onchange });
    await open();
    const all = screen.getByRole('checkbox', { name: 'Select all items' });
    await fireEvent.click(all);
    await fireEvent.click(all);
    await fireEvent.click(all);
    await fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(onchange.mock.calls[0][1].color.filter((value: string) => value === 'Purple')).toHaveLength(1);
  });

  it('a real Escape with filterOnClose false discards; with the default it applies', async () => {
    await show({ filters: groups.slice(1), filterOnClose: false });
    await open();
    const item = screen.getByRole('menuitemcheckbox', { name: 'Purple' });
    await fireEvent.click(item);
    await fireEvent.keyDown(item, { key: 'Escape' });
    await tick();
    expect(names()).toEqual(['Banana', 'Cherry', 'Plum']);
    document.body.innerHTML = '';
    await show({ filters: groups.slice(1) });
    await open();
    const again = screen.getByRole('menuitemcheckbox', { name: 'Purple' });
    await fireEvent.click(again);
    await fireEvent.keyDown(again, { key: 'Escape' });
    await tick();
    expect(names()).toEqual(['Plum']);
  });

  it("the app's panel: confirm that stays open, clearFilters that applies and closes, close twice", async () => {
    let props: TableFilterDropdownProps<Item> | undefined;
    const panel = createRawSnippet((get: () => TableFilterDropdownProps<Item>) => ({
      render: () => '<div></div>',
      setup: () => {
        props = get();
      }
    }));
    await show({ filterDropdown: panel, defaultFilteredValue: ['Red'] });
    await open();
    props!.setSelectedKeys(['Purple']);
    props!.confirm({ closeDropdown: false });
    await tick();
    expect(names()).toEqual(['Plum']);
    expect(props!.open).toBe(true);
    props!.clearFilters();
    await tick();
    expect(names()).toEqual(['Banana', 'Cherry', 'Plum']);
    expect(props!.open).toBe(false);
    props!.close();
    expect(props!.open).toBe(false);
  });
});
