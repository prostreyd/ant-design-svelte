<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';

  let last = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">A button with a menu beside it: two buttons side by side, the second one opens the menu</span>
    <div class="split-button">
      <Button onclick={() => (last = 'Published')}>Publish</Button>
      <Dropdown
        placement="bottomRight"
        trigger="click"
        menu={{
          items: [{ key: 'draft', label: 'Save a draft' }, { key: 'later', label: 'Publish later' }],
          onclick: ({ key }) => (last = key === 'draft' ? 'Saved a draft' : 'Planned')
        }}
      >
        <Button aria-label="Other ways to publish">▾</Button>
      </Dropdown>
    </div>
    <span role="status">{last || 'Nothing yet'}</span>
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

  .split-button {
    display: inline-flex;
  }

  .split-button :global(.ads-btn:first-of-type) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  .split-button :global(.ads-dropdown-trigger > .ads-btn) {
    margin-inline-start: -1px;
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }
</style>
