<script lang="ts">
  import { flushSync, hydrate, mount, onMount, unmount } from 'svelte';
  import { page } from '$app/state';
  import type { Lang } from '#docs/i18n';
  import { Spin } from 'svelte-ant-design';
  import { createArticleContext, getArticlePosition, getLoadingPath } from '#docs/navigation';
  import { heavyArticles } from '#docs/article-loading';
  import { articleModule, loadArticle } from '#docs/hybrid';
  import ArticleIntro from './ArticleIntro.svelte';
  import type { SitePath } from '#docs/pages';

  let { path, slug, url, ready = $bindable(false) }: {
    path: SitePath;
    slug: string;
    url: string;
    ready: boolean;
  } = $props();

  const context = createArticleContext();
  const loading = getLoadingPath();
  // Where the reader left this article, when Back or Forward brings it again.
  const places = getArticlePosition();
  let target: HTMLDivElement;
  // The preview styles must outlive hydration while distant examples are static.
  let styles = $state('');

  // Only the static interval needs another render. Live examples update in place.
  let translateStatic: ((lang: Lang) => void) | undefined;
  $effect.pre(() => {
    const lang = page.data.lang;
    translateStatic?.(lang);
  });

  onMount(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let instance: object | undefined;
    ready = false;
    places.wait(controller);
    loading.article(path);

    async function show() {
      const { render, complete } = await loadArticle(url, slug, target, signal);
      if (signal.aborted) return;
      let shown: Lang | undefined;
      const position = places.take(controller);
      const { hash } = location;
      // Where the reader wants to be: the place they left, or the heading of the address.
      const arrive = () => {
        if (position !== null) window.scrollTo({ top: position, behavior: 'instant' });
        else if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
      };
      let arrived: number | undefined;
      const firstPaint = () => {
        if (arrived !== undefined) return;
        loading.article(null);
        flushSync();
        arrive();
        arrived = window.scrollY;
      };
      translateStatic = lang => {
        if (lang !== shown) {
          const css = render(lang);
          shown = css === null ? undefined : lang;
          if (css !== null) styles = css;
        }
        ready = lang === shown;
      };
      translateStatic(page.data.lang);
      if (ready) firstPaint();
      // A change while the HTML is in flight can finish via either the background file or the live page.
      void complete.then(() => {
        if (signal.aborted || !translateStatic) return;
        translateStatic(page.data.lang);
        if (ready) firstPaint();
      });

      // The router handles link clicks after paint. Wait for it only if the reader
      // actually followed another link, since a dynamic import cannot be cancelled.
      if (heavyArticles.includes(slug) && !hash && ready) {
        let followingLink = false;
        const clicked = (event: MouseEvent) => {
          if (event.target instanceof Element && event.target.closest('a[href]')) followingLink = true;
        };
        document.addEventListener('click', clicked, true);
        await new Promise(resolve => setTimeout(resolve, 0));
        document.removeEventListener('click', clicked, true);
        if (followingLink && !signal.aborted) {
          // A cancelled navigation must still let this article become interactive.
          await new Promise(resolve => setTimeout(resolve, 200));
        }
        if (signal.aborted) return;
      }
      const module = await articleModule(slug);
      if (signal.aborted) return;
      translateStatic = undefined;
      if (!ready) {
        instance = mount(module.default, { target, context });
        ready = true;
        firstPaint();
        return;
      }
      // Scroll anchoring can change scrollY while keeping the heading at its scroll margin.
      const heading = hash && position === null ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      const aligned = heading && Math.abs(heading.getBoundingClientRect().top - parseFloat(getComputedStyle(heading).scrollMarginTop)) < 2;
      const stay = location.hash === hash && (window.scrollY === arrived || aligned);
      instance = hydrate(module.default, { target, context, recover: false });
      // The examples take their columns now, which moves them. A reader who has scrolled meanwhile stays where they are.
      if (stay) {
        flushSync();
        arrive();
      }
    }

    show().catch((error) => {
      if (!signal.aborted) {
        console.error(error);
        location.replace(url);
      }
    });

    return () => {
      controller.abort();
      places.leave(controller);
      loading.article(null);
      if (instance) void unmount(instance);
    };
  });
</script>

<svelte:head>
  {#if styles}
    <svelte:element this={'style'} data-article-styles>{styles}</svelte:element>
  {/if}
</svelte:head>

{#if !ready}
  <ArticleIntro {path} />
  {#if loading.current() === path}
    <div class="article-loading" aria-hidden="true"><Spin /></div>
  {/if}
{/if}
<div class="component-article" hidden={!ready} aria-busy={!ready} bind:this={target}></div>

<style>
  .article-loading { display: grid; place-items: center; padding: 48px 0; }
</style>
