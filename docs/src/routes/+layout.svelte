<script lang="ts">
  import 'svelte-ant-design/tokens.css';
  import '#docs/styles/site.css';

  import { untrack } from 'svelte';
  import { on } from 'svelte/events';
  import { onNavigate } from '$app/navigation';
  import { navigating, page } from '$app/state';
  import { currentUrl, setLoadingPath } from '#docs/navigation';
  import { logicalPath, type SitePath } from '#docs/pages';
  import { useT } from '#docs/i18n/use-t';

  const t = useT();
  let loading = $state<SitePath | null>(null);
  let articlePath = $state<SitePath | null>(null);
  setLoadingPath({ current: () => loading, article: (path) => { articlePath = path; } });

  // The style is read back at once. `scrollTo(0, 0)` needs no layout, so Chromium and Firefox do not bring the styles up
  // to date for it: without the read the page still slides to the top, and Back in the middle of it lands a little off.
  function scrollAtOnce() {
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    void getComputedStyle(root).scrollBehavior;
  }

  // Smooth scrolling is for links within a page. Changing pages should start at the
  // destination immediately, even from a card several screens down the catalogue.
  onNavigate(({ to }) => {
    if (!to || currentUrl().pathname === to.url.pathname) return;
    const style = document.documentElement.style;
    const previous = style.scrollBehavior;
    scrollAtOnce();
    return () => { style.scrollBehavior = previous; };
  });

  // Back and Forward between the catalogue and an article opened over it do not call `onNavigate`:
  // without this the cards slide to their old place, and a click on a moving card is lost.
  let jumping = false;
  // In the capture phase: the router may scroll in its own listener right away.
  $effect(() => on(window, 'popstate', () => {
    if (location.pathname === currentUrl().pathname) return;
    scrollAtOnce();
    jumping = true;
  }, { capture: true }));
  $effect(() => {
    // The router has scrolled by the time the new page is here and nothing is under way.
    void [page.url, page.shallow];
    if (navigating.to || !jumping) return;
    document.documentElement.style.scrollBehavior = '';
    jumping = false;
  });

  // Delay the feedback, never the navigation. A replacement navigation cancels the old timer.
  $effect(() => {
    const to = navigating.to;
    loading = null;
    const path = to?.route.id && to.url.pathname !== untrack(currentUrl).pathname
      ? logicalPath(to.route.id) : articlePath;
    if (!path) return;
    const timer = setTimeout(() => { loading = path; }, 100);
    return () => clearTimeout(timer);
  });

  let { children } = $props();
</script>

<div class="sr-only" role="status">{loading ? t('nav.loading') : ''}</div>
{#if loading}
  <div class="nav-progress" aria-hidden="true"></div>
{/if}
{@render children()}

<style>
  .nav-progress {
    position: fixed;
    inset: 0 0 auto;
    height: 3px;
    z-index: 1100;
    pointer-events: none;
    background: var(--s-link);
    transform-origin: left;
    animation: advance 2s ease-out forwards;
  }
  @keyframes advance {
    from { transform: scaleX(.1); }
    35% { transform: scaleX(.65); }
    to { transform: scaleX(.94); }
  }
  @media (prefers-reduced-motion: reduce) {
    .nav-progress { animation: none; }
  }
</style>
