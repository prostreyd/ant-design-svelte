<script lang="ts">
  import { tick } from 'svelte';
  import { on } from 'svelte/events';
  import { beforeNavigate, goto, invalidate, snapshot } from '$app/navigation';
  import { page } from '$app/state';
  import DocShell from '#docs/components/DocShell.svelte';
  import HtmlLang from '#docs/components/HtmlLang.svelte';
  import SiteFooter from '#docs/components/SiteFooter.svelte';
  import SiteHeader from '#docs/components/SiteHeader.svelte';
  import { hybridArticle, packedArticles } from '#docs/hybrid';
  import { currentUrl, setArticlePosition } from '#docs/navigation';
  import { useT } from '#docs/i18n/use-t';
  import { logicalPath, sectionOf } from '#docs/pages';

  let { children } = $props();
  const t = useT();
  const inComponents = $derived(sectionOf(logicalPath(page.route.id)) === 'components');
  // An article opened from another section stands over its page, in the shell of the components.
  const over = $derived(!inComponents && !!page.shallow && !!hybridArticle(logicalPath(page.shallow.route?.id ?? null)));

  // Update the shared translation data without loading the route module and all its examples.
  // This also follows Back and Forward, including the return to the original page.
  $effect(() => {
    const lang = (page.shallow ? page.shallow.params?.lang : page.params.lang) ?? 'en';
    if (lang !== page.data.lang) void invalidate('docs:language', true);
  });

  // Every link of the site to a component, wherever it is, opens the article over the current page: the address and the
  // heading change at once. The router alone would first wait for the code of the page and all its examples.
  beforeNavigate((navigation) => {
    const { type, to, shallow, cancel } = navigation;
    if (shallow || (type !== 'link' && type !== 'goto') || !to?.route.id) return;
    if (!hybridArticle(logicalPath(to.route.id))) return;
    const visible = page.shallow ?? page;
    const sameArticle = packedArticles && page.shallow && to.route.id === page.shallow.route?.id;
    if (!sameArticle && to.params?.lang !== visible.params?.lang) return;
    // The page itself, not covered by an article: the router has nothing to load.
    if (!page.shallow && to.url.pathname === page.url.pathname) return;
    cancel();
    const link = type === 'link' && navigation.event.target instanceof Element ? navigation.event.target.closest('a') : null;
    void goto(to.url, {
      shallow: true,
      reset: link?.dataset.sveltekitReset !== 'false',
      replace: to.url.href === currentUrl().href
    });
  });

  // An article comes as one small file on a click: the code of its page is not fetched under a passing pointer.
  // In the capture phase: before the router looks at the link.
  $effect(() => {
    const quiet = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link || link.origin !== location.origin || !/\/(?:components\/[a-z0-9-]+|playground)\/$/.test(link.pathname)) return;
      link.dataset.sveltekitPreloadData = 'off';
      link.dataset.sveltekitPreloadCode = 'off';
    };
    const stops = (['mouseover', 'mousedown', 'touchstart'] as const).map((name) => on(document, name, quiet, { capture: true, passive: true }));
    return () => stops.forEach((stop) => stop());
  });

  // Back and Forward scroll before an article has arrived, or before the page under an article is drawn again. The position
  // waits here: an article takes it when it is there.
  let position: number | null = null;
  let waiting: object | null = null;
  setArticlePosition({
    wait(article) {
      waiting = article;
    },
    take(article) {
      if (waiting !== article) return null;
      waiting = null;
      const value = position;
      position = null;
      return value;
    },
    leave(article) {
      if (waiting === article) waiting = null;
    }
  });
  let wasOver = false;
  $effect(() => { wasOver = over; });
  snapshot<number>({
    id: 'article-position',
    capture: () => position ?? Math.round(window.scrollY),
    async restore(value) {
      const uncovered = wasOver;
      position = value;
      await tick();
      if (waiting || position !== value) return;
      position = null;
      if (uncovered && !over) window.scrollTo({ top: value, behavior: 'instant' });
    },
    reset: () => { position = null; }
  });
</script>

<HtmlLang />
<a class="skip" href="#main">{t('skip')}</a>
<SiteHeader />
{#if over}
  <DocShell section="components" />
{:else}
  {@render children()}
{/if}
<SiteFooter />
