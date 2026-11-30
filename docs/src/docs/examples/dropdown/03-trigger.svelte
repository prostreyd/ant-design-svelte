<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  const menu = { items: [{ key: 'one', label: 'First action' }, { key: 'two', label: 'Second action' }] };
</script>

<div class="stack">
  <div class="field">
    <span class="caption">trigger="hover" (the default)</span>
    <Dropdown {menu}>
      <Button>Hover</Button>
    </Dropdown>
  </div>

  <div class="field">
    <span class="caption">trigger="click": a second click closes it</span>
    <Dropdown {menu} trigger="click">
      <Button>Click</Button>
    </Dropdown>
  </div>

  <div class="field">
    <span class="caption">trigger=&#123;['hover', 'click']&#125;: either one opens it</span>
    <Dropdown {menu} trigger={['hover', 'click']}>
      <Button>Hover or click</Button>
    </Dropdown>
  </div>

  <div class="field">
    <span class="caption">mouseEnterDelay=&#123;0.5&#125; and mouseLeaveDelay=&#123;0.4&#125;, in seconds</span>
    <Dropdown {menu} mouseEnterDelay={0.5} mouseLeaveDelay={0.4}>
      <Button>Slow</Button>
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
