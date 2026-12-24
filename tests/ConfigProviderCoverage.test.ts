// Every component of the library takes the settings of ConfigProvider, or says why not (ai rule 5.6, specs/config-provider.md
// C7, C8, C6, C13). The checks of the settings are three tables (ConfigProviderDefaults, ConfigProviderKeys,
// ConfigProviderLocale); this test makes sure a new component has its rows there, so that forgetting one is a red test
// with the name of the component, not a silent gap.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONFIG_COMPONENT_KEYS } from '../src/lib/ConfigProvider/types';

const root = join(import.meta.dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

/** The components the library exports, with their files. */
const exported = [...read('src/lib/index.ts').matchAll(/export \{ default as (\w+) \} from '\.\/([\w/]+\.svelte)';/g)].map((m) => ({
  name: m[1]!,
  file: `src/lib/${m[2]!}`
}));

/** The props a component destructures from `$props()`. */
function propsOf(file: string): string[] {
  const body = /let \{\n([\s\S]*?)\n {2}\}(?:: [^\n]*)? = \$props\(\);/.exec(read(file))?.[1] ?? '';
  return [...body.matchAll(/^ {4}(\w+)(?=[:,\s=]|$)/gm)].map((m) => m[1]!);
}

/** The rows of the table of ConfigProviderDefaults: name and the settings it checks. */
const defaultsSource = read('tests/ConfigProviderDefaults.test.ts');
const defaultsRows = defaultsSource
  // A row starts with `{ name: '…'`; a `name:` inside its props (a data row of a Table) does not start one.
  .split(/(?=\{\s*name: ')/)
  .slice(1)
  .map((row) => ({
    name: /name: '(\w+)'/.exec(row)![1]!,
    size: /\bsize: \[/.test(row),
    disabled: /\bdisabled: true\b/.test(row),
    variant: /\bvariant: true\b/.test(row)
  }));

/** The components that have the prop but do not take the setting of the provider, and why (C7, C8). */
const NOT_SIZE: Record<string, string> = {
  Badge: 'its size is not documented for componentSize in React, not checked (C7)',
  Divider: 'its size is the margin, and the default depends on the title (C7)',
  Drawer: 'its size is the width (C7)',
  Space: 'its size is the gap; it has the key space.size (C7)',
  SpaceCompact: 'it gives its own size to its children (C7)',
  Form: 'it is itself a source of componentSize (C8b)'
};
const NOT_DISABLED: Record<string, string> = {
  Tag: 'not a field (C8)',
  CheckableTag: 'not a field (C8)',
  CheckableTagGroup: 'not a field (C8)',
  Pagination: 'not a field (C8)',
  Tree: 'not a field (C8)',
  TreeNode: 'not a field (C8)',
  MenuItem: 'not a field (C8)',
  MenuSubMenu: 'not a field (C8)',
  Dropdown: 'not a field (C8)',
  Popconfirm: 'not a field (C8)',
  TypographyLink: 'not a field (C8)',
  TabPane: 'not a field (C8)',
  SelectOption: 'an option follows its Select',
  Form: 'it is itself a source of componentDisabled (C8b)'
};
const NOT_VARIANT: Record<string, string> = {
  Card: 'its variant is the look of a card, not of a field: the key card.variant',
  Button: 'its variant is the look of a button, not of a field: the key button.variant',
  Alert: 'its variant is the look of an alert: the key alert.variant',
  Divider: 'its variant is the style of the line: the key divider.variant',
  Tag: 'its variant is the look of a tag: the key tag.variant',
  Form: 'it is itself a source of variant (C8b)',
  ConfigProvider: 'it is the source of variant'
};

describe('ConfigProvider: every component takes the settings, or says why not', () => {
  for (const [setting, skip] of [
    ['size', NOT_SIZE],
    ['disabled', NOT_DISABLED],
    ['variant', NOT_VARIANT]
  ] as const) {
    it(`${setting}: a component with the prop has a row in tests/ConfigProviderDefaults.test.ts, or a reason here`, () => {
      const missing = exported
        .filter(({ file }) => propsOf(file).includes(setting))
        .filter(({ name }) => !(name in skip) && !defaultsRows.some((row) => row.name === name && row[setting]))
        .map(({ name }) => name);
      expect(missing).toEqual([]);
    });

    it(`${setting}: every reason names a component that has the prop`, () => {
      const stale = Object.keys(skip).filter((name) => {
        const entry = exported.find((one) => one.name === name);
        return !entry || !propsOf(entry.file).includes(setting);
      });
      expect(stale).toEqual([]);
    });
  }

  /** The exported components that have no key, and why (Q10). */
  const NO_KEY: Record<string, string> = {
    AlertErrorBoundary: 'it draws an Alert with the alert key',
    ConfigProvider: 'the provider itself',
    ModalHost: 'it draws the dialogs of the modal key',
    MessageHost: 'it takes the message key as a whole',
    NotificationHost: 'it takes the notification key as a whole',
    SelectOption: 'a part of Select',
    SelectOptGroup: 'a part of Select',
    TreeNode: 'a part of Tree',
    DirectoryTree: 'a Tree with the tree key',
    CheckboxGroup: 'React has no key for it',
    RadioGroup: 'React has no key for it',
    CheckableTag: 'React has no key for it',
    CheckableTagGroup: 'React has no key for it',
    TabPane: 'a part of Tabs',
    CardGrid: 'React has no key for it',
    SkeletonAvatar: 'React has a key for Skeleton only',
    SkeletonButton: 'React has a key for Skeleton only',
    SkeletonImage: 'React has a key for Skeleton only',
    SkeletonInput: 'React has a key for Skeleton only',
    SkeletonNode: 'React has a key for Skeleton only',
    MenuItem: 'a part of Menu',
    MenuSubMenu: 'a part of Menu',
    MenuItemGroup: 'a part of Menu',
    MenuDivider: 'a part of Menu',
    Row: 'React has no key for Grid',
    Col: 'React has no key for Grid',
    SpaceCompact: 'React has no key for it',
    SpaceItem: 'a part of Space',
    SpaceAddon: 'a part of Space',
    FormItem: 'React has no key for it; the form key is for the form',
    Icon: 'React has no key for it',
    TableColumn: 'a part of Table',
    TableColumnGroup: 'a part of Table',
    TableSummary: 'a part of Table',
    TableSummaryRow: 'a part of Table',
    TableSummaryCell: 'a part of Table'
  };
  /** The key of each component: its name in lower camel case, or the React name (`ribbon`, `textArea`, `otp`, …). */
  const KEY_OF: Record<string, string> = {
    BadgeRibbon: 'ribbon',
    InputTextArea: 'textArea',
    InputOTP: 'otp',
    DateRangePicker: 'rangePicker',
    TimeRangePicker: 'timePicker',
    RadioButton: 'radio',
    TypographyText: 'typography',
    TypographyParagraph: 'typography',
    TypographyTitle: 'typography',
    TypographyLink: 'typography',
    Typography: 'typography'
  };
  const keyOf = (name: string) => KEY_OF[name] ?? name[0]!.toLowerCase() + name.slice(1);
  const keysSource = read('tests/ConfigProviderKeys.test.ts');

  it('a component has a key in CONFIG_COMPONENT_KEYS and a row in tests/ConfigProviderKeys.test.ts, or a reason here', () => {
    const missing = exported
      .filter(({ name }) => !(name in NO_KEY))
      .filter(({ name }) => {
        const key = keyOf(name);
        // A row of any component with the same key counts (Typography and its parts share one).
        const hasRow = new RegExp(`key: '${key}'`).test(keysSource);
        return !(CONFIG_COMPONENT_KEYS as readonly string[]).includes(key) || !hasRow;
      })
      .map(({ name }) => `${name} (${keyOf(name)})`);
    expect(missing).toEqual([]);
  });

  it('every key has a component, and every reason names an exported component', () => {
    const used = new Set(exported.filter(({ name }) => !(name in NO_KEY)).map(({ name }) => keyOf(name)));
    for (const host of ['message', 'notification']) used.add(host);
    expect(CONFIG_COMPONENT_KEYS.filter((key) => !used.has(key))).toEqual([]);
    expect(Object.keys(NO_KEY).filter((name) => !exported.some((one) => one.name === name))).toEqual([]);
  });

  it('a component that reads the language has a case in tests/ConfigProviderLocale.test.ts or e2e/config-provider.spec.ts', () => {
    const localeTests = read('tests/ConfigProviderLocale.test.ts') + read('e2e/config-provider.spec.ts');
    // A part is checked with its whole: the hosts with the calls they draw, FormItem with its Form.
    const CHECKED_AS: Record<string, string> = { MessageHost: 'Message', NotificationHost: 'Notification', FormItem: 'Form' };
    const readers = exported.filter(({ file }) => /localeSection\(|pickerLocale\(/.test(read(file)));
    const covered = (name: string) => new RegExp(`\\b${CHECKED_AS[name] ?? name}\\b`).test(localeTests);
    expect(readers.filter(({ name }) => !covered(name)).map(({ name }) => name)).toEqual([]);
  });
});
