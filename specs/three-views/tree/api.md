# Three views: Tree, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `treeData` | api | `basic`, `controlled`, `checkable` |  |
| `fieldNames` | api | not visual | in no example; its scenarios draw it: `v-field-names`, `v-field-names-wrong`, `v-field-names-live` |
| `expandedKeys` | api | `basic`, `controlled`, `block` |  |
| `selectedKeys` | api | `controlled`, `icons`, `block` |  |
| `checkedKeys` | api | `controlled`, `checkable` |  |
| `loadedKeys` | api | `async` |  |
| `defaultExpandAll` | api | `checkable`, `disabled`, `icons` |  |
| `defaultExpandParent` | api | not visual | in no example; its scenarios draw it: `v-parent`, `v-parent-off`, `v-parent-live` |
| `autoExpandParent` | api | `search` |  |
| `selectable` | api | `disabled` |  |
| `multiple` | api | `controlled`, `directory` |  |
| `checkable` | api | `basic`, `controlled`, `checkable` |  |
| `checkStrictly` | api | `checkable` |  |
| `disabled` | api | `disabled`, `markup` |  |
| `blockNode` | api | `block`, `drag` |  |
| `showLine` | api | `lines` |  |
| `showIcon` | api | `icons` |  |
| `icon` | api | `icons` |  |
| `switcherIcon` | api | `icons` |  |
| `switcherLoadingIcon` | api | `async` |  |
| `titleRender` | api | `title` |  |
| `loadData` | api | `async` |  |
| `filterTreeNode` | api | `search` |  |
| `height` | api | `virtual` |  |
| `virtual` | api | `virtual` |  |
| `scrollWidth` | api | not visual | in no example; its scenarios draw it: `v-scroll-width`, `v-scroll-width-wrong`, `v-scroll-width-live` |
| `draggable` | api | `drag` |  |
| `allowDrop` | api | `drag` |  |
| `children` | api | `basic`, `controlled`, `checkable` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | not visual | a class, a style or an attribute of the application, put on the element |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `onexpand` | api | not visual | a call to the application; what it is given is held by the tests |
| `onselect` | api | not visual | a call to the application; what it is given is held by the tests |
| `oncheck` | api | not visual | a call to the application; what it is given is held by the tests |
| `onload` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondoubleclick` | api | not visual | a call to the application; what it is given is held by the tests |
| `onrightclick` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondragstart` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondragenter` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondragover` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondragleave` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondragend` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondrop` | api | not visual | a call to the application; what it is given is held by the tests |
| `native attributes` | api | not visual | a class, a style or an attribute of the application, put on the element |
| `expandAction` | directory | `directory` |  |
| `key` | node | not visual | names the entry, draws nothing by itself |
| `title` | node | `basic`, `controlled`, `checkable` |  |
| `children` | node | `basic`, `controlled`, `checkable` |  |
| `disabled` | node | `disabled`, `markup` |  |
| `disableCheckbox` | node | `disabled` |  |
| `checkable` | node | `basic`, `controlled`, `checkable` |  |
| `selectable` | node | `disabled` |  |
| `isLeaf` | node | `async` |  |
| `icon` | node | `icons` |  |
| `switcherIcon` | node | `icons` |  |
| `class, style` | node | not visual | a class, a style or an attribute of the application, put on the element |
