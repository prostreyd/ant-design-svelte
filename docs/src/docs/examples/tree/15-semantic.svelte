<script lang="ts">
  import { Tree } from 'svelte-ant-design';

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
</script>

<div class="stack">
  <div class="field">
    <span class="caption">classNames and styles for the parts; the classes are styled in this example</span>
    <Tree
      aria-label="Styled parts"
      treeData={parks}
      defaultExpandAll
      classNames={{ root: 'demo-boxed', itemTitle: 'demo-caps' }}
      styles={{ itemSwitcher: { color: 'var(--ads-color-primary-text)' } }}
    />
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

  :global(.demo-boxed) {
    padding: 8px;
    border: 1px dashed var(--ads-color-border);
    border-radius: 8px;
  }

  :global(.demo-caps) {
    font-variant: small-caps;
  }
</style>
