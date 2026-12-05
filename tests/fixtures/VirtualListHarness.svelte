<script lang="ts">
  /** A virtual list with rows of its own: for a server render, and for changes made while a scroll is settling. */
  import { untrack } from 'svelte';
  import VirtualList from '../../src/lib/internal/vlist/VirtualList.svelte';

  let { count = 1000, height = 200 }: { count?: number; height?: number } = $props();

  let ids = $state.raw(untrack(() => Array.from({ length: count }, (_, index) => `r${index}`)));
  let list: VirtualList<string> | undefined = $state();

  /** Asks for a scroll and takes the row away before the page is drawn again. */
  export function scrollThenRemove(key: string): void {
    list!.scrollTo({ key, align: 'top' });
    ids = ids.filter((id) => id !== key);
  }
</script>

<VirtualList bind:this={list} items={ids} getKey={(id) => id} {height} itemHeight={20}>
  {#snippet row(id)}
    <div class="cell">{id}</div>
  {/snippet}
</VirtualList>
