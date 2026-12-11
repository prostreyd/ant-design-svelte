<script lang="ts">
  // Two-way binding of a CheckableTag and of a CheckableTagGroup, which a test cannot write without a parent component.
  import CheckableTag from '$lib/Tag/CheckableTag.svelte';
  import CheckableTagGroup from '$lib/Tag/CheckableTagGroup.svelte';
  import type { CheckableTagValue } from '$lib/Tag/types.js';

  let { mode = 'single' }: { mode?: 'single' | 'group' | 'all' } = $props();

  let checked = $state(false);
  let values = $state<CheckableTagValue | CheckableTagValue[] | null>([]);
</script>

{#if mode === 'single'}
  <CheckableTag bind:checked>Movies</CheckableTag>
  <button type="button" onclick={() => (checked = false)}>Uncheck</button>
  <output>{checked}</output>
{:else if mode === 'group'}
  <CheckableTagGroup options={['a', 'b']} multiple bind:value={values} aria-label="Letters" />
  <button type="button" data-reset onclick={() => (values = [])}>Reset</button>
  <output>{JSON.stringify(values)}</output>
{:else}
  <CheckableTag>Movies</CheckableTag>
  <CheckableTag checked>Books</CheckableTag>
  <CheckableTag disabled>Music</CheckableTag>
  <CheckableTagGroup options={['a', 'b']} value="a" aria-label="Letters" />
{/if}
