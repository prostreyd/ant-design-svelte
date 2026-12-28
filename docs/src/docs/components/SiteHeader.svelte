<script lang="ts">
  import { VERSION } from 'svelte-ant-design';
  import { localHref } from '#docs/href';
  import { currentPath } from '#docs/navigation';
  import { useT } from '#docs/i18n/use-t';
  import { sectionOf } from '#docs/pages';
  import { CHANGELOG, REPO } from '#docs/site';
  import Icon from './Icon.svelte';
  import LangMenu from './LangMenu.svelte';
  import Logo from './Logo.svelte';
  import MobileNav from './MobileNav.svelte';
  import Search from './Search.svelte';
  import ThemeToggle from './ThemeToggle.svelte';

  const t = useT();
  const path = $derived(currentPath());
  const section = $derived(sectionOf(path));
  const inPlayground = $derived(path === '/playground/');
</script>

<header class="hdr">
  <div class="hdr-in">
    <MobileNav />
    <div class="brand">
      <a class="logo" aria-label="svelte-ant-design" href={localHref('/')}>
        <Logo /><span>svelte-ant-design</span>
      </a>
      <span class="version" title={t('hdr.version')}>v{VERSION}</span>
    </div>
    <Search />
    <nav class="nav" aria-label={t('hdr.nav')}>
      <a href={localHref('/docs/')} aria-current={section === 'docs' ? 'true' : undefined} class:active={section === 'docs'}>{t('nav.docs')}</a>
      <a href={localHref('/components/')} aria-current={section === 'components' ? 'true' : undefined} class:active={section === 'components'}>{t('nav.components')}</a>
      <a href={localHref('/playground/')} aria-current={inPlayground ? 'page' : undefined} class:active={inPlayground}>{t('pl.title')}</a>
      <a href={CHANGELOG}>{t('nav.changelog')}</a>
    </nav>
    <div class="hdr-act">
      <LangMenu />
      <ThemeToggle />
      <a class="star" href={REPO} aria-label="GitHub"><Icon name="github" /></a>
    </div>
  </div>
</header>
