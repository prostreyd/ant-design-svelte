<script lang="ts">
  import { Radio, RadioGroup, Tree, type TreeShowLine } from 'svelte-ant-design';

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

  let leaves = $state<string>('line');
  const showLine = $derived<boolean | TreeShowLine>(leaves === 'line' ? true : { showLeafIcon: true });
</script>

<div class="stack">
  <div class="field">
    <span class="caption">showLine, and what a leaf draws</span>
    <RadioGroup bind:value={leaves} aria-label="What a leaf draws">
      <Radio value="line">a short line</Radio>
      <Radio value="icon">showLeafIcon</Radio>
    </RadioGroup>
    <Tree aria-label="Parks with lines" treeData={parks} {showLine} defaultExpandAll />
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
</style>
