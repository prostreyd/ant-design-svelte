// A value that both the app and the user change: the app gives A, the user chooses B, the app takes B, the app gives A
// back. After each step the last value given is what is seen, what a screen reader is told, what the app holds and what a
// form would send. A component that keeps its own copy of the value fails here silently: the screen says one thing and the
// app another. One table holds every such value of the library; a new one that is not in it is a red test.
//
//   by a prop      the app gives the value and takes the one of the callback, with no `bind:`
//   by bind:       a state of the app (fixtures/ControlledHost.svelte), inside a <form> of the browser
//   in a Form      the store of our Form (fixtures/ControlledField.svelte), sent with its button
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { createRawSnippet, tick, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '../src/lib/index';
import ControlledField from './fixtures/ControlledField.svelte';
import ControlledHost from './fixtures/ControlledHost.svelte';

type Props = Record<string, unknown>;

interface Case {
  /** Of which prop; the name of the test when it is not that of the prop. */
  title?: string;
  prop: string;
  props?: Props;
  /** What the app gives. */
  a: unknown;
  /** What the user chooses. */
  b: unknown;
  /** The user goes from A to B. */
  choose: () => Promise<unknown>;
  /** What is seen and what is told to a screen reader. */
  read: () => unknown;
  /** `read` at A and at B. */
  seen: [a: unknown, b: unknown];
  /** The callback of the change; `null` when the component has none. Default `onchange`. */
  callback?: string | null;
  /** The value in the arguments of the callback; the first one by default. */
  told?: (...args: never[]) => unknown;
  /** What a <form> of the browser sends at A and at B, for a component with a native field. */
  sent?: [a: string[], b: string[]];
  /** It is a field of our Form. */
  field?: true;
  /** The props that give the value, when it is not a prop of its own (`rowSelection.selectedRowKeys`): no `bind:` then. */
  give?: (value: unknown) => Props;
}

const root = join(__dirname, '..');
const one = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
const texts = (selector: string) => all(selector).map((element) => element.textContent!.trim());
const named = (selector: string, text: string) => all(selector).find((element) => element.textContent!.trim() === text)!;
const click = (find: () => Element) => () => userEvent.click(find());
const settled = async () => {
  await tick();
  // Two turns: a component may look at its native input again in a `setTimeout` of its own.
  for (let turn = 0; turn < 2; turn++) await new Promise((resolve) => setTimeout(resolve));
};

const text = (words: string) => createRawSnippet(() => ({ render: () => `<span>${words}</span>` }));
const anchor = createRawSnippet(() => ({ render: () => '<button type="button" id="anchor">Open</button>' }));
const options = [
  { label: 'One', value: 'one' },
  { label: 'Two', value: 'two' }
];
const day = (date: number) => new Date(2026, 11, date);
const time = (hour: number) => new Date(2026, 11, 10, hour, 0, 0);

/** A text field: from "old" to "new". */
const typed = (selector = 'input'): Pick<Case, 'prop' | 'a' | 'b' | 'choose' | 'read' | 'seen'> => ({
  prop: 'value',
  a: 'old',
  b: 'new',
  choose: async () => {
    await userEvent.clear(one(selector));
    await userEvent.type(one(selector), 'new');
  },
  read: () => one<HTMLInputElement>(selector).value,
  seen: ['old', 'new']
});
/** A box that is on or off, both ways. */
const toggled = (rest: Omit<Case, 'prop' | 'a' | 'b' | 'seen'> & { seen: [off: unknown, on: unknown] }): Case[] => [
  { ...rest, title: 'checked, turned on', prop: 'checked', a: false, b: true }
];
const turnedOff = (rest: Case): Case => ({
  ...rest,
  title: rest.title!.replace('turned on', 'turned off').replace('opened', 'closed'),
  a: rest.b,
  b: rest.a,
  seen: [rest.seen[1], rest.seen[0]],
  ...(rest.sent ? { sent: [rest.sent[1], rest.sent[0]] } : {})
});
const bothWays = (cases: Case[]): Case[] => cases.flatMap((entry) => [entry, turnedOff(entry)]);
const nativeBox = (icon: string) => () => ({ told: one<HTMLInputElement>('input').checked, drawn: !!one(icon) });
const checkedBoxes = () => ({
  told: all('input').map((input) => (input as HTMLInputElement).checked),
  drawn: texts('label[class*="-checked"]')
});

const panelShown = (selector: string) => all(selector).some((element) => element.dataset.state === 'open');
/** A panel that opens from an element, both ways. */
const opened = (panel: string, rest: Partial<Case> = {}): Case[] =>
  bothWays([
    {
      title: 'open, opened',
      prop: 'open',
      a: false,
      b: true,
      choose: click(() => one('#anchor')),
      read: () => panelShown(panel),
      seen: [false, true],
      callback: 'onopenchange',
      ...rest
    }
  ]);
const field = (rest: Partial<Case> = {}) =>
  opened('.ads-popup-frame', {
    choose: click(() => one('[role="combobox"]')),
    read: () => ({ told: one('[role="combobox"]').getAttribute('aria-expanded'), drawn: panelShown('.ads-popup-frame') }),
    seen: [
      { told: 'false', drawn: false },
      { told: 'true', drawn: true }
    ],
    ...rest
  });
/** A press on the field of a picker opens its panel and does not close it: a press outside does. */
const pickerField = (rest: Partial<Case> = {}) =>
  field({
    choose: async () => {
      await userEvent.click(one('[role="combobox"]').getAttribute('aria-expanded') === 'true' ? document.body : one('[role="combobox"]'));
    },
    ...rest
  });
const inputs = () => all('.ads-picker-input').map((input) => (input as HTMLInputElement).value);
const retype = (...values: string[]) => async () => {
  for (const [index, value] of values.entries()) {
    const input = all('.ads-picker-input')[index]!;
    await userEvent.clear(input);
    await userEvent.type(input, `${value}{Enter}`);
  }
};

const treeData = [
  { key: 'a', title: 'A', children: [{ key: 'c', title: 'C' }] },
  { key: 'b', title: 'B' }
];
const node = (title: string) => all('.ads-tree-node').find((row) => row.querySelector('.ads-tree-title')!.textContent === title)!;
const tree: Case[] = [
  {
    prop: 'selectedKeys',
    a: ['a'],
    b: ['b'],
    props: { treeData },
    choose: click(() => node('B').querySelector('.ads-tree-title')!),
    callback: 'onselect',
    read: () => ({ told: all('[role="treeitem"][aria-selected="true"]').map((row) => row.textContent!.trim()), drawn: texts('.ads-tree-node-selected') }),
    seen: [
      { told: ['A'], drawn: ['A'] },
      { told: ['B'], drawn: ['B'] }
    ]
  },
  {
    prop: 'expandedKeys',
    a: [],
    b: ['a'],
    props: { treeData },
    choose: click(() => node('A').querySelector('.ads-tree-switcher')!),
    callback: 'onexpand',
    read: () => ({ told: node('A').getAttribute('aria-expanded'), drawn: texts('.ads-tree-title') }),
    seen: [
      { told: 'false', drawn: ['A', 'B'] },
      { told: 'true', drawn: ['A', 'C', 'B'] }
    ]
  },
  {
    prop: 'checkedKeys',
    a: [],
    b: ['b'],
    props: { treeData, checkable: true },
    choose: click(() => node('B').querySelector('.ads-tree-checkbox')!),
    callback: 'oncheck',
    read: () => ({ told: node('B').getAttribute('aria-checked'), drawn: !!node('B').querySelector('.ads-checkbox-icon-checked') }),
    seen: [
      { told: 'false', drawn: false },
      { told: 'true', drawn: true }
    ]
  }
];

const people = [
  { key: '1', name: 'Ann' },
  { key: '2', name: 'Ben' },
  { key: '3', name: 'Cid' }
];
const rows = () => all('tbody tr.ads-table-row').map((row) => row.textContent!.trim());
const column = { title: 'Name', dataIndex: 'name', key: 'name' };
const sorter = (left: { name: string }, right: { name: string }) => left.name.localeCompare(right.name);
const pageOf = () => ({ told: one('[aria-current="page"]').textContent!.trim(), drawn: rows() });

const CASES: Record<string, Case[]> = {
  Input: [{ ...typed(), props: { name: 'v' }, sent: [['old'], ['new']], field: true }],
  InputPassword: [
    { ...typed(), props: { name: 'v' }, sent: [['old'], ['new']], field: true },
    ...bothWays([
      {
        title: 'visible, turned on',
        prop: 'visible',
        a: false,
        b: true,
        choose: click(() => one('.ads-input-password-toggle')),
        callback: 'onvisiblechange',
        read: () => ({ told: one('.ads-input-password-toggle').getAttribute('aria-pressed'), drawn: one('input').getAttribute('type') }),
        seen: [
          { told: 'false', drawn: 'password' },
          { told: 'true', drawn: 'text' }
        ]
      }
    ])
  ],
  InputSearch: [{ ...typed(), props: { name: 'v' }, sent: [['old'], ['new']], field: true }],
  InputTextArea: [{ ...typed('textarea'), props: { name: 'v' }, sent: [['old'], ['new']], field: true }],
  InputOTP: [
    {
      prop: 'value',
      a: '12',
      b: '34',
      props: { length: 2 },
      choose: async () => {
        for (const [index, digit] of ['3', '4'].entries()) {
          await userEvent.click(all('input')[index]!);
          await userEvent.keyboard(digit);
        }
      },
      read: () => all('input').map((input) => (input as HTMLInputElement).value),
      seen: [
        ['1', '2'],
        ['3', '4']
      ],
      field: true
    }
  ],
  Checkbox: bothWays(
    toggled({
      props: { name: 'v' },
      choose: click(() => one('input')),
      read: nativeBox('.ads-checkbox-icon-checked'),
      seen: [
        { told: false, drawn: false },
        { told: true, drawn: true }
      ],
      sent: [[], ['on']],
      field: true
    })
  ),
  CheckboxGroup: [
    {
      prop: 'value',
      a: ['one'],
      b: ['one', 'two'],
      props: { options, name: 'v' },
      choose: click(() => all('input')[1]!),
      read: checkedBoxes,
      seen: [
        { told: [true, false], drawn: ['One'] },
        { told: [true, true], drawn: ['One', 'Two'] }
      ],
      sent: [['one'], ['one', 'two']],
      field: true
    }
  ],
  Radio: toggled({
    props: { name: 'v' },
    choose: click(() => one('input')),
    read: nativeBox('.ads-radio-icon-checked'),
    seen: [
      { told: false, drawn: false },
      { told: true, drawn: true }
    ],
    sent: [[], ['on']]
  }),
  RadioButton: toggled({
    props: { name: 'v' },
    choose: click(() => one('input')),
    read: nativeBox('.ads-radio-button-checked'),
    seen: [
      { told: false, drawn: false },
      { told: true, drawn: true }
    ],
    sent: [[], ['on']]
  }),
  RadioGroup: ['default', 'button'].map((optionType) => ({
    title: `value, ${optionType}`,
    prop: 'value',
    a: 'one',
    b: 'two',
    props: { options, optionType, name: 'v' },
    choose: click(() => all('input')[1]!),
    read: checkedBoxes,
    seen: [
      { told: [true, false], drawn: ['One'] },
      { told: [false, true], drawn: ['Two'] }
    ],
    sent: [['one'], ['two']],
    field: true
  })),
  Switch: bothWays(
    toggled({
      choose: click(() => one('button[role="switch"]')),
      read: () => ({ told: one('[role="switch"]').getAttribute('aria-checked'), drawn: !!one('.ads-switch-checked') }),
      seen: [
        { told: 'false', drawn: false },
        { told: 'true', drawn: true }
      ],
      field: true
    })
  ),
  CheckableTag: bothWays(
    toggled({
      props: { children: text('Tag') },
      choose: click(() => one('.ads-tag-checkable')),
      read: () => ({ told: one('.ads-tag-checkable').getAttribute('aria-pressed'), drawn: !!one('.ads-tag-checkable-checked') }),
      seen: [
        { told: 'false', drawn: false },
        { told: 'true', drawn: true }
      ]
    })
  ),
  CheckableTagGroup: [
    { title: 'value, one', props: { options: ['A', 'B'] }, a: 'A', b: 'B', drawnB: ['B'] },
    { title: 'value, several', props: { options: ['A', 'B'], multiple: true }, a: ['A'], b: ['A', 'B'], drawnB: ['A', 'B'] }
  ].map(({ drawnB, ...rest }) => ({
    ...rest,
    prop: 'value',
    choose: click(() => named('.ads-tag-checkable', 'B')),
    read: () => ({ told: texts('[aria-pressed="true"]'), drawn: texts('.ads-tag-checkable-checked') }),
    seen: [
      { told: ['A'], drawn: ['A'] },
      { told: drawnB, drawn: drawnB }
    ],
    field: true
  })),
  Select: [
    {
      title: 'value, one',
      prop: 'value',
      a: 'one',
      b: 'two',
      props: { options, 'aria-label': 'Letter' },
      choose: async () => {
        await userEvent.click(one('[role="combobox"]'));
        await userEvent.click(named('[role="option"]', 'Two'));
      },
      read: () => ({ drawn: texts('.ads-select-item'), told: one('[role="combobox"]').textContent!.trim() }),
      seen: [
        { drawn: ['One'], told: 'One' },
        { drawn: ['Two'], told: 'Two' }
      ],
      field: true
    },
    {
      title: 'value, several',
      prop: 'value',
      a: ['one'],
      b: ['one', 'two'],
      props: { options, mode: 'multiple', 'aria-label': 'Letters' },
      choose: async () => {
        await userEvent.click(one('[role="combobox"]'));
        await userEvent.click(named('[role="option"]', 'Two'));
        await userEvent.keyboard('{Escape}');
      },
      read: () => ({ drawn: texts('.ads-select-tag-text'), told: one('[id$="-value"]').textContent!.trim() }),
      seen: [
        { drawn: ['One'], told: 'One' },
        { drawn: ['One', 'Two'], told: 'One, Two' }
      ],
      field: true
    },
    {
      prop: 'searchValue',
      a: 'o',
      b: 'tw',
      props: { options, showSearch: true, open: true, 'aria-label': 'Letter' },
      choose: async () => {
        await userEvent.clear(one('input'));
        await userEvent.type(one('input'), 'tw');
      },
      callback: 'onsearch',
      read: () => ({ drawn: one<HTMLInputElement>('input').value, told: texts('[role="option"]') }),
      seen: [
        { drawn: 'o', told: ['One', 'Two'] },
        { drawn: 'tw', told: ['Two'] }
      ]
    },
    ...field({ props: { options, 'aria-label': 'Letter' } })
  ],
  DatePicker: [
    { prop: 'value', a: day(10), b: day(24), props: { 'aria-label': 'Day' }, choose: retype('2026-12-24'), read: inputs, seen: [['2026-12-10'], ['2026-12-24']], field: true },
    {
      title: 'value, several',
      prop: 'value',
      a: [day(10)],
      b: [day(10), day(24)],
      props: { multiple: true, open: true, 'aria-label': 'Days', defaultPickerValue: day(1) },
      choose: click(() => one('[role="gridcell"][aria-label*="December 24"], [aria-label*="December 24"]')),
      read: () => ({ drawn: texts('.ads-selection-tag-text'), told: all('[role="gridcell"][aria-selected="true"]').length }),
      seen: [
        { drawn: ['2026-12-10'], told: 1 },
        { drawn: ['2026-12-10', '2026-12-24'], told: 2 }
      ],
      field: true
    },
    {
      prop: 'pickerValue',
      a: day(1),
      b: new Date(2027, 0, 1),
      props: { open: true, 'aria-label': 'Day' },
      choose: click(() => one('[aria-label="Next month"]')),
      callback: 'onpanelchange',
      read: () => texts('.ads-picker-title'),
      seen: [['Dec2026'], ['Jan2027']]
    },
    ...pickerField({ props: { 'aria-label': 'Day' } })
  ],
  DateRangePicker: [
    {
      prop: 'value',
      a: [day(10), day(12)],
      b: [day(20), day(24)],
      choose: retype('2026-12-20', '2026-12-24'),
      read: inputs,
      seen: [
        ['2026-12-10', '2026-12-12'],
        ['2026-12-20', '2026-12-24']
      ],
      field: true
    },
    ...pickerField()
  ],
  TimePicker: [
    { prop: 'value', a: time(10), b: time(14), props: { 'aria-label': 'Time' }, choose: retype('14:00:00'), read: inputs, seen: [['10:00:00'], ['14:00:00']], field: true },
    ...pickerField({ props: { 'aria-label': 'Time' } })
  ],
  TimeRangePicker: [
    {
      prop: 'value',
      a: [time(10), time(12)],
      b: [time(14), time(16)],
      choose: retype('14:00:00', '16:00:00'),
      read: inputs,
      seen: [
        ['10:00:00', '12:00:00'],
        ['14:00:00', '16:00:00']
      ],
      field: true
    },
    ...pickerField()
  ],
  Pagination: [
    {
      prop: 'current',
      a: 1,
      b: 3,
      props: { total: 50 },
      choose: click(() => one('[aria-label="Page 3"]')),
      read: () => ({ told: one('[aria-current="page"]').textContent!.trim(), drawn: texts('.ads-pagination-item-active') }),
      seen: [
        { told: '1', drawn: ['1'] },
        { told: '3', drawn: ['3'] }
      ]
    },
    {
      prop: 'pageSize',
      a: 10,
      b: 20,
      props: { total: 60, showSizeChanger: true },
      choose: async () => {
        await userEvent.click(one('[role="combobox"]'));
        await userEvent.click(named('[role="option"]', '20 / page'));
      },
      told: (_page: never, size: never) => size,
      read: () => ({ drawn: texts('.ads-select-item'), told: texts('.ads-pagination-item') }),
      seen: [
        { drawn: ['10 / page'], told: ['1', '2', '3', '4', '5', '6'] },
        { drawn: ['20 / page'], told: ['1', '2', '3'] }
      ]
    }
  ],
  Tabs: [
    {
      prop: 'activeKey',
      a: 'a',
      b: 'b',
      props: {
        items: [
          { key: 'a', label: 'A', children: 'First' },
          { key: 'b', label: 'B', children: 'Second' }
        ]
      },
      choose: click(() => named('[role="tab"]', 'B')),
      read: () => ({
        told: texts('[role="tab"][aria-selected="true"]'),
        drawn: all('[role="tabpanel"]').filter((panel) => !panel.hidden && panel.style.display !== 'none').map((panel) => panel.textContent!.trim())
      }),
      seen: [
        { told: ['A'], drawn: ['First'] },
        { told: ['B'], drawn: ['Second'] }
      ]
    }
  ],
  Card: [
    {
      prop: 'activeTabKey',
      a: 'a',
      b: 'b',
      props: {
        tabList: [
          { key: 'a', label: 'A' },
          { key: 'b', label: 'B' }
        ]
      },
      choose: click(() => named('[role="tab"]', 'B')),
      callback: 'ontabchange',
      read: () => texts('[role="tab"][aria-selected="true"]'),
      seen: [['A'], ['B']]
    }
  ],
  Menu: [
    {
      prop: 'selectedKeys',
      a: ['a'],
      b: ['b'],
      props: {
        mode: 'inline',
        items: [
          { key: 'a', label: 'A' },
          { key: 'b', label: 'B' }
        ]
      },
      choose: click(() => one('[data-ads-key="b"]')),
      callback: 'onselect',
      told: (info: never) => (info as { selectedKeys: string[] }).selectedKeys,
      read: () => ({ told: texts('[aria-checked="true"]'), drawn: texts('.ads-menu-item-selected') }),
      seen: [
        { told: ['A'], drawn: ['A'] },
        { told: ['B'], drawn: ['B'] }
      ]
    },
    {
      prop: 'openKeys',
      a: [],
      b: ['s'],
      props: { mode: 'inline', items: [{ key: 's', label: 'S', children: [{ key: 'c', label: 'C' }] }] },
      choose: click(() => one('[data-ads-key="s"]')),
      callback: 'onopenchange',
      read: () => one('[data-ads-key="s"]').getAttribute('aria-expanded'),
      seen: ['false', 'true']
    }
  ],
  Tree: tree,
  DirectoryTree: tree.map((entry) => ({ ...entry, ...(entry.prop === 'expandedKeys' ? { props: { ...entry.props, expandAction: false } } : {}) })),
  Dropdown: opened('.ads-popup-frame', { props: { trigger: ['click'], menu: { items: [{ key: 'a', label: 'A' }] }, children: anchor } }),
  Tooltip: opened('.ads-popup-frame', { props: { trigger: ['click'], title: 'Tip', children: anchor } }),
  Popover: opened('.ads-popup-frame', { props: { trigger: ['click'], title: 'Title', content: 'Text', children: anchor } }),
  Popconfirm: opened('.ads-popup-frame', { props: { title: 'Sure?', children: anchor } }),
  Modal: [
    {
      title: 'open, closed',
      prop: 'open',
      a: true,
      b: false,
      props: { title: 'Dialog', children: text('Content') },
      choose: click(() => one('[role="dialog"] [aria-label="Close"]')),
      callback: null,
      read: () => all('[role="dialog"]').filter((dialog) => !dialog.closest('[hidden], [inert], [style*="display: none"]')).length,
      seen: [1, 0]
    }
  ],
  Drawer: [
    {
      title: 'open, closed',
      prop: 'open',
      a: true,
      b: false,
      props: { title: 'Panel', children: text('Content') },
      choose: click(() => one('[role="dialog"] [aria-label="Close"]')),
      callback: null,
      read: () => all('[role="dialog"]').filter((dialog) => !dialog.closest('[hidden], [inert], [style*="display: none"]')).length,
      seen: [1, 0]
    }
  ],
  Table: [
    {
      title: 'pagination.current',
      prop: 'current',
      a: 1,
      b: 3,
      give: (current) => ({ pagination: { current, pageSize: 1 }, columns: [column], dataSource: people }),
      choose: click(() => one('[aria-label="Page 3"]')),
      told: (pagination: never) => (pagination as { current: number }).current,
      read: pageOf,
      seen: [
        { told: '1', drawn: ['Ann'] },
        { told: '3', drawn: ['Cid'] }
      ]
    },
    {
      title: 'pagination.pageSize',
      prop: 'pageSize',
      a: 10,
      b: 20,
      give: (pageSize) => ({
        pagination: { pageSize, showSizeChanger: true },
        columns: [column],
        dataSource: Array.from({ length: 25 }, (_, index) => ({ key: index, name: `N${index}` }))
      }),
      choose: async () => {
        await userEvent.click(one('[role="combobox"]'));
        await userEvent.click(named('[role="option"]', '20 / page'));
      },
      told: (pagination: never) => (pagination as { pageSize: number }).pageSize,
      read: () => rows().length,
      seen: [10, 20]
    },
    {
      title: 'column.sortOrder',
      prop: 'sortOrder',
      a: 'ascend',
      b: 'descend',
      give: (sortOrder) => ({ columns: [{ ...column, sorter, sortOrder }], dataSource: people }),
      choose: click(() => one('.ads-table-column-sorters')),
      told: (_page: never, _filters: never, sorted: never) => (sorted as { order: string }).order,
      read: () => ({ told: one('th').getAttribute('aria-sort'), drawn: rows() }),
      seen: [
        { told: 'ascending', drawn: ['Ann', 'Ben', 'Cid'] },
        { told: 'descending', drawn: ['Cid', 'Ben', 'Ann'] }
      ]
    },
    {
      title: 'column.filteredValue',
      prop: 'filteredValue',
      a: ['Ann'],
      b: ['Ann', 'Ben'],
      give: (filteredValue) => ({
        columns: [
          {
            ...column,
            filteredValue,
            filters: people.map(({ name }) => ({ text: name, value: name })),
            onFilter: (value: unknown, record: { name: string }) => record.name === value
          }
        ],
        dataSource: people
      }),
      choose: async () => {
        await userEvent.click(one('.ads-table-filter-trigger'));
        await userEvent.click(named('[role="menuitemcheckbox"]', 'Ben'));
        await userEvent.click(named('.ads-popup-frame button', 'OK'));
      },
      told: (_page: never, filters: never) => (filters as { name: string[] }).name,
      read: rows,
      seen: [['Ann'], ['Ann', 'Ben']]
    },
    {
      title: 'rowSelection.selectedRowKeys',
      prop: 'selectedRowKeys',
      a: ['1'],
      b: ['1', '2'],
      callback: 'rowSelection.onchange',
      give: (selectedRowKeys) => ({ rowSelection: { selectedRowKeys }, columns: [column], dataSource: people }),
      choose: click(() => all('tbody input')[1]!),
      read: () => ({ told: all('tbody input').map((input) => (input as HTMLInputElement).checked), drawn: texts('.ads-table-row-selected') }),
      seen: [
        { told: [true, false, false], drawn: ['Ann'] },
        { told: [true, true, false], drawn: ['Ann', 'Ben'] }
      ]
    },
    {
      title: 'expandable.expandedRowKeys',
      prop: 'expandedRowKeys',
      a: [],
      b: ['1'],
      callback: null,
      give: (expandedRowKeys) => ({
        expandable: { expandedRowKeys, expandedRowRender: createRawSnippet(() => ({ render: () => '<p class="more">More</p>' })) },
        columns: [column],
        dataSource: people.slice(0, 1)
      }),
      choose: click(() => one('tbody button')),
      read: () => ({ told: one('tbody button').getAttribute('aria-expanded'), drawn: texts('.more') }),
      seen: [
        { told: 'false', drawn: [] },
        { told: 'true', drawn: ['More'] }
      ]
    }
  ],
  ...Object.fromEntries(
    ['TypographyText', 'TypographyTitle', 'TypographyParagraph', 'TypographyLink'].map((name) => [
      name,
      [
        {
          prop: 'content',
          a: 'old',
          b: 'new',
          props: { editable: true },
          callback: 'editable.onchange',
          choose: async () => {
            await userEvent.click(one('.ads-typography-edit'));
            await userEvent.clear(one('textarea'));
            await userEvent.type(one('textarea'), 'new{Enter}');
          },
          read: () => texts('.ads-typography-content'),
          seen: [['old'], ['new']]
        },
        {
          prop: 'editing',
          a: false,
          b: true,
          props: { content: 'old', editable: true },
          callback: null,
          choose: click(() => one('.ads-typography-edit')),
          read: () => all('textarea').length,
          seen: [0, 1]
        },
        ...(['TypographyTitle', 'TypographyParagraph'].includes(name)
          ? [
              {
                prop: 'expanded',
                a: true,
                b: false,
                props: { content: 'old', ellipsis: { rows: 1, expandable: 'collapsible' } },
                callback: null,
                choose: click(() => one('[data-ads-expand]')),
                read: () => !!one('.ads-typography-expanded'),
                seen: [true, false] as [unknown, unknown]
              }
            ]
          : [])
      ] satisfies Case[]
    ])
  )
};

/** The values that are not held here, and why. */
const LEFT_OUT: Record<string, string> = {
  'Form.form': 'the store of the form, not a value',
  'Tree.loadedKeys': 'the user does not change it: a branch that has loaded is added',
  'DirectoryTree.loadedKeys': 'the user does not change it: a branch that has loaded is added',
  'DateRangePicker.pickerValue': 'a pair of months, one for each end: held by tests/DateRangePicker.test.ts'
};

const index = readFileSync(join(root, 'src/lib/index.ts'), 'utf8');
const bindable = [...index.matchAll(/export \{ default as (\w+) \} from '\.\/([^']+)'/g)].flatMap(([, name, file]) => {
  const props = /let \{([\s\S]*?)\}: /.exec(readFileSync(join(root, 'src/lib', file!), 'utf8'))?.[1] ?? '';
  return [...props.matchAll(/(\w+)(?:: \w+)? = \$bindable\(/g)].map((match) => `${name}.${match[1]}`);
});

/** Puts a callback in the props, also in one of their objects: `rowSelection.onchange`. */
function withCallback(props: Props, path: string | null, callback: unknown): Props {
  if (path === null) return props;
  const [first, second] = path.split('.') as [string, string?];
  if (!second) return { ...props, [first]: callback };
  return { ...props, [first]: { ...(typeof props[first] === 'object' ? (props[first] as Props) : {}), [second]: callback } };
}

afterEach(() => {
  cleanup();
  document.querySelectorAll('.ads-popup').forEach((element) => element.remove());
});

describe('a value that the app and the user change in turn', () => {
  it('every value of the library with `bind:` is held here, or says why not', () => {
    const held = new Set(Object.entries(CASES).flatMap(([name, cases]) => cases.map(({ prop }) => `${name}.${prop}`)));
    expect(bindable.length).toBeGreaterThan(50);
    expect(bindable.filter((value) => !held.has(value) && !(value in LEFT_OUT))).toEqual([]);
    expect(Object.keys(LEFT_OUT).filter((value) => !bindable.includes(value) || held.has(value))).toEqual([]);
  });

  for (const [name, cases] of Object.entries(CASES)) {
    describe(name, () => {
      for (const { title, prop, props = {}, a, b, choose, read, seen, callback = 'onchange', told, sent, field: inForm, give } of cases) {
        const lastTold = (spy: ReturnType<typeof vi.fn>) => {
          const args = spy.mock.lastCall as never[];
          return told ? told(...args) : args[0];
        };

        describe(title ?? prop, () => {
          it('by a prop: the app gives A, the user chooses B, the app takes B, the app gives A back', async () => {
            const spy = vi.fn();
            const at = (value: unknown) => withCallback(give ? give(value) : { ...props, [prop]: value }, callback, spy);
            const view = render((library as unknown as Record<string, Component<Props>>)[name]!, { props: at(a) });
            await settled();
            expect(read(), 'the app gave A').toEqual(seen[0]);
            for (const round of ['', ', once more']) {
              spy.mockClear();
              await choose();
              await settled();
              expect(read(), `the user chose B${round}`).toEqual(seen[1]);
              if (callback) expect(lastTold(spy), `the app is told B${round}`).toEqual(b);
              spy.mockClear();
              await view.rerender(at(b));
              await settled();
              expect(read(), `the app took B${round}`).toEqual(seen[1]);
              await view.rerender(at(a));
              await settled();
              expect(read(), `the app gave A back${round}`).toEqual(seen[0]);
              expect(spy, 'the app is not told what it did itself').not.toHaveBeenCalled();
            }
          });

          if (give) return;

          it('by bind: the app holds what is seen, and a form sends it', async () => {
            const spy = vi.fn();
            const view = render(ControlledHost, { props: { of: name, prop, start: a, props: withCallback(props, callback, spy) } });
            const host = view.component as unknown as { give: (value: unknown) => void; held: () => unknown };
            const same = (step: string, value: unknown, at: 0 | 1) => {
              expect(read(), `${step}: seen`).toEqual(seen[at]);
              expect(host.held(), `${step}: held by the app`).toEqual(value);
              if (sent) expect(new FormData(one<HTMLFormElement>('form')).getAll('v'), `${step}: sent`).toEqual(sent[at]);
            };
            await settled();
            same('the app gave A', a, 0);
            for (const round of ['', ', once more']) {
              spy.mockClear();
              await choose();
              await settled();
              same(`the user chose B${round}`, b, 1);
              if (callback) expect(lastTold(spy), `the app is told B${round}`).toEqual(b);
              spy.mockClear();
              host.give(a);
              await settled();
              same(`the app gave A back${round}`, a, 0);
              expect(spy, 'the app is not told what it did itself').not.toHaveBeenCalled();
            }
          });

          if (!inForm) return;

          it('in a Form: the store holds what is seen, and the button sends it', async () => {
            const onfinish = vi.fn();
            // The form names its fields itself.
            const rest = Object.fromEntries(Object.entries(props).filter(([key]) => key !== 'name'));
            const view = render(ControlledField, { props: { of: name, prop, start: a, props: rest, onfinish } });
            const host = view.component as unknown as { give: (value: unknown) => void; held: () => unknown };
            const same = async (step: string, value: unknown, at: 0 | 1) => {
              await settled();
              expect(read(), `${step}: seen`).toEqual(seen[at]);
              expect(host.held(), `${step}: held by the form`).toEqual(value);
              onfinish.mockClear();
              await userEvent.click(one('button[type="submit"]'));
              await settled();
              expect(onfinish.mock.calls.map(([values]) => values.v), `${step}: sent`).toEqual([value]);
            };
            await same('the app gave A', a, 0);
            await choose();
            await same('the user chose B', b, 1);
            host.give(a);
            await same('the app gave A back', a, 0);
          });
        });
      }
    });
  }
});
