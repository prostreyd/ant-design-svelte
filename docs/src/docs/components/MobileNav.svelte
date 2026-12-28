<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { Menu } from 'svelte-ant-design';
  import { currentPath } from '#docs/navigation';
  import { useT } from '#docs/i18n/use-t';
  import { componentItems, docsItems, sectionItems } from '#docs/nav-menu';
  import { sectionOf } from '#docs/pages';
  import Icon from './Icon.svelte';

  const t = useT();
  let open = $state(false);
  const current = $derived(currentPath());
  const section = $derived(current === '/playground/' ? 'playground' : sectionOf(current));

  afterNavigate(() => (open = false));
</script>

<svelte:window onkeydown={(event) => event.key === 'Escape' && (open = false)} />

<button
  class="icon-btn menu-btn"
  type="button"
  aria-expanded={open}
  aria-controls="mobile-nav"
  aria-label={t('hdr.menu')}
  onclick={() => (open = !open)}
>
  <Icon name={open ? 'close' : 'menu'} />
</button>

<nav class="mnav" id="mobile-nav" aria-label={t('hdr.nav')} hidden={!open}>
  <!-- The header shows no logo while this menu is there, so home is the first item. -->
  <Menu mode="inline" class="site-menu primary-links" items={sectionItems(t)} selectedKeys={[section]} />
  {#if section === 'docs' || section === 'components'}
    {@const title = t(section === 'docs' ? 'nav.docs' : 'nav.components')}
    <div class="side-title">{title}</div>
    <Menu
      mode="inline"
      class="site-menu"
      items={section === 'docs' ? docsItems(t) : componentItems(t, false)}
      selectedKeys={[current]}
      aria-label={title}
    />
  {/if}
</nav>
