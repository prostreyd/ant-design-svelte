<script lang="ts">
  import { Switch, Tree } from 'svelte-ant-design';

  const treeData = [
    {
      key: 'plan',
      title: 'Plan',
      children: [
        { key: 'free', title: 'disabled', disabled: true },
        { key: 'fixed', title: 'disableCheckbox', disableCheckbox: true },
        { key: 'plain', title: 'checkable: false', checkable: false },
        { key: 'label', title: 'selectable: false', selectable: false }
      ]
    }
  ];

  let disabled = $state(false);
</script>

<div class="stack">
  <div class="field">
    <div class="row">
      <Switch size="small" bind:checked={disabled} aria-label="Disable the whole tree" />
      <span class="caption">disabled: the whole tree</span>
    </div>
    <Tree aria-label="Disabled nodes" {treeData} checkable defaultExpandAll {disabled} />
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
    max-width: 360px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
