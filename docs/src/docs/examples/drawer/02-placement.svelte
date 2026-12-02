<script lang="ts">
  import { Button, Drawer, type DrawerPlacement } from 'svelte-ant-design';

  const sides: DrawerPlacement[] = ['top', 'right', 'bottom', 'left'];
  let open = $state(false);
  let placement = $state<DrawerPlacement>('right');

  function show(side: DrawerPlacement) {
    placement = side;
    open = true;
  }
</script>

<!-- placement: the side the panel comes from. The sides are physical (left stays on the left in right-to-left); a top or a bottom panel is sized by its height. -->
<div class="stack">
  <div class="row">
    {#each sides as side (side)}
      <Button onclick={() => show(side)}>{side}</Button>
    {/each}
  </div>
  <Drawer bind:open {placement} title="Placement: {placement}">
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </Drawer>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
