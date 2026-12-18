<script lang="ts">
  import { DirectoryTree, Radio, RadioGroup, type TreeExpandAction } from 'svelte-ant-design';

  const files = [
    {
      key: 'src',
      title: 'src',
      children: [
        { key: 'app', title: 'app.ts' },
        { key: 'lib', title: 'lib', children: [{ key: 'tree', title: 'tree.ts' }, { key: 'list', title: 'list.ts' }] }
      ]
    },
    { key: 'docs', title: 'docs', children: [{ key: 'readme', title: 'readme.md' }] },
    { key: 'licence', title: 'LICENSE' }
  ];

  let action = $state<string>('click');
  const expandAction = $derived<TreeExpandAction>(action === 'none' ? false : (action as TreeExpandAction));
</script>

<div class="stack">
  <div class="field">
    <span class="caption">expandAction: how a folder opens</span>
    <RadioGroup bind:value={action} aria-label="How a folder opens">
      <Radio value="click">click</Radio>
      <Radio value="doubleClick">doubleClick</Radio>
      <Radio value="none">false</Radio>
    </RadioGroup>
    <DirectoryTree
      aria-label="Files"
      treeData={files}
      multiple
      {expandAction}
      expandedKeys={['src']}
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
</style>
