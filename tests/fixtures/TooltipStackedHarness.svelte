<script lang="ts">
  import Dropdown from '$lib/Dropdown/Dropdown.svelte';
  import Tooltip from '$lib/Tooltip/Tooltip.svelte';

  let { inner = 'tooltip' }: { inner?: 'tooltip' | 'dropdown' } = $props();
</script>

<!-- Two popups on one child: the inner wrapper has no box, so both must find the button. -->
<Tooltip title="Outer tip" open>
  {#if inner === 'tooltip'}
    <Tooltip title="Inner tip" open>
      <button type="button" data-testid="trigger">Both</button>
    </Tooltip>
  {:else}
    <Dropdown menu={{ items: [{ key: 'a', label: 'Item' }] }} open>
      <button type="button" data-testid="trigger">Both</button>
    </Dropdown>
  {/if}
</Tooltip>
