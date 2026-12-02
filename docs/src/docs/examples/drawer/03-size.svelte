<script lang="ts">
  import { Button, Drawer, type DrawerSize } from 'svelte-ant-design';

  const sizes: { label: string; size: DrawerSize }[] = [
    { label: 'default (378 px)', size: 'default' },
    { label: 'large (736 px)', size: 'large' },
    { label: '500', size: 500 },
    { label: "'50%'", size: '50%' },
    { label: "'20vw'", size: '20vw' }
  ];
  let open = $state(false);
  let chosen = $state<DrawerSize>('default');
  let label = $state('');

  function show(entry: (typeof sizes)[number]) {
    chosen = entry.size;
    label = entry.label;
    open = true;
  }
</script>

<!-- size: the width of a left or right panel and the height of a top or bottom one. A number is px, a string is any CSS length; the panel is never larger than the page. -->
<div class="stack">
  <div class="row">
    {#each sizes as entry (entry.label)}
      <Button onclick={() => show(entry)}>{entry.label}</Button>
    {/each}
  </div>
  <Drawer bind:open size={chosen} title="size: {label}">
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
