<script lang="ts">
  // Two-way binding of a CheckableTag and of a CheckableTagGroup, which a test cannot write without a parent component.
  import CheckableTag from '$lib/Tag/CheckableTag.svelte';
  import CheckableTagGroup from '$lib/Tag/CheckableTagGroup.svelte';
  import type { CheckableTagValue } from '$lib/Tag/types.js';

  type Value = CheckableTagValue | CheckableTagValue[] | null;

  let {
    mode = 'single',
    multiple = false,
    start = null,
    accepts = () => true
  }: {
    mode?: 'single' | 'group' | 'all' | 'refuse' | 'restore';
    multiple?: boolean;
    /** What the app holds at first, and which answers it takes (`refuse`, `restore`). */
    start?: Value;
    accepts?: (next: Value) => boolean;
  } = $props();

  let checked = $state(false);
  let values = $state<Value>([]);
  // svelte-ignore state_referenced_locally
  let held = $state<Value>(start);
</script>

{#if mode === 'single'}
  <CheckableTag bind:checked>Movies</CheckableTag>
  <button type="button" onclick={() => (checked = false)}>Uncheck</button>
  <output>{checked}</output>
{:else if mode === 'group'}
  <CheckableTagGroup options={['a', 'b']} multiple bind:value={values} aria-label="Letters" />
  <button type="button" data-reset onclick={() => (values = [])}>Reset</button>
  <output>{JSON.stringify(values)}</output>
{:else if mode === 'refuse'}
  <CheckableTagGroup
    options={['a', 'b', 'c']}
    {multiple}
    bind:value={() => held, (next) => { if (accepts(next)) held = next; }}
    aria-label="Letters"
  />
  <output>{JSON.stringify(held)}</output>
{:else if mode === 'restore'}
  <CheckableTagGroup
    options={['a', 'b', 'c']}
    {multiple}
    bind:value={held}
    onchange={(next) => { if (!accepts(next)) held = start; }}
    aria-label="Letters"
  />
  <output>{JSON.stringify(held)}</output>
{:else}
  <CheckableTag>Movies</CheckableTag>
  <CheckableTag checked>Books</CheckableTag>
  <CheckableTag disabled>Music</CheckableTag>
  <CheckableTagGroup options={['a', 'b']} value="a" aria-label="Letters" />
{/if}
