<script module lang="ts">
  import { createRawSnippet, getAllContexts, hydrate, mount, unmount } from 'svelte';

  // The initial drawings are in the prerendered article. Let the examples above
  // the gallery become interactive before downloading the complete icon set.
  const server = import.meta.env.SSR ? await import('svelte/server') : undefined;
  const Grid = import.meta.env.SSR ? (await import('./IconGrid.svelte')).default : undefined;
</script>

<script lang="ts">
  import { useT } from '#docs/i18n/use-t';

  const t = useT();
  let status = $state<'loading' | 'ready' | 'failed'>('loading');
  const context = getAllContexts();
  const gallery = createRawSnippet(() => ({
    render() {
      return `<div>${server && Grid ? server.render(Grid, { context }).body : ''}</div>`;
    },
    setup(target) {
      let instance: object | undefined;
      let stopped = false;
      const timeout = setTimeout(() => { status = 'failed'; }, 30000);
      void import('./IconGrid.svelte').then(({ default: grid }) => {
        if (stopped) return;
        const attach = target.hasChildNodes() ? hydrate : mount;
        instance = attach(grid, { target, context });
        status = 'ready';
      }).catch(() => {
        if (!stopped) status = 'failed';
      }).finally(() => clearTimeout(timeout));
      return () => {
        stopped = true;
        clearTimeout(timeout);
        if (instance) void unmount(instance);
      };
    }
  }));
</script>

{#if status === 'failed'}
  <p role="alert">
    {t('icn.gallery.failed')}
    <!-- Browsers can cache a rejected module import for this document. -->
    <button type="button" onclick={() => location.reload()}>{t('demo.reload')}</button>
  </p>
{/if}
<fieldset disabled={status !== 'ready'} aria-busy={status === 'loading'} aria-labelledby="gallery">
  {@render gallery()}
</fieldset>

<style>
  fieldset { min-inline-size: 0; padding: 0; margin: 0; border: 0; }
  button {
    cursor: pointer;
    color: var(--s-link);
    background: none;
    border: 1px solid currentColor;
    font: inherit;
    border-radius: 6px;
    padding: 3px 10px;
  }
</style>
