<script lang="ts">
  /** A selection column whose title of the app draws the box the table would draw (`origin`). */
  import type { Snippet } from 'svelte';
  import Table from '../../src/lib/Table/Table.svelte';

  let { type = 'radio' }: { type?: 'radio' | 'checkbox' } = $props();
</script>

{#snippet title({ origin }: { origin: Snippet })}<span class="own">{@render origin()}</span>{/snippet}

<Table dataSource={[{ key: '1', name: 'A' }]} columns={[{ title: 'Name', dataIndex: 'name' }]} rowSelection={{ type, columnTitle: title }} />
