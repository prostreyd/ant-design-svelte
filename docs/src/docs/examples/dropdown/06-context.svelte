<script lang="ts">
  import { Dropdown } from 'svelte-ant-design';

  let chosen = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">trigger="contextMenu": right click in the area, or focus it and press Shift+F10</span>
    <Dropdown
      trigger="contextMenu"
      menu={{
        'aria-label': 'Photo actions',
        items: [
          { key: 'copy', label: 'Copy' },
          { key: 'share', label: 'Share' },
          { key: 'remove', label: 'Remove', danger: true }
        ],
        onclick: ({ key }) => (chosen = key)
      }}
    >
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="area" tabindex="0">Right click here</div>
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

  .area {
    display: grid;
    place-items: center;
    width: 100%;
    height: 160px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 8px;
    color: var(--ads-color-text-secondary);
  }
</style>
