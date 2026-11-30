<script lang="ts">
  import { Button, Dropdown, type MenuItems } from 'svelte-ant-design';

  const items: MenuItems = [
    { key: 'examples', label: 'Examples', href: '#examples' },
    { key: 'api', label: 'API table', href: '#api' },
    { key: 'repo', label: 'Source (new tab)', href: 'https://github.com/prostreyd/ant-design-svelte', target: '_blank', rel: 'noreferrer' }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">href: an item that is a link; a middle click or Ctrl+click opens it in a new tab</span>
    <Dropdown menu={{ items }}>
      <Button type="link">Go to…</Button>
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
