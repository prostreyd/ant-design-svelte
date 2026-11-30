<script lang="ts">
  import { Button, Dropdown, type MenuItems } from 'svelte-ant-design';

  const items: MenuItems = [
    { key: 'open', label: 'Open', icon: '▤', extra: '⌘O' },
    { key: 'save', label: 'Save', icon: '▥', extra: '⌘S' },
    { key: 'print', label: 'Print (disabled)', icon: '▦', disabled: true },
    { type: 'divider' },
    {
      type: 'group',
      label: 'Danger zone',
      children: [
        { key: 'move', label: 'Move to trash' },
        { key: 'delete', label: 'Delete forever', danger: true }
      ]
    }
  ];

  let chosen = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">icon, extra, disabled, a divider, a group and danger: the items of the Menu</span>
    <Dropdown menu={{ items, onclick: ({ key }) => (chosen = key) }} trigger="click">
      <Button>File</Button>
    </Dropdown>
    <span role="status">{chosen ? `Chosen: ${chosen}` : 'Nothing chosen yet'}</span>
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
