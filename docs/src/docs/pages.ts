// The page registry. Menus, search, previous/next links, the sitemap and the prerender entry list are all
// built from it. Plain TypeScript with no SvelteKit imports, so the build config and the tests can use it.
import type { Key, Lang } from './i18n/index.ts';

export type Section = 'home' | 'docs' | 'components';

/** An absolute path of the site, e.g. '/docs/faq/'. */
export type SitePath = `/${string}`;

export interface PageDef {
  /** Path without the language prefix, with a trailing slash. */
  path: SitePath;
  section: Section;
  /** Name of the page in menus and search, and the start of its <title>. */
  title: Key;
  /** Text for search results and link previews (the page shows its own, longer lead). */
  description: Key;
}

export const homePage: PageDef = { path: '/', section: 'home', title: 'home.title', description: 'seo.home' };

export const docsPages: PageDef[] = [
  { path: '/docs/', section: 'docs', title: 'd.intro', description: 'seo.docs' },
  { path: '/docs/getting-started/', section: 'docs', title: 'd.start', description: 'seo.start' },
  { path: '/docs/theme/', section: 'docs', title: 'd.theme', description: 'seo.theme' },
  { path: '/docs/dark-mode/', section: 'docs', title: 'd.dark', description: 'seo.dark' },
  { path: '/docs/accessibility/', section: 'docs', title: 'd.a11y', description: 'seo.a11y' },
  { path: '/docs/faq/', section: 'docs', title: 'd.faq', description: 'seo.faq' },
  { path: '/docs/contributing/', section: 'docs', title: 'd.contrib', description: 'seo.contrib' }
];

export const componentPages: PageDef[] = [
  { path: '/components/', section: 'components', title: 'c.overview', description: 'seo.components' },
  { path: '/components/alert/', section: 'components', title: 'al.title', description: 'seo.alert' },
  { path: '/components/button/', section: 'components', title: 'b.title', description: 'seo.button' },
  { path: '/components/checkbox/', section: 'components', title: 'cb.title', description: 'seo.checkbox' },
  { path: '/components/config-provider/', section: 'components', title: 'cp.title', description: 'seo.configprovider' },
  { path: '/components/date-picker/', section: 'components', title: 'dp.title', description: 'seo.datepicker' },
  { path: '/components/divider/', section: 'components', title: 'dv.title', description: 'seo.divider' },
  { path: '/components/dropdown/', section: 'components', title: 'dd.title', description: 'seo.dropdown' },
  { path: '/components/drawer/', section: 'components', title: 'dr.title', description: 'seo.drawer' },
  { path: '/components/empty/', section: 'components', title: 'emp.title', description: 'seo.empty' },
  { path: '/components/form/', section: 'components', title: 'fm.title', description: 'seo.form' },
  { path: '/components/grid/', section: 'components', title: 'gr.title', description: 'seo.grid' },
  { path: '/components/icon/', section: 'components', title: 'icn.title', description: 'seo.icon' },
  { path: '/components/input/', section: 'components', title: 'in.title', description: 'seo.input' },
  { path: '/components/menu/', section: 'components', title: 'mn.title', description: 'seo.menu' },
  { path: '/components/message/', section: 'components', title: 'msg.title', description: 'seo.message' },
  { path: '/components/modal/', section: 'components', title: 'mod.title', description: 'seo.modal' },
  { path: '/components/notification/', section: 'components', title: 'nt.title', description: 'seo.notification' },
  { path: '/components/pagination/', section: 'components', title: 'pg.title', description: 'seo.pagination' },
  { path: '/components/radio/', section: 'components', title: 'rd.title', description: 'seo.radio' },
  { path: '/components/select/', section: 'components', title: 'sel.title', description: 'seo.select' },
  { path: '/components/space/', section: 'components', title: 'spc.title', description: 'seo.space' },
  { path: '/components/spin/', section: 'components', title: 'spn.title', description: 'seo.spin' },
  { path: '/components/switch/', section: 'components', title: 'sw.title', description: 'seo.switch' },
  { path: '/components/time-picker/', section: 'components', title: 'tp.title', description: 'seo.timepicker' },
  { path: '/components/popover/', section: 'components', title: 'po.title', description: 'seo.popover' },
  { path: '/components/popconfirm/', section: 'components', title: 'pc.title', description: 'seo.popconfirm' },
  { path: '/components/tooltip/', section: 'components', title: 'tt.title', description: 'seo.tooltip' },
  { path: '/components/tree/', section: 'components', title: 'tr.title', description: 'seo.tree' },
  { path: '/components/table/', section: 'components', title: 'tb.title', description: 'seo.table' },
  { path: '/components/badge/', section: 'components', title: 'bd.title', description: 'seo.badge' },
  { path: '/components/skeleton/', section: 'components', title: 'sk.title', description: 'seo.skeleton' },
  { path: '/components/card/', section: 'components', title: 'card.title', description: 'seo.card' },
  { path: '/components/tabs/', section: 'components', title: 'tabs.title', description: 'seo.tabs' },
  { path: '/components/tag/', section: 'components', title: 'tg.title', description: 'seo.tag' },
  { path: '/components/typography/', section: 'components', title: 'typ.title', description: 'seo.typography' }
];

/** The playground: the code of one example in an editor, run beside it. Not in the menus or the search: an example links to it. */
export const playgroundPage: PageDef = { path: '/playground/', section: 'home', title: 'pl.title', description: 'seo.playground' };

export const allPages: PageDef[] = [homePage, ...docsPages, ...componentPages, playgroundPage];

/** Where a component is on the roadmap: `now` has a page, `next` is the first batch, `later` follows. */
export type Phase = 'now' | 'next' | 'later';

export interface ComponentItem {
  name: string;
  /** Localized name shown next to the English one. */
  note: Key;
  phase: Phase;
  /** Present only when the component has a page (`phase: 'now'`). */
  path?: SitePath;
}

export interface ComponentGroup {
  title: Key;
  items: ComponentItem[];
}

/** The components of the library, grouped like the sidebar of the Components section. The roadmap is built from it. */
export const componentGroups: ComponentGroup[] = [
  {
    title: 'g.general',
    items: [
      { name: 'Button', note: 'n.button', phase: 'now', path: '/components/button/' },
      { name: 'Typography', note: 'n.typography', phase: 'now', path: '/components/typography/' },
      { name: 'Icon', note: 'n.icon', phase: 'now', path: '/components/icon/' }
    ]
  },
  {
    title: 'g.layout',
    items: [
      { name: 'Grid', note: 'n.grid', phase: 'now', path: '/components/grid/' },
      { name: 'Space', note: 'n.space', phase: 'now', path: '/components/space/' },
      { name: 'Divider', note: 'n.divider', phase: 'now', path: '/components/divider/' }
    ]
  },
  {
    title: 'g.nav',
    items: [
      { name: 'Menu', note: 'n.menu', phase: 'now', path: '/components/menu/' },
      { name: 'Dropdown', note: 'n.dropdown', phase: 'now', path: '/components/dropdown/' },
      { name: 'Pagination', note: 'n.pagination', phase: 'now', path: '/components/pagination/' },
      { name: 'Tabs', note: 'n.tabs', phase: 'now', path: '/components/tabs/' }
    ]
  },
  {
    title: 'g.entry',
    items: [
      { name: 'Input', note: 'n.input', phase: 'now', path: '/components/input/' },
      { name: 'Checkbox', note: 'n.checkbox', phase: 'now', path: '/components/checkbox/' },
      { name: 'Radio', note: 'n.radio', phase: 'now', path: '/components/radio/' },
      { name: 'Switch', note: 'n.switch', phase: 'now', path: '/components/switch/' },
      { name: 'Select', note: 'n.select', phase: 'now', path: '/components/select/' },
      { name: 'DatePicker', note: 'n.datepicker', phase: 'now', path: '/components/date-picker/' },
      { name: 'TimePicker', note: 'n.timepicker', phase: 'now', path: '/components/time-picker/' },
      { name: 'Form', note: 'n.form', phase: 'now', path: '/components/form/' }
    ]
  },
  {
    title: 'g.display',
    items: [
      { name: 'Table', note: 'n.table', phase: 'now', path: '/components/table/' },
      { name: 'Empty', note: 'n.empty', phase: 'now', path: '/components/empty/' },
      { name: 'Tooltip', note: 'n.tooltip', phase: 'now', path: '/components/tooltip/' },
      { name: 'Popover', note: 'n.popover', phase: 'now', path: '/components/popover/' },
      { name: 'Tree', note: 'n.tree', phase: 'now', path: '/components/tree/' },
      { name: 'Tag', note: 'n.tag', phase: 'now', path: '/components/tag/' },
      { name: 'Badge', note: 'n.badge', phase: 'now', path: '/components/badge/' },
      { name: 'Card', note: 'n.card', phase: 'now', path: '/components/card/' }
    ]
  },
  {
    title: 'g.feedback',
    items: [
      { name: 'Alert', note: 'n.alert', phase: 'now', path: '/components/alert/' },
      { name: 'Spin', note: 'n.spin', phase: 'now', path: '/components/spin/' },
      { name: 'Skeleton', note: 'n.skeleton', phase: 'now', path: '/components/skeleton/' },
      { name: 'Modal', note: 'n.modal', phase: 'now', path: '/components/modal/' },
      { name: 'Popconfirm', note: 'n.popconfirm', phase: 'now', path: '/components/popconfirm/' },
      { name: 'Drawer', note: 'n.drawer', phase: 'now', path: '/components/drawer/' },
      { name: 'Message', note: 'n.message', phase: 'now', path: '/components/message/' },
      { name: 'Notification', note: 'n.notification', phase: 'now', path: '/components/notification/' }
    ]
  },
  {
    title: 'g.other',
    items: [{ name: 'ConfigProvider', note: 'n.configprovider', phase: 'now', path: '/components/config-provider/' }]
  }
];

/** Names of the components in a phase of the roadmap, in the order of the sidebar. */
export function componentsIn(phase: Phase): string[] {
  return componentGroups.flatMap((group) => group.items).filter((item) => item.phase === phase).map((item) => item.name);
}

/** English is served from the root; Russian and Chinese live under /ru/ and /zh/. */
export function localize(path: SitePath, lang: Lang): SitePath {
  return lang === 'en' ? path : `/${lang}${path}`;
}

/** Every URL of the site (without the base path), for prerendering and the sitemap. */
export function allEntries(langs: readonly Lang[] = ['en', 'ru', 'zh']): SitePath[] {
  return allPages.flatMap((p) => langs.map((l) => localize(p.path, l)));
}

/** '/[[lang=lang]]/docs/faq' -> '/docs/faq/'. A missing route (error page) counts as the home page. */
export function logicalPath(routeId: string | null): SitePath {
  const path = (routeId ?? '').replace('/[[lang=lang]]', '') || '/';
  return (path.endsWith('/') ? path : `${path}/`) as SitePath;
}

export function sectionOf(path: string): Section {
  return path.startsWith('/docs/') ? 'docs' : path.startsWith('/components/') ? 'components' : 'home';
}
