// The props that every component has and that draw nothing by themselves: `class`, `style`, `classNames`, `styles` and the
// native attributes. They behave the same everywhere, so one test holds them for all the components: one instance is
// drawn as it is, then with empty values, then with all of them set, then without them again.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, render } from '@testing-library/svelte';
import { createRawSnippet, tick, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '../src/lib/index';
import CommonPropsChild from './fixtures/CommonPropsChild.svelte';

const root = join(__dirname, '..');
const index = readFileSync(join(root, 'src/lib/index.ts'), 'utf8');
const exported = [...index.matchAll(/export \{ default as (\w+) \} from '\.\/([^']+)'/g)].map((match) => ({ name: match[1]!, file: match[2]! }));
const sourceOf = (file: string) => readFileSync(join(root, 'src/lib', file), 'utf8');

const text = (words: string) => createRawSnippet(() => ({ render: () => `<span>${words}</span>` }));
const children = text('Content');

interface Case {
  /** What the component needs to be drawn. */
  props?: Record<string, unknown>;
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

const CASES: Record<string, Case> = {
  Button: { props: { children } },
  Switch: {},
  Checkbox: { props: { children }, native: 'input' },
  CheckboxGroup: { props: { options: ['A', 'B'] } },
  Radio: { props: { children }, native: 'input' },
  RadioButton: { props: { children }, native: 'input' },
  RadioGroup: { props: { options: ['A', 'B'] } },
  Select: { props: { options: ['A', 'B'], 'aria-label': 'Letter' }, native: '[role="combobox"]' },
  SelectOption: { child: 'class' },
  SelectOptGroup: { child: 'class' },
  Tooltip: { props: { open: true, title: 'Tip', children }, panel: true },
  Popover: { props: { open: true, title: 'Title', content: 'Content', children }, panel: true },
  Popconfirm: { props: { open: true, title: 'Sure?', children }, panel: true },
  Dropdown: { props: { open: true, menu: { items: [{ key: 'a', label: 'A' }] }, children }, panel: true },
  // The root is the layer over the page; `class` is the one of the window.
  Modal: { props: { open: true, title: 'Title', children }, part: 'dialog' },
  Drawer: { props: { open: true, title: 'Title', children }, part: 'section' },
  Spin: { props: { description: 'Loading' } },
  Tree: { props: { treeData: [{ key: 'a', title: 'A' }] } },
  TreeNode: { child: 'style' },
  DirectoryTree: { props: { treeData: [{ key: 'a', title: 'A' }] } },
  Empty: {},
  Alert: { props: { title: 'Saved' } },
  Divider: { props: { children } },
  Tag: { props: { children } },
  CheckableTag: { props: { children } },
  CheckableTagGroup: { props: { options: ['A', 'B'] } },
  Badge: { props: { count: 5, children } },
  BadgeRibbon: { props: { text: 'New', children } },
  Skeleton: { props: { avatar: true } },
  SkeletonAvatar: {},
  SkeletonButton: {},
  SkeletonImage: {},
  SkeletonInput: {},
  SkeletonNode: { props: { children } },
  Tabs: { props: { type: 'editable-card', items: [{ key: 'a', label: 'A', children: 'One' }] }, aria: '[role="tablist"]' },
  TabPane: { child: 'style' },
  Card: { props: { title: 'Title', extra: 'More', cover: children, actions: ['Edit'], children } },
  CardMeta: { props: { avatar: children, title: 'Title', description: 'Text' } },
  CardGrid: { props: { children } },
  Icon: { props: { children } },
  Row: { props: { children } },
  Col: { props: { children } },
  // The parts are those of its items.
  Form: { props: { children }, part: null },
  FormItem: { props: { label: 'Name', children } },
  Menu: { props: { items: [{ key: 'a', label: 'A' }] }, press: '[role^="menuitem"]' },
  MenuItem: { child: 'class' },
  MenuSubMenu: { child: 'class' },
  MenuItemGroup: { child: 'class' },
  Pagination: { props: { total: 50 } },
  Input: { props: { 'aria-label': 'Name' }, native: 'input' },
  InputPassword: { props: { 'aria-label': 'Password' }, native: 'input' },
  InputSearch: { props: { 'aria-label': 'Search' }, native: 'input' },
  InputTextArea: { props: { 'aria-label': 'Text' }, native: 'textarea' },
  InputOTP: { props: { 'aria-label': 'Code' } },
  Typography: { props: { children } },
  TypographyTitle: { props: { children } },
  TypographyParagraph: { props: { children } },
  TypographyText: { props: { children } },
  TypographyLink: { props: { children, href: '#x' } },
  DatePicker: { props: { 'aria-label': 'Day' }, native: 'input' },
  DateRangePicker: {},
  TimePicker: { props: { 'aria-label': 'Time' }, native: 'input' },
  TimeRangePicker: {},
  Space: { props: { children } },
  SpaceItem: { props: { children } },
  SpaceCompact: { props: { children } },
  SpaceAddon: { props: { children } },
  Table: { props: { columns: [{ title: 'A', dataIndex: 'a' }], dataSource: [{ key: 1, a: 1 }] }, aria: 'table' },
  TableSummaryRow: { child: 'native' },
  TableSummaryCell: { child: 'native' }
};

/** The components that have none of these props. */
const OTHERWISE: Record<string, string> = {
  AlertErrorBoundary: 'draws its content, or an Alert whose look comes from the alert key of ConfigProvider',
  ModalHost: 'draws the windows of modal.info() and the rest, which take the props of Modal',
  MessageHost: 'draws the messages; their parts are held by tests/Message.test.ts',
  NotificationHost: 'draws the notifications; their parts are held by tests/Notification.test.ts',
  MenuDivider: 'a line with no props of its look',
  TableColumn: 'describes a column and draws nothing',
  TableColumnGroup: 'describes a group of columns and draws nothing',
  TableSummary: 'says where the summary stands, the rows and the cells in it take the props',
  ConfigProvider: 'a wrapper with no box (display: contents) that the user does not style; it gives the settings of the components inside'
};

/** The parts that `classNames` and `styles` of a component address, from its types. */
const partsOf = (name: string, file: string): string[] => {
  const folder = file.split('/')[0]!;
  const types = readFileSync(join(root, 'src/lib', folder, 'types.ts'), 'utf8');
  const union = (type: string) => new RegExp(`export type ${type} =([^;]+);`).exec(types)?.[1];
  const read = (body: string): string[] => [
    ...[...body.matchAll(/'(\w+)'/g)].map((match) => match[1]!),
    ...[...body.matchAll(/typeof (\w+)/g)].flatMap((match) => read(new RegExp(`const ${match[1]} = \\[([^\\]]*)\\]`).exec(types)?.[1] ?? '')),
    ...[...body.matchAll(/\b(\w+SemanticName)\b/g)].flatMap((match) => read(union(match[1]!) ?? ''))
  ];
  // A range picker has the parts of its picker, a kind of a component those of the component.
  return read(union(`${name}SemanticName`) ?? union(`${folder}SemanticName`) ?? '');
};
const has = (source: string, prop: string) => new RegExp(`\\b${prop}\\b`).test(/let \{([\s\S]*?)\}: /.exec(source)?.[1] ?? '');
/**
 * The page as it is drawn. An empty `style` is the same as none, and so is an empty `dir`, which Svelte leaves after it
 * sets the direction of an element again. The place of a panel is left out: nothing has a size in this environment.
 */
const drawn = () => document.body.innerHTML.replace(/ (style|dir)=""/g, '').replace(/translate\([^)]*\)/g, '').replace(/<!--.*?-->/g, '');

const settled = async () => {
  await tick();
  await new Promise((resolve) => setTimeout(resolve, 60));
};

afterEach(() => cleanup());

describe('class, style, classNames, styles and native attributes', () => {
  it('every component of the library is held here, or says why not', () => {
    const listed = [...Object.keys(CASES), ...Object.keys(OTHERWISE)];
    expect(exported.map(({ name }) => name).filter((name) => !listed.includes(name))).toEqual([]);
    expect(listed.filter((name) => !exported.some((one) => one.name === name))).toEqual([]);
  });

  for (const { name, file } of exported.filter((one) => one.name in CASES)) {
    const { props: needed = {}, native, part = 'root', aria, press, panel, child } = CASES[name]!;
    const component = (child ? CommonPropsChild : (library as unknown as Record<string, unknown>)[name]) as Component<Record<string, unknown>>;
    const props = child ? { of: name } : needed;
    const named = !child && has(sourceOf(file), 'classNames');
    const parts = named ? partsOf(name, file) : [];
    const each = <T>(value: (part: string) => T) => Object.fromEntries(parts.map((one) => [one, value(one)]));
    const styled = !panel && child !== 'class';

    describe(name, () => {
      it('empty values add nothing, and nothing stays of the ones taken away', async () => {
        const view = render(component, { props: { ...props } });
        // A panel is placed, and has come in, some time after it is open.
        await settled();
        const plain = drawn();
        expect(plain).not.toMatch(/class="[^"]*\b(undefined|null|false|\[object)/);
        const empty = { ...(panel ? {} : { class: '' }), ...(styled ? { style: '' } : {}), ...(named ? { classNames: {}, styles: {} } : {}) };
        await view.rerender({ ...props, ...empty });
        expect(drawn(), 'empty strings and objects').toBe(plain);
        if (named) {
          expect(parts.length, 'the parts are read from the types').toBeGreaterThan(1);
          await view.rerender({ ...props, ...empty, classNames: each(() => ''), styles: each(() => ({})) });
          expect(drawn(), 'empty parts').toBe(plain);
          await view.rerender({ ...props, ...empty, classNames: each(() => undefined), styles: each(() => ({ color: '', '--x': undefined })) });
          expect(drawn(), 'parts with no value').toBe(plain);
        }
        const set = {
          ...(panel ? {} : { class: 'own' }),
          ...(styled ? { style: '--own: 1' } : {}),
          ...(named ? { classNames: each((one) => `part-${one}`), styles: each(() => ({ '--part': '1' })) } : {}),
          ...(styled && child !== 'style' ? { 'data-own': 'yes' } : {})
        };
        await view.rerender({ ...props, ...set });
        expect(drawn()).not.toBe(plain);
        await view.rerender({ ...props, ...Object.fromEntries(Object.keys(set).map((key) => [key, undefined])) });
        expect(drawn(), 'after they are taken away').toBe(plain);
      });

      if (panel) return;

      it('class and style go to one element, and keep what the library set', async () => {
        const view = render(component, { props: { ...props, class: 'own two', ...(styled ? { style: '--own: 1; --rest: 2' } : {}) } });
        await tick();
        const own = document.querySelectorAll<HTMLElement>('.own');
        expect(own).toHaveLength(1);
        expect(own[0]).toHaveClass('two');
        expect([...own[0]!.classList].some((one) => one.startsWith('ads-'))).toBe(true);
        if (styled) expect(own[0]!.style.getPropertyValue('--own')).toBe('1');
        if (!named || part === null) return;
        await view.rerender({ ...props, class: 'own two', style: '--own: 1; --rest: 2', classNames: { [part]: 'part' }, styles: { [part]: { '--own': '9' } } });
        expect(own[0], `classNames.${part} is added to class`).toHaveClass('own', 'two', 'part');
        expect(own[0]!.style.getPropertyValue('--own'), `styles.${part} wins over style`).toBe('9');
        expect(own[0]!.style.getPropertyValue('--rest'), 'the rest of style stays').toBe('2');
      });

      if (child === 'class' || child === 'style') return;

      it('native attributes go to one element, and its handler is called', async () => {
        const onclick = vi.fn();
        render(component, { props: { ...props, class: 'own', 'data-own': 'yes', 'aria-describedby': 'note', onclick } });
        await tick();
        const found = document.querySelectorAll<HTMLElement>('[data-own]');
        expect(found).toHaveLength(1);
        const described = aria ? found[0]!.querySelector(aria) : found[0];
        expect(described!.getAttribute('aria-describedby')?.split(' ')).toContain('note');
        if (native) expect(found[0]!.matches(native), found[0]!.outerHTML.slice(0, 200)).toBe(true);
        else expect(found[0], 'the element of class').toHaveClass('own');
        (press ? found[0]!.querySelector<HTMLElement>(press)! : found[0]!).click();
        expect(onclick).toHaveBeenCalledTimes(1);
      });
    });
  }
});
