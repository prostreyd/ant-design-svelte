<script lang="ts">
  import { flushSync } from 'svelte';
  import { page } from '$app/state';
  import { anticipateLanguageSwitch } from '#docs/hybrid';
  import { href } from '#docs/href';
  import { LANG_INFO, LANGS, type Lang } from '#docs/i18n';
  import { currentPath } from '#docs/navigation';
  import { useT } from '#docs/i18n/use-t';
  import { localize } from '#docs/pages';
  import Icon from './Icon.svelte';

  const t = useT();
  let open = $state(false);
  let suffix = $state('');
  let englishSuffix = $state('');
  const path = $derived(currentPath());

  function toggle() {
    open = !open;
    if (!open) return;
    suffix = location.search + location.hash;
    // A middle click or the browser's "Open in new tab" can follow the href
    // without running choose(). Make English explicit for that tab.
    englishSuffix = '?ads-lang=en' + (location.search ? '&' + location.search.slice(1) : '') + location.hash;
  }

  function choose(lang: Lang) {
    anticipateLanguageSwitch();
    // Restore the clean href before the router handles an ordinary click.
    flushSync(() => { open = false; });
    try {
      sessionStorage.removeItem('ads-docs-lang');
      localStorage.setItem('ads-docs-lang', lang);
    } catch {
      // The link still works when storage is blocked.
    }
  }

  function onWindowClick(event: MouseEvent) {
    if (!(event.target as Element).closest('.langwrap')) open = false;
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={(event) => event.key === 'Escape' && (open = false)} />

<div class="langwrap">
  <button
    class="chip"
    type="button"
    aria-expanded={open}
    aria-controls="lang-menu"
    aria-label="{t('hdr.lang')}: {LANG_INFO[page.data.lang].label}"
    onclick={toggle}
  >
    <Icon name="globe" /><span>{LANG_INFO[page.data.lang].label}</span>
  </button>
  <!-- The links stay in the document (hidden) so that every language version can be crawled. -->
  <ul class="menu" id="lang-menu" hidden={!open}>
    {#each LANGS as lang (lang)}
      <li>
        <a
          href={href(localize(path, lang)) + (open && lang === 'en' ? englishSuffix : suffix)}
          hreflang={LANG_INFO[lang].html}
          lang={LANG_INFO[lang].html}
          aria-current={lang === page.data.lang ? 'true' : undefined}
          onclick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) choose(lang);
          }}>{LANG_INFO[lang].name}</a
        >
      </li>
    {/each}
  </ul>
</div>
