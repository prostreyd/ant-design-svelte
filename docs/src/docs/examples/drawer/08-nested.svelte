<script lang="ts">
  import { Button, Drawer, type DrawerPlacement } from 'svelte-ant-design';

  let open = $state(false);
  let inner = $state(false);
  let side = $state<DrawerPlacement>('right');
  let pushed = $state<'default' | 'off' | 'near'>('default');

  const push = $derived(pushed === 'off' ? false : pushed === 'near' ? { distance: 60 } : true);
  const labels = { default: 'push: true (180 px)', off: 'push: false', near: 'push: { distance: 60 }' };

  function show(next: DrawerPlacement) {
    side = next;
    inner = true;
  }
</script>

<!-- A Drawer written inside another one is nested: while it is open the parent moves aside by its own push distance (only for a child of the same side). Only the lowest layer dims the page: the child keeps a clear mask that still takes the press outside it. -->
<div class="stack">
  <div class="field">
    <span class="caption">push of the parent</span>
    <div class="row">
      {#each Object.entries(labels) as [id, label] (id)}
        <Button
          type={pushed === id ? 'primary' : 'default'}
          onclick={() => (pushed = id as typeof pushed)}
        >
          {label}
        </Button>
      {/each}
    </div>
  </div>
  <Button type="primary" onclick={() => (open = true)}>Open drawer</Button>
  <Drawer bind:open title="Parent Drawer" size={520} {push}>
    <div class="stack">
      <div class="row">
        <Button type="primary" onclick={() => show('right')}>Two-level drawer</Button>
        <Button onclick={() => show('left')}>From the other side</Button>
      </div>
      <p>The child comes from the {side}. The parent moves only when it is of the same side.</p>
    </div>
    <Drawer bind:open={inner} title="Child Drawer" size={320} placement={side}>
      <p>This is the second level.</p>
    </Drawer>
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
