<script lang="ts">
  import { InputSearch, Tree, type TreeKey, type TreeNodeInfo } from 'svelte-ant-design';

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

  let tree: Tree | undefined = $state();
  let query = $state('');
  let expandedKeys = $state<TreeKey[]>([]);

  type Node = { key: string; title: string; children?: Node[] };

  const matches = (title: unknown) => query !== '' && String(title).toLowerCase().includes(query.toLowerCase());

  /** The keys of the nodes whose title has the words typed. */
  const found = (nodes: Node[]): TreeKey[] =>
    nodes.flatMap((node) => [...(matches(node.title) ? [node.key] : []), ...found(node.children ?? [])]);

  function search(value: string) {
    query = value;
    // Open the way to everything that matches.
    for (const key of found(parks)) tree?.scrollTo({ key, autoExpand: true });
  }
</script>

<div class="stack">
  <div class="field">
    <InputSearch
      aria-label="Search the parks"
      placeholder="Search, for example: tower"
      oninput={(event) => search(event.currentTarget.value)}
    />
    <Tree
      bind:this={tree}
      bind:expandedKeys
      aria-label="Parks to search"
      treeData={parks}
      filterTreeNode={(node: TreeNodeInfo) => matches(node.title)}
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
</style>
