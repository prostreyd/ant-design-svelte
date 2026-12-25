<script lang="ts">
  import 'svelte-ant-design/tokens.css';
  import '#docs/styles/site.css';

  import { on } from 'svelte/events';
  import { onNavigate } from '$app/navigation';
  import { navigating, page } from '$app/state';
  import { setLoadingPath } from '#docs/navigation';
  import { logicalPath, type SitePath } from '#docs/pages';
  import { useT } from '#docs/i18n/use-t';

  const t = useT();
  let loading = $state<SitePath | null>(null);
  let articlePath = $state<SitePath | null>(null);
  setLoadingPath({ current: () => loading, article: (path) => { articlePath = path; } });

  // Smooth scrolling is for links within a page. Changing pages should start at the
  // destination immediately, even from a card several screens down the catalogue.
  onNavigate(({ from, to }) => {
    if (!from || !to || from.url.pathname === to.url.pathname) return;
    const style = document.documentElement.style;
    const previous = style.scrollBehavior;
    style.scrollBehavior = 'auto';
    return () => { style.scrollBehavior = previous; };
  });

  // Back and Forward between the catalogue and an article opened over it do not call `onNavigate`:
  // without this the cards slide to their old place, and a click on a moving card is lost.
  let jumping = false;
  // In the capture phase: the router may scroll in its own listener right away.
  $effect(() => on(window, 'popstate', () => {
    if (location.pathname === (page.shallow?.url ?? page.url).pathname) return;
    document.documentElement.style.scrollBehavior = 'auto';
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
    const path = to?.route.id && to.url.pathname !== navigating.from?.url.pathname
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
