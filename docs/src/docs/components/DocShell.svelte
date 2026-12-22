<script lang="ts">
  import type { Snippet } from 'svelte';
  import { page } from '$app/state';
  import { hybridArticle } from '#docs/hybrid';
  import { currentPath } from '#docs/navigation';
  import ArticleRoot from './ArticleRoot.svelte';
  import Seo from './Seo.svelte';
  import HybridArticle from './HybridArticle.svelte';
  import Pager from './Pager.svelte';
  import Sidebar from './Sidebar.svelte';
  import Toc from './Toc.svelte';

  /** The frame of every documentation and component page: its own menu, the article, the table of contents. */
  let { section, children }: { section: 'docs' | 'components'; children: Snippet } = $props();
  const direct = $derived(page.data.article);
  const path = $derived(currentPath());
  const hybrid = $derived(page.shallow && hybridArticle(path));
  let ready = $state(false);
</script>

<div class="shell" class:comp={section === 'components'}>
  <Sidebar {section} />
  <main id="main" class="doc-view">
    <article class="art">
      {#if hybrid || direct}<Seo {path} />{/if}
      {#if hybrid && page.shallow}
        {#key path}
          <HybridArticle {path} slug={hybrid} url={page.shallow.url.href} bind:ready />
        {/key}
      {:else if direct}
        <ArticleRoot slug={direct.slug} article={direct.component} />
      {:else}
        {@render children()}
      {/if}
      {#if !hybrid || ready}<Pager {section} />{/if}
    </article>
    {#if !hybrid || ready}
      {#key hybrid}<Toc />{/key}
    {/if}
  </main>
</div>
