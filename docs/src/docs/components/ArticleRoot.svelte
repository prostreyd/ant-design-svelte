<script lang="ts">
  import { createRawSnippet, hydrate, mount, unmount, type Component } from 'svelte';
  import { createArticleContext } from '#docs/navigation';

  let { slug, article }: {
    slug: string;
    article: Component;
  } = $props();

  const context = createArticleContext();
  // A standalone server render gives the article its own Svelte hydration boundary.
  // Both a direct visit and the catalogue can attach to exactly the same HTML.
  const body = createRawSnippet(() => ({
    render() {
      const html = server?.render(article, { context }).body ?? '';
      return `<div class="component-article" data-article="${slug}">${html}<!--end-article--></div>`;
    },
    setup(target) {
      let instance: object | undefined;
      queueMicrotask(() => {
        if (!target.isConnected) return;
        const attach = target.hasChildNodes() ? hydrate : mount;
        instance = attach(article, { target, context });
      });
      return () => { if (instance) void unmount(instance); };
    }
  }));
</script>

<script module lang="ts">
  const server = import.meta.env.SSR ? await import('svelte/server') : undefined;
</script>

<!-- The article reads the language reactively. Keep its live examples across translations. -->
{#key slug}{@render body()}{/key}
