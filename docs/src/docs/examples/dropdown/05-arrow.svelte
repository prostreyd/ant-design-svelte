<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  const menu = { items: [{ key: 'a', label: 'First' }, { key: 'b', label: 'Second' }] };
</script>

<div class="stack">
  <div class="field">
    <span class="caption">arrow</span>
    <Dropdown {menu} arrow trigger="click">
      <Button>With an arrow</Button>
    </Dropdown>
  </div>

  <div class="field">
    <span class="caption">arrow=&#123;&#123; pointAtCenter: true &#125;&#125;: at the middle of the trigger</span>
    <Dropdown {menu} arrow={{ pointAtCenter: true }} placement="bottomRight" trigger="click">
      <Button>A wider button, pointed at its center</Button>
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
</style>
