// Accessibility of the Table with axe-core (specs/table.md, A1 to A10; rule 9.1: no critical or serious violation). jsdom has
// no layout, so the contrast and region rules are off; the colors are checked in the browser.
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Table from '../src/lib/Table/Table.svelte';
import { SELECTION_ALL } from '../src/lib/Table/constants';

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

async function violations(): Promise<string[]> {
  const result = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  return result.violations
    .filter((violation) => violation.impact === 'critical' || violation.impact === 'serious')
    .map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.html).join(' ')}`);
}

const dataSource = [
  { key: '1', name: 'Ann', age: 30, children: [{ key: '1-1', name: 'Kid', age: 3 }] },
  { key: '2', name: 'Bob', age: 40 }
];

const columns = [
  { title: 'Name', dataIndex: 'name', sorter: (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name) },
  {
    title: 'Age',
    dataIndex: 'age',
    resizable: true,
    width: 120,
    filters: [{ text: 'Thirty', value: 30 }],
    onFilter: (value: unknown, record: { age: number }) => record.age === value
  }
];

const details = createRawSnippet(() => ({ render: () => '<p>Details</p>' }));

const show = async (props: Record<string, unknown>) => {
  render(Table, { props: { dataSource, columns, 'aria-label': 'People', ...props } as never });
  await tick();
};

describe('a11y: the Table', () => {
  it.each<[string, Record<string, unknown>]>([
    ['plain', {}],
    ['with a title and a footer', { title: 'People', footer: 'End', 'aria-label': undefined }],
    ['bordered and small', { bordered: true, size: 'small' }],
    ['selection with a menu', { rowSelection: { selections: [SELECTION_ALL] } }],
    ['radio selection', { rowSelection: { type: 'radio' } }],
    ['expanded rows', { expandable: { expandedRowRender: details, defaultExpandAllRows: true, showExpandAll: true } }],
    ['tree data, linked selection', { rowSelection: { checkStrictly: false }, expandable: { defaultExpandAllRows: true } }],
    ['empty', { dataSource: [] }],
    ['loading', { loading: true }],
    ['grouped header', { columns: [{ title: 'Person', children: columns }] }],
    ['fixed and scrolling', { scroll: { x: 800, y: 200 }, columns: [{ ...columns[0], fixed: true, width: 100 }, columns[1]] }],
    ['virtual', { virtual: true, scroll: { y: 200 } }]
  ])('%s: no critical or serious violation', async (_, props) => {
    await show(props);
    expect(await violations()).toEqual([]);
  });

  it('A1: a native table with a name, column headers with scope', async () => {
    await show({});
    expect(screen.getByRole('table', { name: 'People' }).tagName).toBe('TABLE');
    expect(screen.getAllByRole('columnheader').every((header) => header.getAttribute('scope') === 'col')).toBe(true);
  });

  it('A2: the sort control is a button in the header; only a sorted header has aria-sort', async () => {
    await show({});
    const button = screen.getByRole('button', { name: 'Name' });
    expect(button.closest('th')).not.toBeNull();
    expect(screen.getAllByRole('columnheader').some((header) => header.hasAttribute('aria-sort'))).toBe(false);
    await fireEvent.click(button);
    expect(button.closest('th')!.getAttribute('aria-sort')).toBe('ascending');
    expect(button.querySelector('.ads-table-column-sorter')!.getAttribute('aria-hidden')).toBe('true');
  });

  it('A3: the filter is a button in the Tab order, named, with a popup', async () => {
    await show({});
    const trigger = screen.getByRole('button', { name: 'Filter menu: Age' });
    expect(trigger.tabIndex).toBe(0);
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('A4: the expand button tells its state', async () => {
    await show({});
    const button = screen.getByRole('button', { name: 'Expand row' });
    expect(button.getAttribute('aria-expanded')).toBe('false');
    await fireEvent.click(button);
    expect(screen.getByRole('button', { name: 'Collapse row' }).getAttribute('aria-expanded')).toBe('true');
  });

  it('A5: getCheckboxProps gives a box its own name', async () => {
    await show({ rowSelection: { getCheckboxProps: (record: { name: string }) => ({ 'aria-label': `Select ${record.name}` }) } });
    expect(screen.getByRole('checkbox', { name: 'Select Ann' })).toBeTruthy();
  });

  it('A5: the selection menu is a menu button', async () => {
    await show({ rowSelection: { selections: true } });
    const trigger = screen.getByRole('button', { name: 'Selection menu' });
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
  });

  it('A10: the resize handle is a focusable separator with its values', async () => {
    await show({});
    const handle = screen.getByRole('separator', { name: 'Resize column: Age' });
    expect(handle.tabIndex).toBe(0);
    expect(handle.getAttribute('aria-orientation')).toBe('vertical');
    expect(handle.getAttribute('aria-valuenow')).toBe('120');
    expect(handle.getAttribute('aria-valuemin')).toBe('50');
    await fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(handle.getAttribute('aria-valuenow')).toBe('130');
  });

  it('V6: a virtual table counts its rows', async () => {
    await show({ virtual: true, scroll: { y: 200 } });
    expect(screen.getByRole('table').getAttribute('aria-rowcount')).toBe('3');
  });
});
