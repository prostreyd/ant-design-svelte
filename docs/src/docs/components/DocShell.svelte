<script lang="ts">
  import type { Snippet } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { hybridArticle } from '#docs/hybrid';
  import { currentPath, currentUrl } from '#docs/navigation';
  import ArticleRoot from './ArticleRoot.svelte';
  import Seo from './Seo.svelte';
  import HybridArticle from './HybridArticle.svelte';
  import Pager from './Pager.svelte';
  import Sidebar from './Sidebar.svelte';
  import Toc from './Toc.svelte';

  /** The frame of every documentation and component page: its own menu, the article, the table of contents. */
  let { section, children }: { section: 'docs' | 'components'; children?: Snippet } = $props();
  const direct = $derived(page.data.article);
  const path = $derived(currentPath());
  // The page the reader came in by. Once another article has covered it, Back opens it like any other article:
  // drawing it anew with all its examples would hold the browser up.
  let covered = $state<string | null>(null);
  const hybrid = $derived(page.shallow || covered === page.url.pathname ? hybridArticle(path) : null);
  let ready = $state(false);

  // Not earlier: the router first notes the position on the page that is left.
  afterNavigate(() => { if (page.shallow) covered = page.url.pathname; });
</script>

<div class="shell" class:comp={section === 'components'}>
  <Sidebar {section} />
  <main id="main" class="doc-view">
    <article class="art">
      {#if hybrid || direct}<Seo {path} />{/if}
      {#if hybrid}
        {#key path}
          <HybridArticle {path} slug={hybrid} url={currentUrl().href} bind:ready />
        {/key}
      {:else if direct}
        <ArticleRoot slug={direct.slug} article={direct.component} />
      {:else}
        {@render children?.()}
      {/if}
      {#if !hybrid || ready}<Pager {section} />{/if}
    </article>
    {#if !hybrid || ready}
      {#key hybrid && page.data.lang + path}<Toc />{/key}
    {/if}
  </main>
</div>
