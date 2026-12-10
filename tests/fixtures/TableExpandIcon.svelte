<script lang="ts">
  /** An expand control of the app (`components.ExpandIcon`). */
  import type { TableExpandIconProps } from '../../src/lib/Table/types';

  let { expanded, expandable, label, onexpand }: TableExpandIconProps = $props();
</script>

{#if expandable}
  <button type="button" class="own-expand" aria-label={label} aria-pressed={expanded} onclick={onexpand}>{expanded ? '−' : '+'}</button>
{/if}
