<script lang="ts">
  import { hydrate, onMount, unmount } from 'svelte';
  import { Spin } from 'svelte-ant-design';
  import { createArticleContext, getLoadingPath } from '#docs/navigation';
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
  let target: HTMLDivElement;

  onMount(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let instance: object | undefined;
    ready = false;
    loading.article(path);

    async function show() {
      const styles = await loadArticle(url, slug, target, signal);
      if (signal.aborted) return;
      ready = true;
      loading.article(null);
      if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });

      // Give the HTML priority over the larger interactive modules on a slow connection.
      const module = await articleModule(slug);
      if (signal.aborted) return;
      styles?.remove();
      instance = hydrate(module.default, { target, context, recover: false });
    }

    show().catch((error) => {
      if (!signal.aborted) {
        console.error(error);
        location.replace(url);
      }
    });

    return () => {
      controller.abort();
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
