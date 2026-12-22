<script lang="ts">
  import { Menu } from 'svelte-ant-design';
  import { currentPath } from '#docs/navigation';
  import { useT } from '#docs/i18n/use-t';
  import { componentItems, docsItems } from '#docs/nav-menu';

  /** The documentation and the component reference have separate menus, both drawn by the library `Menu`. */
  let { section }: { section: 'docs' | 'components' } = $props();
  const t = useT();
  const current = $derived(currentPath());
  const items = $derived(section === 'docs' ? docsItems(t) : componentItems(t, true));
  const label = $derived(t(section === 'docs' ? 'side.docs.aria' : 'side.comp.aria'));
</script>

<nav class="side" aria-label={label}>
  <div class="side-title">{t(section === 'docs' ? 'nav.docs' : 'nav.components')}</div>
  <Menu mode="inline" class="site-menu" {items} selectedKeys={[current]} aria-label={label} />
</nav>
