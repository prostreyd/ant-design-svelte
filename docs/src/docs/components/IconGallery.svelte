<script module lang="ts">
  import { createRawSnippet, getAllContexts, hydrate, mount, unmount } from 'svelte';

  // The initial drawings are in the prerendered article. Let the examples above
  // the gallery become interactive before downloading the complete icon set.
  const server = import.meta.env.SSR ? await import('svelte/server') : undefined;
  const Grid = import.meta.env.SSR ? (await import('./IconGrid.svelte')).default : undefined;
</script>

<script lang="ts">
  const context = getAllContexts();
  const gallery = createRawSnippet(() => ({
    render() {
      return `<div>${server && Grid ? server.render(Grid, { context }).body : ''}</div>`;
    },
    setup(target) {
      let instance: object | undefined;
      let stopped = false;
      void import('./IconGrid.svelte').then(({ default: grid }) => {
        if (stopped) return;
        const attach = target.hasChildNodes() ? hydrate : mount;
        instance = attach(grid, { target, context });
      });
      return () => {
        stopped = true;
        if (instance) void unmount(instance);
      };
    }
  }));
</script>

{@render gallery()}
