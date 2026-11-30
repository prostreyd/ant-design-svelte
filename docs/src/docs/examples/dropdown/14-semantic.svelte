<script lang="ts">
  import { Button, Dropdown, type MenuItems } from 'svelte-ant-design';

  const items: MenuItems = [
    { key: 'star', label: 'Star', icon: '★' },
    { key: 'sub', label: 'Share', children: [{ key: 'mail', label: 'Mail' }] },
    { type: 'group', label: 'Group', children: [{ key: 'in', label: 'Inside' }] }
  ];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames and styles: root, menu, item, itemTitle, itemContent, itemIcon</span>
    <Dropdown
      trigger="click"
      menu={{ items }}
      classNames={{ root: 'demo-dropdown', menu: 'demo-menu' }}
      styles={{
        menu: { 'min-width': '200px' },
        item: { 'font-weight': 500 },
        itemTitle: { 'text-transform': 'uppercase' },
        itemContent: { 'letter-spacing': '0.02em' },
        itemIcon: { color: 'var(--ads-color-primary-text)' }
      }}
    >
      <Button>Styled</Button>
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
