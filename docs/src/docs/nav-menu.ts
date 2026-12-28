import { VERSION, type MenuItems, type MenuItemType } from 'svelte-ant-design';
import { localHref } from './href';
import type { Key } from './i18n';
import { componentGroups, componentPages, docsPages, type SitePath } from './pages';
import { CHANGELOG } from './site';

/**
 * The items of the menus of the site (the sidebar and the phone menu), drawn by the library `Menu`. The key of a page
 * is its path, so the current page is selected by its path.
 */
type Translate = (key: Key) => string;

const page = (path: SitePath, label: string): MenuItemType => ({ key: path, label, href: localHref(path) });

/** The changelog, with the version beside it. */
const changelog = (t: Translate): MenuItemType => ({
  key: 'changelog',
  label: t('d.changelog'),
  extra: VERSION,
  href: CHANGELOG,
  class: 'nav-ver'
});

/** The phone menu: the header shows no logo there, so home comes first. */
export function sectionItems(t: Translate): MenuItems {
  return [
    { key: 'home', label: t('nav.home'), href: localHref('/') },
    { key: 'docs', label: t('nav.docs'), href: localHref('/docs/') },
    { key: 'components', label: t('nav.components'), href: localHref('/components/') },
    { key: 'playground', label: t('pl.title'), href: localHref('/playground/') },
    { ...changelog(t), label: t('nav.changelog') }
  ];
}

/** The pages of the documentation. */
export function docsItems(t: Translate): MenuItems {
  return [...docsPages.map((p) => page(p.path, t(p.title))), changelog(t)];
}

/**
 * The components, in their groups. A component that is not ready is listed, disabled and marked "soon". The names of
 * the components are not translated.
 */
export function componentItems(t: Translate, withChangelog: boolean): MenuItems {
  return [
    page(componentPages[0].path, t('c.overview')),
    ...(withChangelog ? [changelog(t)] : []),
    ...componentGroups.map((group) => ({
      type: 'group' as const,
      key: group.title,
      label: t(group.title),
      children: group.items.map((item): MenuItemType =>
        item.path
          ? page(item.path, item.name)
          : { key: item.name, label: item.name, extra: t('soon'), disabled: true, class: 'nav-soon' }
      )
    }))
  ];
}
