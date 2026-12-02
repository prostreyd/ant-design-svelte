<script lang="ts">
  import { Button, Drawer, type DrawerPlacement } from 'svelte-ant-design';

  let open = $state(false);
  let placement = $state<DrawerPlacement>('right');
  let log = $state('');

  function show(side: DrawerPlacement) {
    placement = side;
    log = '';
    open = true;
  }
</script>

<!-- resizable draws a strip on the inner edge. Drag it, or focus it and press the arrow keys (10 px, Shift 50 px), Home and End. minSize and maxSize (px) set the stops; the size stays after a close. -->
<div class="stack">
  <div class="row">
    <Button onclick={() => show('right')}>right</Button>
    <Button onclick={() => show('bottom')}>bottom</Button>
  </div>
  <Drawer
    bind:open
    {placement}
    title="Resizable Drawer"
    size={320}
    minSize={240}
    maxSize={640}
    resizable={{
      onresizestart: () => (log = 'resizing...'),
      onresize: (size) => (log = `size: ${size} px`),
      onresizeend: () => (log = `${log} (done)`)
    }}
  >
    <p>Drag the strip on the inner edge, or press the arrow keys when it has focus.</p>
    <output class="caption">{log}</output>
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

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
