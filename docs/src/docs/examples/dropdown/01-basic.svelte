<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  let chosen = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">menu as an object: hover the button, or press Enter, Space or an arrow on it. Archive is switched off with disabled: true</span>
    <Dropdown
      menu={{
        items: [
          { key: 'rename', label: 'Rename' },
          { key: 'duplicate', label: 'Duplicate' },
          // disabled: true switches an item off: it is grey and cannot be chosen.
          { key: 'archive', label: 'Archive', disabled: true }
        ],
        onclick: ({ key }) => (chosen = key)
      }}
    >
      <Button>Hover me</Button>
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
