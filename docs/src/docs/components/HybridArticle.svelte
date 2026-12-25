<script lang="ts">
  import { flushSync, hydrate, onMount, unmount } from 'svelte';
  import { Spin } from 'svelte-ant-design';
  import { createArticleContext, getArticlePosition, getLoadingPath } from '#docs/navigation';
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

  onMount(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let instance: object | undefined;
    ready = false;
    places.wait(controller);
    loading.article(path);

    async function show() {
      const styles = await loadArticle(url, slug, target, signal);
      if (signal.aborted) return;
      ready = true;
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

      // Give the HTML priority over the larger interactive modules on a slow connection.
      const module = await articleModule(slug);
      if (signal.aborted) return;
      styles?.remove();
      instance = hydrate(module.default, { target, context, recover: false });
      // The examples take their columns now, which moves them. A reader who has scrolled meanwhile stays where they are.
      if (window.scrollY === arrived && location.hash === hash) {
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

{#if !ready}
  <ArticleIntro {path} />
  {#if loading.current() === path}
    <div class="article-loading" aria-hidden="true"><Spin /></div>
  {/if}
{/if}
<div class="component-article" aria-busy={!ready} bind:this={target}></div>

<style>
  .article-loading { display: grid; place-items: center; padding: 48px 0; }
</style>
