<script lang="ts">
  import { Button, Dropdown, SpaceCompact, Tooltip } from 'svelte-ant-design';

  let chosen = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">a block inside a block</span>
    <SpaceCompact>
      <SpaceCompact>
        <Button>Cut</Button>
        <Button>Copy</Button>
      </SpaceCompact>
      <SpaceCompact>
        <Button>Undo</Button>
        <Button>Redo</Button>
      </SpaceCompact>
    </SpaceCompact>
  </div>

  <div class="field">
    <span class="caption">with Tooltip and Dropdown</span>
    <!-- A control inside a Tooltip or a Dropdown stays joined; what it opens does not. -->
    <SpaceCompact>
      <Tooltip title="Save the draft">
        <Button>Save</Button>
      </Tooltip>
      <Dropdown
        trigger={['click']}
        menu={{ items: [{ key: 'copy', label: 'Save a copy' }, { key: 'template', label: 'Save as a template' }], onclick: (info) => (chosen = info.key) }}
      >
        <Button>More</Button>
      </Dropdown>
    </SpaceCompact>
    <span role="status">{chosen}</span>
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .field {
    display: grid;
    justify-items: start;
    gap: 6px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
