# Tree specification

Status: **agreed with the maintainer on 2026-12-04 (workflow stage 2 done): Q1 A, Q2 B, Q3 A, P1 to P9 accepted** (see
"Agreed decisions"). **Implemented, tested and documented on 2026-12-04** (stages 3 to 6) together with the virtual list
([vlist.md](vlist.md)), on one branch: the maintainer asked for it so that the list could be fixed while the Tree used it.
**Released in 0.23.0 (2026-12-05).** What implementation found is in "Implementation notes". Agreed before the
specification (step 0, 2026-12-04): virtual scrolling is built **now**, in 1.0; the logic of a tree and the box of a checkbox
become internal parts.

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read**. The comparison uses documentation,
changelogs, the issue trackers, type declarations' export names, and black-box observation: the public demos, and the published
`antd` 6.7.2 build run in a private test page outside the repository (behavior only; the file was not opened).

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/tree> (the page's markdown and its `semantic.md`) | 2026-12-04 |
| Ant Design Vue | `components/tree/index.en-US.md` in the repository (docs text only) | 2026-12-04 |
| NG-ZORRO (Angular) | `components/tree/doc/index.en-US.md`, `components/tree-view/doc/index.en-US.md` | 2026-12-04 |
| Changelogs | React `CHANGELOG.en-US.md` (6.x and 5.x), Vue `next/CHANGELOG.en-US.md`, NG-ZORRO `CHANGELOG.md` | 2026-12-04 |
| Issue trackers | React 21684, 24625, 44667, 56716, 59674; Vue 5495, 5520 (code removed) | 2026-12-04 |
| WAI-ARIA APG | <https://www.w3.org/WAI/ARIA/apg/patterns/treeview/> | 2026-12-04 |
| Black-box | the Tree demos of ant.design, antdv.com and ng.ant.design; `antd` 6.7.2 in a test page; Chromium under Playwright | 2026-12-04 |

## What it is

A list of nodes with children that open and close: folders, an organization, categories. A node can be selected, checked,
loaded on demand and dragged.

Exports: **`Tree`**, **`DirectoryTree`** (a tree that looks and behaves like a file explorer), **`TreeNode`** (a node written as
markup). Files: `src/lib/Tree/`.

## Black-box findings (2026-12-04)

Geometry of React 6.7.2 (1440 px):

- A row is 24 px high with 4 px under it. One level of indent is 24 px. The switcher (expand mark) is 24 x 24 px, 4 px before
  the title; its caret is 10 px.
- The title has `padding: 0 8px`, radius 6 px, 14 px / 24 px. Hover: `rgba(0,0,0,0.04)`. Selected: `#e6f4ff`, text unchanged.
  Disabled: `rgba(0,0,0,0.25)`, `cursor: not-allowed`.
- The checkbox is 16 px, at the first line of the title. An icon box is 24 x 24 px.
- Keyboard focus: a 3 px `#91caff` outline around the title.
- A match of `filterTreeNode`: `#1677ff`, weight 600.
- `showLine`: 1 px `#d9d9d9` vertical lines in the middle of the indent; 14 px plus and minus squares; a leaf has a short line,
  and the file icon only with `showLeafIcon`.
- DirectoryTree: the **whole row** of a selected node is `#1677ff` with white text; folder (open, closed) and file icons.
- Dragging: a 2 px `#1677ff` line shows where the node will land.

Behavior of React:

- A click on a selected node **deselects** it (all three libraries).
- `multiple` in a Tree: a click adds or removes, no modifier is needed. In DirectoryTree: a click selects one node, Ctrl adds
  one, Shift selects a range; a click on a folder also opens or closes it.
- With `checkable`, a click on the title selects, a click on the box checks. With `selectable={false}` as well, a click on the
  title checks.
- Checking goes down to the children and up to the parents, and **skips** disabled nodes and nodes with `disableCheckbox`: a
  parent is checked when all of its other children are.
- A key given in `checkedKeys` that is not in the data is **dropped** from the keys that `onCheck` reports.
- Parents of `defaultExpandedKeys` (and of `expandedKeys` at mount) are opened too (`defaultExpandParent`).
- `loadData` that rejects: the node closes again.
- No data: nothing is drawn, but an empty `role="tree"` stays in the Tab order.
- A disabled tree has no Tab stop at all, while the mouse can still open and close its nodes.
- Keyboard: arrows, Home, End; Space checks (or selects when there is no checkbox); Enter opens or closes a parent and selects a
  leaf. The arrows **wrap** from the last node to the first. No typeahead, no `*`, no multi-selection keys. A click does not move
  the keyboard position.
- Virtual scrolling: its own drawn scrollbar (the native one is off), rows of different height are measured. **The focused node
  leaves the page when it is scrolled away** and `aria-activedescendant` points to nothing. A long title that cannot wrap is cut.
- Links in a title are all in the Tab order.

Vue and Angular demos: after Tab into the tree, the arrows, Enter and Space **did nothing**.

Accessibility tree:

- React: `tree` (with no name) and flat `treeitem`s **without `aria-level`, `aria-setsize`, `aria-posinset`**, also in virtual
  mode; `aria-selected` and `aria-checked` together; inside every node a second `checkbox` with the same state; the name of the
  caret icon is part of the node's name; no `aria-multiselectable`.
- Vue: a `tree` with no `treeitem`s, a hidden text box "for screen reader", plain text.
- Angular: no `tree` and no `treeitem`; a hidden text box and plain text.

## Public record (changelogs and trackers)

- React 21684 (open since 2020): keyboard navigation does not work as users expect. React 44667 (open): an automated check finds
  forbidden children in the tree.
- React 6.3.0 (56716): the focus ring moved from the whole tree to the focused node, for keyboard use in virtual mode.
- React 58906: nodes with `selectable: false` look not clickable and get no hover.
- React 59274: scrolling jumped when a focusable element inside a title was focused; a drop before a nested first child failed.
- React 57242, 57329: the list jumped to the top on a click or when the tree got the focus back.
- React 24625: a virtual tree jumped to the top when its data changed. Vue 5520 (open): no horizontal scroll in virtual mode.
- React 59375, 59341, 59029: the Shift range of DirectoryTree failed with the numeric key `0` and took disabled nodes.
- React 55420, 57471, 57303: `defaultExpandAll` with `fieldNames`; alignment of titles of several lines; a custom switcher with
  `showLine`.

## Differences React / Vue / Angular (CLAUDE.md section 5.2)

| Level | React 6 | Vue | Angular | Decision |
|---|---|---|---|---|
| **Presence** | `Tree`, `Tree.DirectoryTree` | `a-tree`, `a-directory-tree` | `nz-tree`, plus a second `nz-tree-view` | `Tree`, `DirectoryTree`; `tree-view` not taken |
| **Data** | `treeData`, or `<TreeNode>` markup | `treeData`, or `<a-tree-node>` | `nzData` | both: `treeData` and `TreeNode` |
| **Field names** | `fieldNames` | `fieldNames` | none | core |
| **Expansion** | `expandedKeys`, `defaultExpandedKeys`, `defaultExpandAll`, `autoExpandParent`, `defaultExpandParent` | `expandedKeys`, `defaultExpandAll`, `autoExpandParent` | `nzExpandedKeys`, `nzExpandAll` | core; `defaultExpandParent` is a cheap React addition |
| **Selection** | `selectable`, `multiple`, `selectedKeys` | the same | `nzMultiple`, `nzSelectedKeys` | core |
| **Checking** | `checkable`, `checkStrictly`, `checkedKeys` | the same | `nzCheckable`, `nzCheckStrictly`, `nzCheckedKeys` | core |
| **Disabled** | tree and node, `disableCheckbox` | the same | node only | core |
| **Look** | `blockNode`, `showLine`, `showIcon`, `icon`, `switcherIcon`, `switcherLoadingIcon`, `titleRender` | `blockNode`, `showLine`, `showIcon`, `switcherIcon` and `title` slots | `nzBlockNode`, `nzShowLine`, `nzShowIcon`, `nzShowExpand`, `nzExpandedIcon`, `nzTreeTemplate` | React names |
| **Async** | `loadData`, `loadedKeys` | the same | `nzAsyncData` and node methods | React and Vue |
| **Search** | `filterTreeNode` (highlight) | `filterTreeNode` | `nzSearchValue`, `nzSearchFunc`, `nzHideUnMatched` | `filterTreeNode` |
| **Virtual** | `height`, `virtual`, `scrollTo` | `height`, `virtual`, `scrollTo` | `nzVirtualHeight`, `nzVirtualItemSize`, buffers | core |
| **Drag** | `draggable`, `allowDrop`, six events; the app moves the data | `draggable` (boolean), `allowDrop`, six events | `nzDraggable`, `nzBeforeDrop`; the component moves the data | React |
| **Events** | `onSelect`, `onCheck`, `onExpand`, `onLoad`, `onDoubleClick`, `onRightClick` | `select`, `check`, `expand`, `load`, `rightClick` | `nzClick`, `nzDblClick`, `nzContextMenu`, `nzCheckboxChange`, `nzExpandChange` | React |
| **Methods** | `scrollTo`, `useTree().getPath` (6.6) | `scrollTo` | `getTreeNodes`, `getCheckedNodeList` and others | `scrollTo`, `getPath`, `focus`, `blur` |
| **DirectoryTree** | `expandAction`: `false`, `click`, `doubleClick` | `expandAction`: `false`, `click`, `dblclick` | a template in a demo, or `nzDirectoryTree` of `tree-view` | React |
| **Keyboard** | partial (see findings) | demos: none | demos: none | WAI-ARIA, K1 to K12 |
| **A11y** | roles without levels | no `treeitem` | no roles | WAI-ARIA, A1 to A8 |
| **Customization** | `classNames`, `styles`: `root`, `item`, `itemSwitcher`, `itemIcon`, `itemTitle` | none | none | React, objects only |
| **Motion** | `motion` object | none | none | not taken |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Svelte | Narrower? |
|---|---|---|---|---|---|
| node `key` | string, number | string, number | string | `string \| number` | no |
| node `title` | node | string, slot | string, template | `string \| number \| Snippet<[TreeNodeInfo]>` | no |
| `icon` (tree and node) | node or function of the node | slot | string (node), template | `Snippet<[TreeNodeInfo]>` | no: the snippet gets the node |
| `switcherIcon` | node or function | slot | template | `Snippet<[TreeNodeInfo]>` | no |
| `switcherLoadingIcon` | node | none | none | `Snippet` | no |
| `titleRender` | function of the node | `title` slot | template | `Snippet<[TreeNodeInfo]>` | no |
| `showLine` | boolean, `{ showLeafIcon: node or function }` | boolean, `{ showLeafIcon: boolean }` | boolean | `boolean \| { showLeafIcon?: boolean \| Snippet<[TreeNodeInfo]> }` | no |
| `draggable` | boolean, function, `{ icon, nodeDraggable }` | boolean | boolean | `boolean \| ((node) => boolean) \| { icon?: Snippet \| false; nodeDraggable?: (node) => boolean }` | no |
| `checkedKeys` | `Key[]`, `{ checked, halfChecked }` | the same | `string[]` | the same as React | no |
| `height` | number | number | string | `number` (pixels) | no: Angular's string is a pixel size |
| `expandAction` | `false`, `'click'`, `'doubleClick'` | `false`, `'click'`, `'dblclick'` | none | React's | no |
| `classNames`, `styles` | object or function | none | none | object | **yes**: no function form, as everywhere in the library (compute the object in `$derived`) |

**Deprecated, not taken:** `rootStyle` (React; replacement `styles.root`).

## API

### Props of `Tree`

| Prop | Type | Default | Contract |
|---|---|---|---|
| `treeData` | `TreeDataNode[]` | `[]` | The nodes. Keys are unique; a repeated key warns once in development. |
| `fieldNames` | `{ key?, title?, children? }` | `key`, `title`, `children` | Names of these three fields in the data. |
| `expandedKeys` | `Key[]` (`$bindable`) | not set | The open nodes. A plain value is the initial one. |
| `selectedKeys` | `Key[]` (`$bindable`) | `[]` | The selected nodes. |
| `checkedKeys` | `Key[] \| { checked, halfChecked }` (`$bindable`) | `[]` | The checked nodes. An object with `checkStrictly`. |
| `loadedKeys` | `Key[]` (`$bindable`) | `[]` | The nodes whose children were loaded. |
| `defaultExpandAll` | `boolean` | `false` | Open everything once, at mount, when `expandedKeys` is not set. |
| `defaultExpandParent` | `boolean` | `true` | At mount, open the parents of the open keys too. |
| `autoExpandParent` | `boolean` | `false` | When `expandedKeys` changes from outside, open the parents too. |
| `selectable` | `boolean` | `true` | Whether nodes can be selected. |
| `multiple` | `boolean` | `false` | More than one selected node. |
| `checkable` | `boolean` | `false` | A checkbox before every title. |
| `checkStrictly` | `boolean` | `false` | A check does not touch parents or children. |
| `disabled` | `boolean` | `false` | Nothing can be selected, checked or dragged. |
| `blockNode` | `boolean` | `false` | A title fills the rest of its row. |
| `showLine` | see above | `false` | Connecting lines. |
| `showIcon` | `boolean` | `false` | Draw the icon of a node. |
| `icon`, `switcherIcon`, `switcherLoadingIcon`, `titleRender` | snippets | ours | Replace a part. |
| `loadData` | `(node: TreeNodeInfo) => Promise<unknown>` | none | Load the children of a node; the app puts them into `treeData`. |
| `filterTreeNode` | `(node: TreeNodeInfo) => boolean` | none | Highlight the nodes it returns `true` for. |
| `height` | `number` | none | The greatest height of the scroll area, px. `0` or none: the tree grows. |
| `virtual` | `boolean` | `true` | With `height`, draw only the rows in view ([vlist.md](vlist.md)). |
| `scrollWidth` | `number` | measured | The least width of the content, for a horizontal scroll. |
| `draggable` | see above | `false` | Nodes can be moved. |
| `allowDrop` | `({ dragNode, dropNode, dropPosition: -1 \| 0 \| 1 }) => boolean` | all | Whether a place may take the node. |
| `classNames`, `styles` | objects: `root`, `item`, `itemSwitcher`, `itemIcon`, `itemTitle` | | |
| `class`, `style`, other attributes | | | Go to the root; `aria-label` and `aria-labelledby` name the tree. |

`TreeDataNode`: `key`, `title?` (default `'---'`), `children?`, `disabled?`, `disableCheckbox?`, `checkable?`, `selectable?`,
`isLeaf?`, `icon?`, `switcherIcon?`, `class?`, `style?`, and any other field of the app.

`TreeNodeInfo` (what snippets and callbacks get): `key`, `title`, `data` (the app's object), `level`, `pos` (`"0-1-0"`),
`expanded`, `selected`, `checked`, `halfChecked`, `loading`, `loaded`, `disabled`, `isLeaf`.

`Tree` and `DirectoryTree` also take `children`: `TreeNode` components (M1 to M6).

`TreeNode`: `key` (`string | number`, required), `title?` (`string | number | Snippet<[TreeNodeInfo]>`, default `'---'`),
`children?` (the `TreeNode`s inside), `disabled?`, `disableCheckbox?`, `checkable?`, `selectable?`, `isLeaf?`, `icon?`,
`switcherIcon?`, `class?`, `style?`.

`DirectoryTree` takes the same props and `expandAction: false | 'click' | 'doubleClick'` (default `'click'`). Its `showIcon`
and `blockNode` are `true` by default.

### Callbacks

Called after a **user** action, once, never for a change made by the app.

| Callback | Arguments |
|---|---|
| `onexpand` | `(expandedKeys, { expanded, node })` |
| `onselect` | `(selectedKeys, { selected, node, selectedNodes, event })` |
| `oncheck` | `(checkedKeys, { checked, node, checkedNodes, halfCheckedKeys, event })` |
| `onload` | `(loadedKeys, { node })` |
| `ondoubleclick`, `onrightclick` | `({ node, event })`, on the title; the browser's menu is not stopped (the app calls `event.preventDefault()`) |
| `ondragstart`, `ondragover`, `ondragleave`, `ondragend` | `({ node, event })` |
| `ondragenter` | `({ node, event, expandedKeys })` |
| `ondrop` | `({ node, dragNode, dragNodesKeys, dropPosition, dropToGap, event })`, `dropPosition` as in React: the index of `node` among its siblings plus -1 (before) or 1 (after); `dropToGap: false` means into `node` |

### Methods

| Method | Does |
|---|---|
| `scrollTo({ key, align?: 'top' \| 'bottom' \| 'auto', offset?, autoExpand? })` | Scroll to a node of a tree with a `height` (without one there is no area to scroll); `autoExpand` opens its parents, with no `onexpand`. |
| `getPath(key)` | The nodes from the root to the key, or `[]`. |
| `focus(options?)`, `blur()` | Focus the node that holds the Tab stop. |

## Behavior

**Expansion**

- **E1** A click on the switcher opens or closes a node. A leaf has none.
- **E2** `expandedKeys` is the state; `bind:expandedKeys` follows it. Unknown keys are kept.
- **E3** `defaultExpandAll`, `defaultExpandParent`, `autoExpandParent` as in the table above.
- **E4** A branch the user opens or closes (switcher, keys, drag) grows and shrinks in 200 ms; none with
  `prefers-reduced-motion`, none when the application changes `expandedKeys`, and none in a virtual tree (with `height` and
  `virtual`), where growing rows left a blank part of the view.

**Selection**

- **S1** A click on a title selects; a click on a selected one deselects.
- **S2** `multiple`: a click adds or removes.
- **S3** A node with `selectable: false` (or the whole tree) is not selected. If it is checkable, the click checks it. Without a
  checkbox it gets no hover and no pointer cursor.
- **S4** A disabled node does nothing on a click.

**Checking**

- **C1** A check goes to all descendants, stopping at a disabled node, `disableCheckbox` or `checkable: false` (that node and its
  subtree keep their state).
- **C2** A parent is checked when all children that take part are checked, partly checked when some are.
- **C3** `checkStrictly`: no passing up or down; the value is `{ checked, halfChecked }`.
- **C4** Given keys are completed for the display (a checked parent shows its children checked), also for children loaded later.
- **C5** Keys that are not in the data are kept (P6).
- **C6** The order of reported keys is the order of the tree.

**Loading**

- **L1** With `loadData`, a node with no `children` and no `isLeaf: true` can be opened.
- **L2** Opening it calls `loadData` once; the switcher shows a spinner; then the key joins `loadedKeys` and `onload` is called.
  A node that is open at mount loads at mount.
- **L3** A rejected promise closes the node; the next opening tries again. A key in `loadedKeys` is not loaded.

**Look**

- **N1** `filterTreeNode` only highlights; it opens and hides nothing.
- **N2** `showLine` draws lines, plus and minus squares and a short line (or the leaf icon) for a leaf.
- **N3** No data draws nothing and takes no Tab stop.
- **N4** A long title wraps. A title of several lines keeps the switcher and the checkbox at its first line.
- **N5** Below 400 px of window width the indent is 16 px ([narrow-screens.md](narrow-screens.md)).
- **N6** The layout mirrors in right-to-left pages.

**Markup**

- **M1** `TreeNode`s inside a tree give the same tree as `treeData`: keys, checking, loading, virtual scrolling, dragging.
- **M2** The order is the order of the markup, also after `{#each}` reorders its blocks or `{#if}` adds one in the middle.
- **M3** With a non-empty `treeData` the markup is ignored, with a warning in development (the rule of `Menu`).
- **M4** The nodes are in a server render.
- **M5** A `TreeNode` outside a tree throws in development.
- **M6** `fieldNames` does not apply; `data` of such a node holds the props of its `TreeNode`.

Every `TreeNode` is a component in memory, drawn or not: a large tree takes `treeData`.

**DirectoryTree**

- **D1** Folder (open, closed) and file icons; the node's `icon` replaces them.
- **D2** The whole row of a selected node is filled.
- **D3** `expandAction`: a folder opens on a click, on a double click, or only by its switcher.
- **D4** With `multiple`: a click selects one, Ctrl or Cmd adds or removes one, Shift selects the range of visible nodes from the
  last one clicked without Shift, without disabled and non-selectable nodes.

**Dragging**

- **G1** `draggable` in its forms; a handle icon is shown unless `icon: false`.
- **G2** The pointer's place gives before, into or after a node; a line or a frame shows it; `allowDrop` can refuse.
- **G3** A node cannot be dropped on itself or inside its own subtree.
- **G4** A closed node under the pointer opens after 800 ms (React 6.7.5, "draggable" demo, 2027-01-02: 808 to 864 ms in four runs, so the same).
- **G5** The tree does not move data: the app changes `treeData` in `ondrop`.
- **G6** The platform's drag and drop is used (the events are `DragEvent`s). Dragging by touch is not promised.
- **G7** Keyboard: on a draggable node Alt+Up and Alt+Down move it among its siblings, Alt+Right puts it into the node
  above it on the same level, Alt+Left moves it out after its parent. They call the same `allowDrop` and `ondrop`. The browser's
  own Alt+Left (back) is stopped with `preventDefault`. The tests drive keys inside the page, so **whether a browser window
  obeys it was not checked by hand**.

**Virtual scrolling**

- **V1** With `height` and `virtual`, only the rows in view are drawn; the contract is in [vlist.md](vlist.md).
- **V2** The focused node and the dragged node stay in the page when scrolled away.
- **V3** `virtual={false}` with `height`: the same scroll area with all rows.

## A11y

- **A1** The list of the nodes, inside the root, is `role="tree"`, with the consumer's `aria-label` or `aria-labelledby`;
  `aria-multiselectable` with `multiple`; `aria-disabled` when disabled. The docs and the examples always name a tree. It is
  also the scroll area of a tree with a `height` (an unnamed focusable box inside a tree is not allowed there), so it is not
  a Tab stop. The other attributes, `class` and `style` go to the root.
- **A2** Every node is a `treeitem` with `aria-level`, `aria-setsize`, `aria-posinset` (required: the nodes are not nested in the
  page, and some are not drawn).
- **A3** `aria-expanded` only on nodes that can open.
- **A4** `aria-selected` on selectable nodes; `aria-checked` (`true`, `false`, `mixed`) on checkable ones. A node with both has
  two states with two controls (Enter and Space).
- **A5** `aria-disabled` on disabled nodes; `aria-busy` while loading.
- **A6** The switcher, the checkbox drawing, lines and icons are hidden from assistive technology: a node's name is its title.
- **A7** One Tab stop (roving `tabindex`, real focus): the node focused last, else the first selected, else the first. A click
  moves it to the clicked node.
- **A8** Keys pressed inside a control in a title (a link, a button, a field) are left to that control.

| Key | Does |
|---|---|
| **K1** Down, Up | the next or the previous visible node; no wrapping |
| **K2** Right | closed: open; open: go to the first child; leaf: nothing |
| **K3** Left | open: close; else: go to the parent |
| **K4** Home, End | the first, the last visible node |
| **K5** PageUp, PageDown | one view of rows (10 without `height`) |
| **K6** Enter | selects or deselects; on a node that cannot be selected, opens or closes. DirectoryTree: the same as a click |
| **K7** Space | checks or unchecks a checkable node; else the same as selection |
| **K8** `*` | opens all siblings |
| **K9** characters | go to the next node whose title starts with them |
| **K10** Shift+Down, Shift+Up (`multiple`) | move and toggle the selection |
| **K11** Shift+Space (`multiple`) | select from the last selected node to this one |
| **K12** Ctrl+A or Cmd+A (`multiple`) | select all visible selectable nodes, or none |

A disabled tree keeps its Tab stop: it can be read and opened, not changed. Disabled nodes can be focused.

## Sizes, colors, tokens

`--ads-tree-title-height` (24px), `--ads-tree-indent` (24px; 16px below 400 px), `--ads-tree-switcher-size` (24px),
`--ads-tree-node-gap` (4px), `--ads-tree-node-radius`, `--ads-tree-node-hover-bg`, `--ads-tree-node-selected-bg`,
`--ads-tree-node-selected-color`, `--ads-tree-directory-selected-bg`, `--ads-tree-directory-selected-color`,
`--ads-tree-line-color`, `--ads-tree-filter-color`, `--ads-tree-drop-color`. Colors follow the library's light and dark sets and
`tokens-accessible.css`. In the dark theme the selected node is `#15325b`, as the selected item of `Menu`, and brighter than the
`#111a2c` of Ant Design (the maintainer, 2026-12-05): that one showed less than a hovered node (1.06 : 1 against the page,
the hover 1.23). In forced colors, selection, the drop line and the highlight use system colors.

## Scope v1.0 (CLAUDE.md section 5.4)

- **Core** (React and Vue): data and field names, expansion, selection, checking, disabled, `blockNode`, `showLine`, `showIcon`,
  `switcherIcon`, titles, `loadData`, `filterTreeNode`, virtual scrolling, `scrollTo`, dragging, events, DirectoryTree,
  `TreeNode` markup.
- **Cheap React additions:** `defaultExpandParent`, `switcherLoadingIcon`, `scrollWidth`, `classNames` and `styles`,
  `scrollTo({ autoExpand })`, `getPath`.
- **Reserved for 1.1:** a text for typeahead on a node whose title is a snippet (`searchText`);
  an announcement of a move made by keyboard; a `listItemHeight` hint.
- **Not taken, React only:** `motion` (a React runtime object; the motion is CSS); `rootStyle` (deprecated).
- **Not taken, Angular only:** `nz-tree-view` (a second component for templates of one's own), `nzTreeTemplate`
  (`titleRender` covers titles), `nzShowExpand`, `nzExpandedIcon` (`switcherIcon` covers it), `nzSearchValue`, `nzSearchFunc`,
  `nzHideUnMatched` (the app filters its data), `nzBeforeDrop` (`allowDrop` and the app's own `ondrop`), the node object and its
  methods, `getCheckedNodeList` and the like (the state is in the bound keys), `nzVirtualItemSize` and the buffers (measured).

## Dependencies

- **Whole (public components):** `Icon`, through the ready icons `CaretDownFilled`, `HolderOutlined`, `FileOutlined`,
  `FolderOutlined`, `FolderOpenOutlined`, `PlusSquareOutlined`, `MinusSquareOutlined`, `LoadingOutlined`. A new entry
  `Tree` → `Icon` in `DEPENDENCIES` of `scripts/check-architecture.mjs`.
- **Parts (`internal/`):**
  - `vlist/`, new: virtual scrolling ([vlist.md](vlist.md)), built with this component, on the same branch.
  - `tree-core/`, new, built with this component: nodes from the data, the visible rows with level and position, expansion,
    check passing, ranges, typeahead, drop places. No Svelte markup. `TreeSelect` will use it.
  - `checkbox-box/`, new, taken out of `Checkbox`: the drawn box and its states, used by `Checkbox` and `Tree`. `Checkbox` keeps
    its look and API; its tests, forced colors included, must pass unchanged.
  - `markup/`, new: components written as markup register and are ordered by their place in the page. `Menu` and `Select`
    have their own code for this; they are not touched here and can move to it later.
  - `anim/` (`motionAllowed`, ready), `semantic.ts`, `env.ts`.
- **Shared state:** none.
- **Against the plan of 2026-11-17:** `Icon` whole, the checkbox box and the markup part were not in it.
- **Packages:** none.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `tree` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Agreed decisions (2026-12-04)

- **Q1 A. Dragging** is in 1.0, with the mouse as in React and with the keys of G7. Dragging by touch is not promised.
- **Q2 B. Nodes can be written as markup** (`TreeNode`) as well as given as `treeData`.
- **Q3 A. Enter selects**; the arrows open and close. React differs: there Enter opens a parent, so a keyboard user cannot
  select one in a checkable tree.
- **P1 to P9** below are accepted; P9 (`manual pending` for the screen reader) included.

## Accepted proposals

- **P1** One `$bindable` prop for each state, no `defaultExpandedKeys`, `defaultSelectedKeys`, `defaultCheckedKeys` (the rule of
  the library). `defaultExpandAll` and `defaultExpandParent` stay: they are options, not values.
- **P2** The export names `Tree` and `DirectoryTree`.
- **P3** Keys by the WAI-ARIA pattern: no wrapping (React wraps), typeahead, `*`, multi-selection keys, PageUp and PageDown.
- **P4** The ARIA of A1 to A6, richer than any of the three.
- **P5** A disabled tree stays reachable by keyboard and can be opened (React removes its Tab stop).
- **P6** Checked keys that are not in the data are kept (React drops them), as `CheckboxGroup` keeps unknown values: a tree loaded
  on demand keeps its saved checks.
- **P7** The native scrollbar in virtual mode (React draws its own).
- **P8** No data: no Tab stop (React keeps an empty one).
- **P9** Screen reader: no Orca test before 1.0; the matrix says `manual pending`.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/TreeKeyboard.test.ts` |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | n/a | no text input; keys pressed during a composition are ignored by typeahead anyway |
| Touch | test | `e2e/tree.spec.ts` |
| Browsers | test | `e2e/tree.spec.ts` |
| Browser floor | test | `npm run test:floor` |
| Screen reader | manual pending | not checked with a screen reader |

## Список тестов

Every item E1 to E4, S1 to S4, C1 to C6, L1 to L3, N1 to N6, M1 to M6, D1 to D4, G1 to G7, V1 to V3, A1 to A8, K1 to K12,
every prop,
callback and method has at least one test named after it; `tree-core` has unit tests of its own; the states that move or resize
rows are measured in the browser.

## The page on the documentation site

Demos: basic; controlled; checkable and `checkStrictly`; disabled; icons and switcher; lines; block node; custom titles; search;
async loading; virtual with `scrollTo`; dragging; nodes as markup; DirectoryTree; semantic parts. A table of the API, in en, ru and zh.

## Implementation notes (2026-12-04)

Tests: `tests/treeCore.test.ts`, `tests/Tree.test.ts`, `TreeKeyboard`, `TreeDrag`, `TreeMarkup`, `TreeDirectory`, `TreeA11y`,
`TreeServer`, `tests/docs/tree-page.test.ts`; `e2e/tree.spec.ts` (three engines, lab `e2e/fixtures/TreeLab.svelte`), the Tree
block of `e2e/forced-colors.spec.ts`, checks in `scripts/floor/smoke.cjs`, `Tree page` in `docs/e2e/site.spec.ts`.

Found while building, and fixed:

- An effect that runs before the page is updated first runs before the markup: it read the nodes before the `TreeNode`s had
  registered, so `defaultExpandAll` opened nothing in a markup tree.
- A row that leaves with a motion is not told about new data: what the motion needs is read from the element.
- A node put elsewhere in the page (new data, a move by keys) lost the focus; it gets it back.
- Firefox drew no focus ring after a click followed by an arrow; focus moved by a key asks for the ring.
- In a `DirectoryTree` the hover covered the fill of a selected row.
- In the virtual list a row on its way out is not measured.

Found by going through every example on a phone, a tablet and a desktop (390, 768, 1440 px; three engines), and fixed:

- A node dropped by the pointer into a leaf or a closed node vanished from sight: now the node that takes it opens (G5).
- In Firefox a drop could land on the wrapper of a row and be lost: `dragenter` is now cancelled over a node that may take
  it, and the drop is taken by the whole tree.
- In Firefox the scroll area of a virtual tree was a second Tab stop.
- Opening a branch of a virtual tree left a blank part of the view while the rows grew (no motion there now).
- The box of a node now takes a press from 4 px around it; quick taps do not zoom the page.

Not checked: a real screen reader; a real phone (touch dragging in particular); how a browser window treats Alt+Left;
mutation testing was not run. The browser floor runs on GitHub (job `floor`), not locally.

## Исходник, консультации

Not read.

## Implementation notes (2026-12-24): the three views check

- **A long text as an `icon`** takes at most 40 % of the row, the title keeps room.
- **`DirectoryTree` in forced colors**: the node with the focus has an outline; its color alone said it before, and forced colors take
  it away.
- **Left as it is:** a tree deeper than about 12 levels is wider than a phone; an app that has one gives it a scrolling box.
