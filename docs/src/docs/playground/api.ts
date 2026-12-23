// The API of the components, for the help of the playground editor: the rows of the API tables of the component pages
// (docs/src/docs/data/), so a tip says what the page says. Loaded per page on first use.
import type { Lang } from '../i18n';

/**
 * Where a component is documented: the page (`select`) and the exported table on it; `item` picks a table of a list. An empty
 * table: the page describes the component without a table of properties.
 */
interface Source {
  page: string;
  table: string;
  /** For a list of tables (the Menu page): the id of the table. */
  item?: string;
}

/**
 * Every component of the library and the table that lists its properties. A component that takes the properties of another
 * as well lists both, its own first. A unit test checks that every component the library exports is here, and every table.
 */
export const COMPONENT_API: Record<string, Source[]> = {
  Button: [{ page: 'button', table: 'apiRows' }],
  Switch: [{ page: 'switch', table: 'apiRows' }],
  Checkbox: [{ page: 'checkbox', table: 'apiRows' }],
  CheckboxGroup: [{ page: 'checkbox', table: 'groupApiRows' }],
  Radio: [{ page: 'radio', table: 'apiRows' }],
  RadioButton: [{ page: 'radio', table: 'buttonApiRows' }],
  RadioGroup: [{ page: 'radio', table: 'groupApiRows' }],
  Select: [{ page: 'select', table: 'apiRows' }],
  SelectOption: [{ page: 'select', table: 'optionApiRows' }],
  SelectOptGroup: [{ page: 'select', table: 'groupApiRows' }],
  Tooltip: [{ page: 'tooltip', table: 'apiRows' }],
  Popover: [{ page: 'popover', table: 'apiRows' }],
  Popconfirm: [{ page: 'popconfirm', table: 'apiRows' }],
  Modal: [{ page: 'modal', table: 'propRows' }],
  Drawer: [{ page: 'drawer', table: 'propRows' }],
  Spin: [{ page: 'spin', table: 'apiRows' }],
  Tree: [{ page: 'tree', table: 'apiRows' }],
  DirectoryTree: [
    { page: 'tree', table: 'directoryRows' },
    { page: 'tree', table: 'apiRows' }
  ],
  TreeNode: [{ page: 'tree', table: 'nodeRows' }],
  Empty: [{ page: 'empty', table: 'apiRows' }],
  Alert: [{ page: 'alert', table: 'apiRows' }],
  AlertErrorBoundary: [{ page: 'alert', table: 'boundaryRows' }],
  Badge: [{ page: 'badge', table: 'apiRows' }],
  BadgeRibbon: [{ page: 'badge', table: 'ribbonRows' }],
  Skeleton: [{ page: 'skeleton', table: 'apiRows' }],
  SkeletonAvatar: [{ page: 'skeleton', table: 'avatarRows' }],
  SkeletonButton: [{ page: 'skeleton', table: 'buttonRows' }],
  SkeletonImage: [{ page: 'skeleton', table: 'imageRows' }],
  SkeletonInput: [{ page: 'skeleton', table: 'inputRows' }],
  SkeletonNode: [{ page: 'skeleton', table: 'nodeRows' }],
  Card: [{ page: 'card', table: 'apiRows' }],
  CardMeta: [{ page: 'card', table: 'metaRows' }],
  CardGrid: [{ page: 'card', table: 'gridRows' }],
  Tabs: [{ page: 'tabs', table: 'apiRows' }],
  TabPane: [{ page: 'tabs', table: 'paneRows' }],
  Tag: [{ page: 'tag', table: 'apiRows' }],
  Divider: [{ page: 'divider', table: 'apiRows' }],
  ConfigProvider: [
    { page: 'config-provider', table: 'apiRows' },
    { page: 'config-provider', table: 'keyRows' }
  ],
  CheckableTag: [{ page: 'tag', table: 'checkableRows' }],
  CheckableTagGroup: [{ page: 'tag', table: 'groupRows' }],
  Icon: [{ page: 'icon', table: 'apiRows' }],
  Row: [{ page: 'grid', table: 'rowApiRows' }],
  Col: [{ page: 'grid', table: 'colApiRows' }],
  Form: [{ page: 'form', table: 'apiRows' }],
  FormItem: [{ page: 'form', table: 'itemApiRows' }],
  Menu: [{ page: 'menu', table: 'apiRows' }],
  MenuItem: [{ page: 'menu', table: 'itemTables', item: 'item' }],
  MenuSubMenu: [{ page: 'menu', table: 'itemTables', item: 'submenu' }],
  MenuItemGroup: [{ page: 'menu', table: 'itemTables', item: 'group' }],
  MenuDivider: [{ page: 'menu', table: 'itemTables', item: 'divider' }],
  Dropdown: [{ page: 'dropdown', table: 'apiRows' }],
  Pagination: [{ page: 'pagination', table: 'propRows' }],
  Input: [{ page: 'input', table: 'apiRows' }],
  InputOTP: [{ page: 'input', table: 'otpApiRows' }],
  InputPassword: [
    { page: 'input', table: 'passwordApiRows' },
    { page: 'input', table: 'apiRows' }
  ],
  InputSearch: [
    { page: 'input', table: 'searchApiRows' },
    { page: 'input', table: 'apiRows' }
  ],
  InputTextArea: [{ page: 'input', table: 'textAreaApiRows' }],
  Typography: [{ page: 'typography', table: 'apiRows' }],
  TypographyTitle: [{ page: 'typography', table: 'apiRows' }],
  TypographyParagraph: [{ page: 'typography', table: 'apiRows' }],
  TypographyText: [{ page: 'typography', table: 'apiRows' }],
  TypographyLink: [{ page: 'typography', table: 'apiRows' }],
  MessageHost: [{ page: 'message', table: 'settingRows' }],
  NotificationHost: [{ page: 'notification', table: 'settingRows' }],
  // Described in prose on its page, without a table of properties.
  ModalHost: [{ page: 'modal', table: '' }],
  DatePicker: [{ page: 'date-picker', table: 'apiRows' }],
  DateRangePicker: [
    { page: 'date-picker', table: 'rangeRows' },
    { page: 'date-picker', table: 'apiRows' }
  ],
  TimePicker: [{ page: 'time-picker', table: 'apiRows' }],
  TimeRangePicker: [
    { page: 'time-picker', table: 'rangeRows' },
    { page: 'time-picker', table: 'apiRows' }
  ],
  Space: [{ page: 'space', table: 'apiRows' }],
  SpaceItem: [{ page: 'space', table: 'itemRows' }],
  SpaceCompact: [{ page: 'space', table: 'compactRows' }],
  SpaceAddon: [{ page: 'space', table: 'addonRows' }],
  Table: [{ page: 'table', table: 'apiRows' }],
  TableColumn: [{ page: 'table', table: 'columnRows' }],
  TableColumnGroup: [{ page: 'table', table: 'columnRows' }],
  TableSummary: [{ page: 'table', table: '' }],
  TableSummaryRow: [{ page: 'table', table: '' }],
  TableSummaryCell: [{ page: 'table', table: '' }]
};

/** An icon component (`SearchOutlined`): it takes the properties of Icon. */
const ICON = /^[A-Z]\w*(Outlined|Filled|TwoTone)$/;

export interface Prop {
  name: string;
  /** Trusted HTML of the description, in the language of the page. */
  description: string;
  type: string;
  default?: string;
}

export interface ComponentApi {
  /** The name to show: the component, or `Icon` for an icon component. */
  name: string;
  /** The component page, e.g. `select`. */
  page: string;
  props: Prop[];
}

type Row = { name: string; description: Record<Lang, string>; type?: string; default?: string };
type DataModule = Record<string, unknown>;

const modules = import.meta.glob<DataModule>('../data/*.ts');

/** The component a tag stands for, if it is one of the library. */
export function componentOf(tag: string): string | null {
  if (tag in COMPONENT_API) return tag;
  if (ICON.test(tag)) return 'Icon';
  return null;
}

/** The properties a row describes: `target / rel / download` is three; a method or a group of native attributes is none. */
export function namesOf(row: string): string[] {
  return row
    .split(/\s*[/,]\s*/)
    .map((name) => name.trim())
    .filter((name) => /^[A-Za-z][\w:-]*$/.test(name));
}

/** `a / b / c` as three values when a row has three names; otherwise the same whole value for each. */
function split(value: string, count: number): string[] {
  const parts = value.split(' / ').map((part) => part.trim());
  return parts.length === count ? parts : Array.from({ length: count }, () => value);
}

const cache = new Map<string, Promise<ComponentApi | null>>();
/** The APIs already loaded, for an answer without waiting. */
const loaded = new Map<string, ComponentApi | null>();

/** The API of a tag if it has been loaded; undefined while it is not. */
export function loadedApiOf(tag: string, lang: Lang): ComponentApi | null | undefined {
  const component = componentOf(tag);
  if (!component) return null;
  return loaded.get(`${component}:${lang}`);
}

/** The API of the component a tag stands for, in a language; null for a tag that is not a component of the library. */
export function apiOf(tag: string, lang: Lang): Promise<ComponentApi | null> {
  const component = componentOf(tag);
  if (!component) return Promise.resolve(null);
  const key = `${component}:${lang}`;
  let found = cache.get(key);
  if (!found) {
    found = load(component, lang).then((api) => {
      loaded.set(key, api);
      return api;
    });
    cache.set(key, found);
  }
  return found;
}

async function load(component: string, lang: Lang): Promise<ComponentApi | null> {
  const sources = COMPONENT_API[component];
  const props: Prop[] = [];
  const seen = new Set<string>();
  for (const source of sources) {
    if (!source.table) continue;
    const module = await modules[`../data/${source.page}.ts`]?.();
    let rows = module?.[source.table] as Row[] | { id: string; rows: Row[] }[] | undefined;
    if (source.item) rows = (rows as { id: string; rows: Row[] }[] | undefined)?.find((table) => table.id === source.item)?.rows;
    for (const row of (rows as Row[] | undefined) ?? []) {
      const names = namesOf(row.name);
      // A row of several names (`target / rel / download`) may give a type and a default per name in the same way.
      const types = split(row.type ?? '', names.length);
      const defaults = split(row.default ?? '', names.length);
      names.forEach((name, i) => {
        if (seen.has(name)) return;
        seen.add(name);
        props.push({ name, description: row.description[lang], type: types[i], default: defaults[i] });
      });
    }
  }
  return { name: component, page: sources[0].page, props };
}

/** A value a property can take, as the editor offers it: a string literal (`'large'`) or a boolean. */
export type ValueChoice = { kind: 'string'; value: string } | { kind: 'boolean'; value: 'true' | 'false' };

/**
 * The values of a type that can be offered one by one: its string literals, and `true` and `false` for `boolean`. A type
 * with nothing to choose from (`string`, `number`, a function, an object) gives none. `|` inside `<>`, `()`, `[]`, `{}` or a
 * string does not split.
 */
export function valuesOf(type: string): ValueChoice[] {
  const parts: string[] = [];
  let depth = 0;
  let quote = '';
  let start = 0;
  for (let i = 0; i < type.length; i++) {
    const ch = type[i];
    if (quote) {
      if (ch === quote) quote = '';
      continue;
    }
    if (ch === "'" || ch === '"') quote = ch;
    else if ('<([{'.includes(ch)) depth++;
    else if ('>)]}'.includes(ch) && type[i - 1] !== '=') depth--;
    else if (ch === '|' && depth === 0) {
      parts.push(type.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(type.slice(start).trim());
  const choices: ValueChoice[] = [];
  const add = (choice: ValueChoice) => {
    if (!choices.some((item) => item.kind === choice.kind && item.value === choice.value)) choices.push(choice);
  };
  for (const part of parts) {
    const literal = /^'([^']*)'$/.exec(part) ?? /^"([^"]*)"$/.exec(part);
    if (literal) add({ kind: 'string', value: literal[1] });
    else if (part === 'boolean') {
      add({ kind: 'boolean', value: 'true' });
      add({ kind: 'boolean', value: 'false' });
    } else if (part === 'true' || part === 'false') add({ kind: 'boolean', value: part });
  }
  return choices;
}
