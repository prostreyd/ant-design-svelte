<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  const menu = { items: [{ key: 'a', label: 'First' }, { key: 'b', label: 'Second' }] };
  let box = $state<HTMLElement>();
</script>

<div class="stack">
  <div class="field">
    <span class="caption">container: the panel is moved into this box instead of the page body</span>
    <div class="box" bind:this={box}>
      <Dropdown {menu} trigger="click" container={() => box!}>
        <Button>In the box</Button>
      </Dropdown>
    </div>
  </div>

  <div class="field">
    <span class="caption">destroyOnHidden: the panel is removed from the page after closing</span>
    <Dropdown {menu} trigger="click" destroyOnHidden>
      <Button>Removed on close</Button>
    </Dropdown>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
    width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .box {
    position: relative;
    padding: 12px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 8px;
  }
</style>
