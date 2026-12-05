# Tree

Data with levels: folders, an organization, categories. Nodes open and close, can be selected, checked, loaded on demand and
dragged. `DirectoryTree` looks and behaves like a file manager; `TreeNode` writes nodes as markup.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Tree } from 'svelte-ant-design';

  const treeData = [{ key: 'src', title: 'src', children: [{ key: 'app', title: 'app.ts' }] }];
  let selectedKeys = $state([]);
</script>

<Tree aria-label="Files" {treeData} bind:selectedKeys checkable />
```

Name the tree with `aria-label` or `aria-labelledby`.

- The state is bound: `expandedKeys`, `selectedKeys`, `checkedKeys`, `loadedKeys`.
- `height` makes the tree scroll and draws only the rows in view.
- `draggable` with `ondrop` moves nodes; the tree changes no data itself. Alt and the arrows move a node by keyboard.
- `Enter` selects; the arrows open and close.

The full API is on the page of the component and in [`specs/tree.md`](../../../specs/tree.md).

Not checked with a real screen reader, and not on a real phone.
