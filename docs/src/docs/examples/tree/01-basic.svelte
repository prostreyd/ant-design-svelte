<script lang="ts">
  import { Tree, type TreeKey } from 'svelte-ant-design';

  const parks = [
    {
      key: 'north',
      title: 'North park',
      children: [
        { key: 'lake', title: 'Lake' },
        { key: 'hill', title: 'Hill', children: [{ key: 'tower', title: 'Tower' }, { key: 'bench', title: 'Bench' }] }
      ]
    },
    { key: 'south', title: 'South park', children: [{ key: 'garden', title: 'Rose garden' }] }
  ];

  let said = $state('');
  const list = (keys: TreeKey[]) => keys.join(', ') || 'none';
</script>

<div class="stack">
  <div class="field">
    <Tree
      aria-label="Parks"
      treeData={parks}
      checkable
      expandedKeys={['north', 'hill']}
      onselect={(keys) => (said = `selected: ${list(keys)}`)}
      oncheck={(keys) => (said = `checked: ${Array.isArray(keys) ? list(keys) : list(keys.checked)}`)}
    />
    <span class="output" role="status">{said}</span>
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

  .output {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    overflow-wrap: anywhere;
  }
</style>
