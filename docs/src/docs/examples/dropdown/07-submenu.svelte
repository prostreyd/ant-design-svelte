<script lang="ts">
  import { Button, Dropdown, type MenuItems } from 'svelte-ant-design';

  const items: MenuItems = [
    { key: 'new', label: 'New file' },
    {
      key: 'export',
      label: 'Export',
      children: [
        { key: 'pdf', label: 'PDF' },
        {
          key: 'image',
          label: 'Image',
          children: [
            { key: 'png', label: 'PNG' },
            { key: 'svg', label: 'SVG' }
          ]
        }
      ]
    },
    { key: 'locked', label: 'Locked', disabled: true, children: [{ key: 'none', label: 'None' }] }
  ];

  let path = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Submenus open beside their item; ArrowRight opens one from the keyboard</span>
    <Dropdown menu={{ items, onclick: ({ keyPath }) => (path = [...keyPath].reverse().join(' → ')) }}>
      <Button>Document</Button>
    </Dropdown>
    <span role="status">{path ? `Path: ${path}` : 'Nothing chosen yet'}</span>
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
