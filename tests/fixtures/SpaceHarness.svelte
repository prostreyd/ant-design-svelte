<script lang="ts">
  // Spaces with items written as markup (tests/Space.test.ts, tests/SpaceServer.test.ts).
  import { Space, SpaceItem } from '../../src/lib';
  import type { SpaceProps } from '../../src/lib';

  let {
    middle = false,
    inner = false,
    snippetSeparator = false,
    ...space
  }: SpaceProps & { middle?: boolean; inner?: boolean; snippetSeparator?: boolean } = $props();
</script>

{#snippet slash()}<b>/</b>{/snippet}

<Space {...space} separator={snippetSeparator ? slash : space.separator}>
  <SpaceItem data-testid="first">First</SpaceItem>
  {#if middle}<SpaceItem data-testid="middle">Middle</SpaceItem>{/if}
  <SpaceItem data-testid="last" class="mine" style="color: red">
    {#if inner}
      <Space data-testid="inner">
        <SpaceItem>Inner one</SpaceItem>
        <SpaceItem>Inner two</SpaceItem>
      </Space>
    {:else}
      Last
    {/if}
  </SpaceItem>
</Space>
