<script lang="ts">
  import { flushSync, hydrate, onMount, unmount } from 'svelte';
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

  // Keep one request per article. Before it resolves we use the latest language, and after hydration
  // Svelte updates the live examples in place. Only the static interval needs another render.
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
      const started = performance.now();
      const { render, complete } = await loadArticle(url, slug, target, signal);
      if (signal.aborted) return;
      let shown: Lang | undefined;
      translateStatic = lang => {
        if (lang !== shown) {
          const css = render(lang);
          if (css !== null) {
            styles = css;
            shown = lang;
          }
        }
        ready = lang === shown;
      };
      translateStatic(page.data.lang);
      // If the reader switched during the request, never paint the old language.
      const translated = complete.then(() => {
        if (!signal.aborted) translateStatic?.(page.data.lang);
      });
      if (!ready) await translated;
      if (signal.aborted) return;
      loading.article(null);
      const position = places.take(controller);
      const { hash } = location;
      // Where the reader wants to be: the place they left, or the heading of the address.
      const arrive = () => {
        if (position !== null) window.scrollTo({ top: position, behavior: 'instant' });
        else if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
      };
      // The contents and the pager come back first: they are a part of the height.
      flushSync();
      arrive();
      const arrived = window.scrollY;

      const [module] = await Promise.all([loadModule(started, hash), translated]);
      if (!module || signal.aborted) return;
      translateStatic = undefined;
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

    async function loadModule(started: number, hash: string) {
      // A dynamic import cannot be aborted. On slow connections let a reader who is
      // skimming leave before its requests compete with the next article.
      const heavy = heavyArticles.includes(slug);
      if (heavy && performance.now() - started > 400 && !hash) {
        await new Promise<void>(resolve => {
          const finish = () => {
            clearTimeout(timer);
            signal.removeEventListener('abort', finish);
            target.removeEventListener('pointerdown', finish);
            target.removeEventListener('focusin', finish);
            resolve();
          };
          const timer = setTimeout(finish, 300);
          signal.addEventListener('abort', finish);
          target.addEventListener('pointerdown', finish);
          target.addEventListener('focusin', finish);
        });
        if (signal.aborted) return;
      }
      return articleModule(slug);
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
