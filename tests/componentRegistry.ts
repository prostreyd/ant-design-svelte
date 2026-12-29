// What the table tests know about each component of the library, in one place: a new component is described once, here.
//
//   tests/commonProps.test.ts              reads `props` and `common`
//   tests/ConfigProviderDefaults.test.ts   reads `props` or `inProvider`, `size`, `disabled`, `variant`
//   tests/ConfigProviderKeys.test.ts       reads `props` or `inProvider`, and `key`
//   tests/ConfigProviderLocale.test.ts     reads `english`
//   tests/ConfigProviderCoverage.test.ts   compares the registry with the exports and the props of the library: a
//                                          component that is missing here, or has a prop it says nothing about, is a red
//                                          test with the name of the component
//
// A string in place of the data is the reason why the component is not checked. (C7, C8, Q10 and the rest are the items
// of specs/config-provider.md.)
import { createRawSnippet } from 'svelte';

export type Props = Record<string, unknown>;

/** Where `class`, `style`, `classNames`, `styles` and the native attributes of a component go. */
export interface CommonCase {
  /** Where the native attributes go, when it is not the element of `class`: a field, for a component around one. */
  native?: string;
  /** The part that `class` and `style` address too; `null` when none is. Default `root`. */
  part?: string | null;
  /** Where `aria-*` go, when it is another element than the rest. */
  aria?: string;
  /** What is pressed for `onclick`, when it is a callback of the component. */
  press?: string;
  /** No `class`, `style` and native attributes: the component draws only a panel over the page. */
  panel?: true;
  /** Drawn inside another component (fixtures/CommonPropsChild.svelte): `class` alone, or `style` and the rest too. */
  child?: 'class' | 'style' | 'native';
}

/** The key of a component in ConfigProvider (Q10, C13). */
export interface KeyCase {
  /** The key: a name of `CONFIG_COMPONENT_KEYS`. */
  name: string;
  /** `false`: the component has no `class` and `style` of its own. */
  look?: false;
  /** `false`: the component has no `classNames` and `styles`. */
  parts?: false;
  /** Samples of the other props the key gives, one prop each. */
  defaults?: Props[];
}

/** A component that shares the key of another one, whose rows check it. */
export interface SharedKey {
  name: string;
  checkedBy: string;
}

export interface Entry {
  /** What the component needs to be drawn, the same in every table. */
  props?: Props;
  /** Other props for the ConfigProvider tables, only where `props` would hide a look that they check: say which. */
  inProvider?: Props;
  common: CommonCase | string;
  /** The sizes it takes from `componentSize` (C7), the ones that differ from its default. Only with a `size` prop. */
  size?: string[] | string;
  /** It takes `componentDisabled` (C8). Only with a `disabled` prop. */
  disabled?: true | string;
  /** It takes the `variant` of the provider. Only with a `variant` prop. */
  variant?: true | string;
  key: KeyCase | SharedKey | string;
  /** The props that show its built-in texts, for the comparison with the English package (C6). */
  english?: Props;
}

const text = (words: string) => createRawSnippet(() => ({ render: () => `<span>${words}</span>` }));
const children = text('Content');
/** The element a popup opens from: without one a popup draws nothing. */
const anchor = createRawSnippet(() => ({ render: () => '<button type="button">Open</button>' }));
const options = [
  { label: 'One', value: 'one' },
  { label: 'Two', value: 'two' }
];
const both = ['small', 'large'];

const NOT_A_FIELD = 'not a field (C8)';
const NO_REACT_KEY = 'React has no key for it';

export const REGISTRY: Record<string, Entry> = {
  Alert: {
    props: { title: 'Saved' },
    common: {},
    variant: 'its variant is the look of an alert: the key alert.variant',
    key: { name: 'alert', defaults: [{ variant: 'filled' }, { closable: true }] },
    english: { title: 'X', closable: true }
  },
  AlertErrorBoundary: {
    common: 'draws its content, or an Alert whose look comes from the alert key of ConfigProvider',
    key: 'it draws an Alert with the alert key'
  },
  Badge: {
    props: { count: 5, children },
    // Alone, not at the corner of something.
    inProvider: { count: 5 },
    common: {},
    size: 'its size is not documented for componentSize in React, not checked (C7)',
    key: { name: 'badge' }
  },
  BadgeRibbon: { props: { text: 'New', children }, common: {}, key: { name: 'ribbon' } },
  Button: {
    props: { children },
    common: {},
    size: both,
    disabled: true,
    variant: 'its variant is the look of a button, not of a field: the key button.variant',
    key: { name: 'button', defaults: [{ shape: 'round' }, { color: 'green' }, { variant: 'filled' }] }
  },
  Card: {
    props: { title: 'Title', extra: 'More', cover: children, actions: ['Edit'], children },
    common: {},
    size: ['small'],
    variant: 'its variant is the look of a card, not of a field: the key card.variant',
    key: { name: 'card', defaults: [{ variant: 'borderless' }] }
  },
  CardGrid: { props: { children }, common: {}, key: NO_REACT_KEY },
  CardMeta: { props: { avatar: children, title: 'Title', description: 'Text' }, common: {}, key: { name: 'cardMeta' } },
  CheckableTag: { props: { children }, common: {}, disabled: NOT_A_FIELD, key: NO_REACT_KEY },
  CheckableTagGroup: { props: { options: ['A', 'B'] }, common: {}, disabled: NOT_A_FIELD, key: NO_REACT_KEY },
  Checkbox: { props: { children }, common: { native: 'input' }, disabled: true, key: { name: 'checkbox' } },
  CheckboxGroup: { props: { options }, common: {}, disabled: true, key: NO_REACT_KEY },
  Col: { props: { children }, common: {}, key: 'React has no key for Grid' },
  ConfigProvider: {
    common: 'a wrapper with no box (display: contents) that the user does not style; it gives the settings of the components inside',
    variant: 'it is the source of variant',
    key: 'the provider itself'
  },
  DatePicker: {
    props: { 'aria-label': 'Day' },
    common: { native: 'input' },
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'datePicker', defaults: [{ allowClear: false }, { variant: 'filled' }, { suffix: null }] },
    english: {}
  },
  DateRangePicker: {
    // What describes the field goes to the inputs, not to the group (A5 of specs/date-picker.md).
    common: { aria: 'input' },
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'rangePicker', defaults: [{ allowClear: false }, { variant: 'borderless' }] }
  },
  DirectoryTree: { props: { treeData: [{ key: 'a', title: 'A' }] }, common: {}, key: 'a Tree with the tree key' },
  Divider: {
    props: { children },
    // A plain line, with no title.
    inProvider: {},
    common: {},
    size: 'its size is the margin, and the default depends on the title (C7)',
    variant: 'its variant is the style of the line: the key divider.variant',
    key: { name: 'divider', defaults: [{ variant: 'dashed' }] }
  },
  Drawer: {
    props: { open: true, title: 'Panel', children },
    common: { part: 'section' },
    size: 'its size is the width (C7)',
    key: { name: 'drawer', defaults: [{ closable: false }, { mask: false }] },
    english: { open: true, title: 'Panel', resizable: true }
  },
  Dropdown: {
    props: { open: true, menu: { items: [{ key: 'a', label: 'A' }] }, children: anchor },
    common: { panel: true },
    disabled: NOT_A_FIELD,
    key: { name: 'dropdown', look: false }
  },
  Empty: { common: {}, key: { name: 'empty', defaults: [{ image: 'simple' }] }, english: {} },
  Form: {
    props: { children },
    // The parts are those of its items.
    common: { part: null },
    size: 'it is itself a source of componentSize (C8b)',
    disabled: 'it is itself a source of componentDisabled (C8b)',
    variant: 'it is itself a source of variant (C8b)',
    key: { name: 'form' }
  },
  FormItem: { props: { label: 'Name', children }, common: {}, key: 'React has no key for it; the form key is for the form' },
  Icon: { props: { children }, common: {}, key: NO_REACT_KEY },
  Input: {
    props: { 'aria-label': 'Name' },
    common: { native: 'input' },
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'input', defaults: [{ variant: 'filled' }] },
    english: { allowClear: true, value: 'x' }
  },
  InputOTP: {
    props: { 'aria-label': 'Code' },
    common: {},
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'otp', defaults: [{ variant: 'filled' }] }
  },
  InputPassword: {
    props: { 'aria-label': 'Password' },
    common: { native: 'input' },
    disabled: true,
    key: { name: 'inputPassword' },
    english: {}
  },
  InputSearch: { props: { 'aria-label': 'Search' }, common: { native: 'input' }, size: both, disabled: true, key: { name: 'inputSearch' } },
  InputTextArea: {
    props: { 'aria-label': 'Text' },
    common: { native: 'textarea' },
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'textArea', defaults: [{ variant: 'underlined' }] }
  },
  Menu: { props: { items: [{ key: 'a', label: 'A' }] }, common: { press: '[role^="menuitem"]' }, key: { name: 'menu' } },
  MenuDivider: { common: 'a line with no props of its look', key: 'a part of Menu' },
  MenuItem: { common: { child: 'class' }, disabled: NOT_A_FIELD, key: 'a part of Menu' },
  MenuItemGroup: { common: { child: 'class' }, key: 'a part of Menu' },
  MenuSubMenu: { common: { child: 'class' }, disabled: NOT_A_FIELD, key: 'a part of Menu' },
  MessageHost: {
    common: 'draws the messages; their parts are held by tests/Message.test.ts',
    key: 'it takes the message key as a whole'
  },
  Modal: {
    props: { open: true, title: 'Dialog', children },
    // The root is the layer over the page; `class` is the one of the window.
    common: { part: 'dialog' },
    key: { name: 'modal', defaults: [{ centered: true }, { closable: false }, { mask: false }] },
    english: { open: true, title: 'Dialog' }
  },
  ModalHost: {
    common: 'draws the windows of modal.info() and the rest, which take the props of Modal',
    key: 'it draws the dialogs of the modal key'
  },
  NotificationHost: {
    common: 'draws the notifications; their parts are held by tests/Notification.test.ts',
    key: 'it takes the notification key as a whole'
  },
  Pagination: {
    props: { total: 50 },
    common: {},
    size: both,
    disabled: NOT_A_FIELD,
    key: { name: 'pagination', defaults: [{ showSizeChanger: true }] },
    english: { total: 50, showSizeChanger: true, showQuickJumper: true }
  },
  Popconfirm: {
    props: { open: true, title: 'Sure?', children: anchor },
    common: { panel: true },
    disabled: NOT_A_FIELD,
    key: { name: 'popconfirm', look: false }
  },
  Popover: {
    props: { open: true, title: 'Title', content: 'Content', children: anchor },
    common: { panel: true },
    key: { name: 'popover', look: false }
  },
  Radio: { props: { children }, common: { native: 'input' }, disabled: true, key: { name: 'radio' } },
  RadioButton: { props: { children }, common: { native: 'input' }, disabled: true, key: { name: 'radio' } },
  RadioGroup: {
    props: { options },
    // Only the buttons of a group have a size.
    inProvider: { options, optionType: 'button' },
    common: {},
    size: both,
    disabled: true,
    key: NO_REACT_KEY
  },
  Row: { props: { children }, common: {}, key: 'React has no key for Grid' },
  Select: {
    props: { options, 'aria-label': 'Letter' },
    common: { native: '[role="combobox"]' },
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'select', defaults: [{ showSearch: true }, { variant: 'filled' }, { suffix: null }] }
  },
  SelectOptGroup: { common: { child: 'class' }, key: 'a part of Select' },
  SelectOption: { common: { child: 'class' }, disabled: 'an option follows its Select', key: 'a part of Select' },
  Skeleton: { props: { avatar: true }, common: {}, key: { name: 'skeleton' } },
  SkeletonAvatar: { common: {}, size: both, key: 'React has a key for Skeleton only' },
  SkeletonButton: { common: {}, size: both, key: 'React has a key for Skeleton only' },
  SkeletonImage: { common: {}, key: 'React has a key for Skeleton only' },
  SkeletonInput: { common: {}, size: both, key: 'React has a key for Skeleton only' },
  SkeletonNode: { props: { children }, common: {}, key: 'React has a key for Skeleton only' },
  Space: {
    props: { children },
    common: {},
    size: 'its size is the gap; it has the key space.size (C7)',
    key: { name: 'space', defaults: [{ size: 'large' }] }
  },
  SpaceAddon: { props: { children }, common: {}, key: 'a part of Space' },
  SpaceCompact: { props: { children }, common: {}, size: 'it gives its own size to its children (C7)', key: NO_REACT_KEY },
  SpaceItem: { props: { children }, common: {}, key: 'a part of Space' },
  Spin: { props: { description: 'Loading' }, common: {}, size: both, key: { name: 'spin' } },
  Switch: { common: {}, size: ['small'], disabled: true, key: { name: 'switch' } },
  TabPane: { common: { child: 'style' }, disabled: NOT_A_FIELD, key: 'a part of Tabs' },
  Table: {
    props: { columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }], dataSource: [{ key: '1', name: 'Ann' }] },
    common: { aria: 'table' },
    size: ['small', 'medium'],
    key: { name: 'table', defaults: [{ scroll: { x: 800 } }] },
    english: { columns: [{ title: 'Name', dataIndex: 'name', key: 'name', sorter: true }], dataSource: [] }
  },
  TableColumn: { common: 'describes a column and draws nothing', key: 'a part of Table' },
  TableColumnGroup: { common: 'describes a group of columns and draws nothing', key: 'a part of Table' },
  TableSummary: { common: 'says where the summary stands, the rows and the cells in it take the props', key: 'a part of Table' },
  TableSummaryCell: { common: { child: 'native' }, key: 'a part of Table' },
  TableSummaryRow: { common: { child: 'native' }, key: 'a part of Table' },
  Tabs: {
    props: { type: 'editable-card', items: [{ key: 'a', label: 'A', children: 'One' }] },
    // Tabs of the type line, with the indicator.
    inProvider: { items: [{ key: 'a', label: 'A' }] },
    common: { aria: '[role="tablist"]' },
    size: both,
    key: { name: 'tabs' },
    english: { type: 'editable-card', items: [{ key: 'a', label: 'A' }] }
  },
  Tag: {
    props: { closable: true, children },
    common: {},
    disabled: NOT_A_FIELD,
    variant: 'its variant is the look of a tag: the key tag.variant',
    key: { name: 'tag', defaults: [{ variant: 'outlined' }, { closeIcon: null }] },
    english: { closable: true }
  },
  TimePicker: {
    props: { 'aria-label': 'Time' },
    common: { native: 'input' },
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'timePicker', defaults: [{ allowClear: false }, { variant: 'filled' }] },
    english: {}
  },
  TimeRangePicker: {
    // What describes the field goes to the inputs, not to the group (A3 of specs/time-picker.md).
    common: { aria: 'input' },
    size: both,
    disabled: true,
    variant: true,
    key: { name: 'timePicker', defaults: [{ variant: 'filled' }] }
  },
  Tooltip: { props: { open: true, title: 'Tip', children: anchor }, common: { panel: true }, key: { name: 'tooltip', look: false } },
  Tree: { props: { treeData: [{ key: 'a', title: 'A' }] }, common: {}, disabled: NOT_A_FIELD, key: { name: 'tree' } },
  TreeNode: { common: { child: 'style' }, disabled: NOT_A_FIELD, key: 'a part of Tree' },
  Typography: { props: { children }, common: {}, key: { name: 'typography', checkedBy: 'TypographyText' } },
  TypographyLink: {
    props: { children, href: '#x' },
    common: {},
    disabled: NOT_A_FIELD,
    key: { name: 'typography', checkedBy: 'TypographyText' }
  },
  TypographyParagraph: { props: { children }, common: {}, key: { name: 'typography', checkedBy: 'TypographyText' } },
  TypographyText: {
    props: { children },
    common: {},
    key: { name: 'typography' },
    english: { copyable: { text: 'a' }, editable: true }
  },
  TypographyTitle: { props: { children }, common: {}, key: { name: 'typography', checkedBy: 'TypographyText' } }
};
