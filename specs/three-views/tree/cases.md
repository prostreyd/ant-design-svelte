# Three views: Tree, scenarios

The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to
break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as
`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has
2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has
1 typical and 2 edge scenarios with 2 different attacks, one of them its own: it covers no other property. There a
text, a color and a number get the attacks of their kind (KINDS). `Covers` names what a scenario checks: `basic` (an
example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in
`steps.mjs`; `npm run three-views:cases` runs them in the ten views, makes a sheet of pictures per scenario, to be
looked at, and writes `ok` and the line of runs at the end. `Result` is `ok` or the number of a fault described under
"Found" of `blocks.md`; no fault found is a fine result.

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `treeData` (api), `expandedKeys` (api), `checkable` (api), `title` (node), `children` (node) | Look at the example | every title beside its marks, nothing cut | ok |
| basic-2 | typical | `basic`, `treeData` (api), `expandedKeys` (api), `checkable` (api), `title` (node), `children` (node) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `treeData` (api), `expandedKeys` (api), `checkable` (api), `title` (node), `children` (node) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| basic-7 | edge [double-click, rapid, mid-animation] | `basic` | Every arrow pressed three times at once | no error, no row over another | ok |
| controlled-1 | typical | `controlled`, `expandedKeys` (api), `selectedKeys` (api), `checkedKeys` (api), `multiple` (api) | Look at the example | every title beside its marks, nothing cut | ok |
| controlled-2 | typical | `controlled`, `expandedKeys` (api), `selectedKeys` (api), `checkedKeys` (api), `multiple` (api) | Use the example as it is meant | it does what it says | ok |
| controlled-3 | middle | `controlled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| controlled-4 | edge [rtl] | `controlled`, `expandedKeys` (api), `selectedKeys` (api), `checkedKeys` (api), `multiple` (api) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| controlled-5 | edge [forced-colors, keyboard-only, tab-back] | `controlled` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| controlled-6 | edge [zoom-200, large-font] | `controlled` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| controlled-7 | edge [double-click, rapid, mid-animation] | `controlled` | Every arrow pressed three times at once | no error, no row over another | ok |
| checkable-1 | typical | `checkable`, `checkStrictly` (api), `checkedKeys` (api), `checkable` (api), `defaultExpandAll` (api) | Look at the example | every title beside its marks, nothing cut | ok |
| checkable-2 | typical | `checkable`, `checkStrictly` (api), `checkedKeys` (api), `checkable` (api), `defaultExpandAll` (api) | Use the example as it is meant | it does what it says | ok |
| checkable-3 | middle | `checkable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| checkable-4 | edge [rtl] | `checkable`, `checkStrictly` (api), `checkedKeys` (api), `checkable` (api), `defaultExpandAll` (api) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| checkable-5 | edge [forced-colors, keyboard-only, tab-back] | `checkable` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| checkable-6 | edge [zoom-200, large-font] | `checkable` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| checkable-7 | edge [double-click, rapid, mid-animation] | `checkable` | Every arrow pressed three times at once | no error, no row over another | ok |
| disabled-1 | typical | `disabled`, `disabled` (api), `disabled` (node), `disableCheckbox` (node), `checkable` (node), `selectable` (node) | Look at the example | every title beside its marks, nothing cut | ok |
| disabled-2 | typical | `disabled`, `disabled` (api), `disabled` (node), `disableCheckbox` (node), `checkable` (node), `selectable` (node) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api), `disabled` (node), `disableCheckbox` (node), `checkable` (node), `selectable` (node) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| disabled-7 | edge [double-click, rapid, mid-animation] | `disabled` | Every arrow pressed three times at once | no error, no row over another | ok |
| icons-1 | typical | `icons`, `showIcon` (api), `icon` (api), `switcherIcon` (api), `icon` (node), `switcherIcon` (node) | Look at the example | every title beside its marks, nothing cut | ok |
| icons-2 | typical | `icons`, `showIcon` (api), `icon` (api), `switcherIcon` (api), `icon` (node), `switcherIcon` (node) | Use the example as it is meant | it does what it says | ok |
| icons-3 | middle | `icons` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| icons-4 | edge [rtl] | `icons`, `showIcon` (api), `icon` (api), `switcherIcon` (api), `icon` (node), `switcherIcon` (node) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| icons-5 | edge [forced-colors, keyboard-only, tab-back] | `icons` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| icons-6 | edge [zoom-200, large-font] | `icons` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| icons-7 | edge [double-click, rapid, mid-animation] | `icons` | Every arrow pressed three times at once | no error, no row over another | ok |
| lines-1 | typical | `lines`, `showLine` (api) | Look at the example | every title beside its marks, nothing cut | ok |
| lines-2 | typical | `lines`, `showLine` (api) | Use the example as it is meant | it does what it says | ok |
| lines-3 | middle | `lines` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| lines-4 | edge [rtl] | `lines`, `showLine` (api) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| lines-5 | edge [forced-colors, keyboard-only, tab-back] | `lines` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| lines-6 | edge [zoom-200, large-font] | `lines` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| lines-7 | edge [double-click, rapid, mid-animation] | `lines` | Every arrow pressed three times at once | no error, no row over another | ok |
| block-1 | typical | `block`, `blockNode` (api) | Look at the example | every title beside its marks, nothing cut | ok |
| block-2 | typical | `block`, `blockNode` (api) | Use the example as it is meant | it does what it says | ok |
| block-3 | middle | `block` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| block-4 | edge [rtl] | `block`, `blockNode` (api) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| block-5 | edge [forced-colors, keyboard-only, tab-back] | `block` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| block-6 | edge [zoom-200, large-font] | `block` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| block-7 | edge [double-click, rapid, mid-animation] | `block` | Every arrow pressed three times at once | no error, no row over another | ok |
| title-1 | typical | `title`, `titleRender` (api) | Look at the example | every title beside its marks, nothing cut | ok |
| title-2 | typical | `title`, `titleRender` (api) | Use the example as it is meant | it does what it says | ok |
| title-3 | middle | `title` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| title-4 | edge [rtl] | `title`, `titleRender` (api) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| title-5 | edge [forced-colors, keyboard-only, tab-back] | `title` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| title-6 | edge [zoom-200, large-font] | `title` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| title-7 | edge [double-click, rapid, mid-animation] | `title` | Every arrow pressed three times at once | no error, no row over another | ok |
| search-1 | typical | `search`, `filterTreeNode` (api), `autoExpandParent` (api), `scrollTo` (method) | Look at the example | every title beside its marks, nothing cut | ok |
| search-2 | typical | `search`, `filterTreeNode` (api), `autoExpandParent` (api), `scrollTo` (method) | Use the example as it is meant | it does what it says | ok |
| search-3 | middle | `search` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| search-4 | edge [rtl] | `search`, `filterTreeNode` (api), `autoExpandParent` (api), `scrollTo` (method) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| search-5 | edge [forced-colors, keyboard-only, tab-back] | `search` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| search-6 | edge [zoom-200, large-font] | `search` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| search-7 | edge [double-click, rapid, mid-animation] | `search` | Every arrow pressed three times at once | no error, no row over another | ok |
| async-1 | typical | `async`, `loadData` (api), `loadedKeys` (api), `switcherLoadingIcon` (api), `isLeaf` (node) | Look at the example | every title beside its marks, nothing cut | ok |
| async-2 | typical | `async`, `loadData` (api), `loadedKeys` (api), `switcherLoadingIcon` (api), `isLeaf` (node) | Use the example as it is meant | it does what it says | ok |
| async-3 | middle | `async` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| async-4 | edge [rtl] | `async`, `loadData` (api), `loadedKeys` (api), `switcherLoadingIcon` (api), `isLeaf` (node) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| async-5 | edge [forced-colors, keyboard-only, tab-back] | `async` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| async-6 | edge [zoom-200, large-font] | `async` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| async-7 | edge [double-click, rapid, mid-animation] | `async` | Every arrow pressed three times at once | no error, no row over another | ok |
| virtual-1 | typical | `virtual`, `height` (api), `virtual` (api), `scrollTo` (method) | Look at the example | every title beside its marks, nothing cut | ok |
| virtual-2 | typical | `virtual`, `height` (api), `virtual` (api), `scrollTo` (method) | Use the example as it is meant | it does what it says | ok |
| virtual-3 | middle | `virtual` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| virtual-4 | edge [rtl] | `virtual`, `height` (api), `virtual` (api), `scrollTo` (method) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| virtual-5 | edge [forced-colors, keyboard-only, tab-back] | `virtual` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| virtual-6 | edge [zoom-200, large-font] | `virtual` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| virtual-7 | edge [double-click, rapid, mid-animation] | `virtual` | Every arrow pressed three times at once | no error, no row over another | ok |
| drag-1 | typical | `drag`, `draggable` (api), `allowDrop` (api) | Look at the example | every title beside its marks, nothing cut | ok |
| drag-2 | typical | `drag`, `draggable` (api), `allowDrop` (api) | Use the example as it is meant | it does what it says | ok |
| drag-3 | middle | `drag` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| drag-4 | edge [rtl] | `drag`, `draggable` (api), `allowDrop` (api) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| drag-5 | edge [forced-colors, keyboard-only, tab-back] | `drag` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| drag-6 | edge [zoom-200, large-font] | `drag` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| drag-7 | edge [double-click, rapid, mid-animation] | `drag` | Every arrow pressed three times at once | no error, no row over another | ok |
| markup-1 | typical | `markup`, `title` (node), `disabled` (node) | Look at the example | every title beside its marks, nothing cut | ok |
| markup-2 | typical | `markup`, `title` (node), `disabled` (node) | Use the example as it is meant | it does what it says | ok |
| markup-3 | middle | `markup` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| markup-4 | edge [rtl] | `markup`, `title` (node), `disabled` (node) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| markup-5 | edge [forced-colors, keyboard-only, tab-back] | `markup` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| markup-6 | edge [zoom-200, large-font] | `markup` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| markup-7 | edge [double-click, rapid, mid-animation] | `markup` | Every arrow pressed three times at once | no error, no row over another | ok |
| directory-1 | typical | `directory`, `expandAction` (directory) | Look at the example | every title beside its marks, nothing cut | ok |
| directory-2 | typical | `directory`, `expandAction` (directory) | Use the example as it is meant | it does what it says | ok |
| directory-3 | middle | `directory` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| directory-4 | edge [rtl] | `directory`, `expandAction` (directory) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| directory-5 | edge [forced-colors, keyboard-only, tab-back] | `directory` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| directory-6 | edge [zoom-200, large-font] | `directory` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| directory-7 | edge [double-click, rapid, mid-animation] | `directory` | Every arrow pressed three times at once | no error, no row over another | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | every title beside its marks, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The page in `dir="rtl"`, used | the levels go to the left, the closed arrows look to the left | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Forced colors: Tab into the tree, the arrows, Space, back | one stop, an outline at each node | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | the titles wrap in the tree | ok |
| semantic-7 | edge [double-click, rapid, mid-animation] | `semantic` | Every arrow pressed three times at once | no error, no row over another | ok |
| v-data-texts | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `title` (node) | An empty title, spaces, a sentence, a word of 80 letters, Hebrew, an emoji, two levels deep | the long ones wrap in the tree | ok |
| v-data-title-live | edge [live-change] | `title` (node) | Changed | the new title | ok |
| v-data-none | edge [no-items, one-item] | `treeData` (api) | No nodes, one node | no error | ok |
| v-data-live | edge [live-change, many-items] | `treeData` (api) | Two hundred nodes in place of three while one has focus | no error | ok |
| v-data-deep | edge [many-items, long-item] | `children` (node) | Eight levels, all open | every title can be read | ok |
| v-children-none | edge [no-items, live-change] | `children` (node) | An empty list, then a child | the arrow comes | ok |
| v-field-names | typical | `fieldNames` (api) | Other names of the fields | the titles are drawn | ok |
| v-field-names-wrong | edge [wrong-value, empty] | `fieldNames` (api) | A field that is not there | rows without a title, no error | ok |
| v-field-names-live | edge [live-change] | `fieldNames` (api) | Changed | the other field | ok |
| v-expanded | edge [wrong-value, rapid, mid-animation] | `expandedKeys` (api) | Unknown keys; switched five times quickly | it ends closed, no gap is left | ok |
| v-selected | edge [wrong-value, live-change] | `selectedKeys` (api) | Unknown keys, two keys without `multiple`, changed | no error | ok |
| v-checked | edge [wrong-value, live-change] | `checkedKeys` (api) | Unknown keys, an object without `checkStrictly`, changed | no error | ok |
| v-loaded | edge [live-change, wrong-value] | `loadedKeys` (api) | A node said to be loaded | nothing is loaded again | ok |
| v-all | edge [live-change, many-items] | `defaultExpandAll` (api) | Switched later; with 300 nodes | only the first value counts | ok |
| v-parent | typical | `defaultExpandParent` (api), `autoExpandParent` (api) | A deep key open from the start | its parents are open | ok |
| v-parent-off | edge [wrong-value] | `defaultExpandParent` (api) | `false` | the parents stay closed | ok |
| v-parent-live | edge [live-change] | `defaultExpandParent` (api) | Switched later | nothing moves | ok |
| v-auto-parent | edge [live-change, rapid] | `autoExpandParent` (api) | Switched while a deep key is open | the parents open | ok |
| v-selectable | typical | `selectable` (api) | `false`, a press | nothing is selected, a press opens nothing | ok |
| v-selectable-live | edge [live-change] | `selectable` (api) | Switched off with a node selected | no error | ok |
| v-selectable-keys | edge [keyboard-only, double-click] | `selectable` (api) | `false` with Enter and Space | nothing is selected | ok |
| v-multiple | edge [live-change, double-click] | `multiple` (api) | Two nodes, one pressed twice, then `false` | one is left after the next press | ok |
| v-checkable | edge [live-change, rapid] | `checkable` (api) | Switched three times | the titles move aside by the box | ok |
| v-strict | edge [live-change] | `checkStrictly` (api) | Switched with a check | no error | ok |
| v-disabled | edge [live-change, keyboard-only, disabled-mix] | `disabled` (api) | Switched on while a node has focus, then keys | the focus stays, nothing changes | ok |
| v-block | edge [long-text, live-change] | `blockNode` (api) | A long title, switched | the row keeps to the tree | ok |
| v-line | edge [long-text, live-change] | `showLine` (api) | With titles of several lines, switched | the lines have no gaps | ok |
| v-line-none | edge [wrong-value, no-items] | `showLine` (api) | `{}`, `{ showLeafIcon: false }` | no error | ok |
| v-show-icon | edge [live-change, no-items] | `showIcon` (api) | With no icon given, switched | an empty place at most | ok |
| v-icon | edge [long-text, long-item] | `icon` (api) | A sentence as the icon | it is cut, the title keeps room | ok |
| v-icon-node | edge [long-text, long-item] | `icon` (node) | A sentence and a picture of 100 px as the icon of a node | they are cut, the title keeps room | ok |
| v-switcher | edge [long-text, long-item] | `switcherIcon` (api) | A word as the arrow | the title is not under it | ok |
| v-switcher-node | edge [long-text, no-items] | `switcherIcon` (node) | A word, nothing | the title is not under it | ok |
| v-loading-icon | edge [long-text, mid-animation] | `switcherLoadingIcon` (api) | A text while a node loads | the row keeps its height | ok |
| v-title-render | edge [long-text, long-item, no-items] | `titleRender` (api) | Several parts with a long word; nothing | they wrap in the tree | ok |
| v-load | edge [rapid, double-click] | `loadData` (api) | The arrow pressed twice; a request that fails | one request, the arrow can be pressed again | ok |
| v-filter | edge [live-change, many-items] | `filterTreeNode` (api) | Every node, then none | the marks go | ok |
| v-height | edge [zero, negative, huge, wrong-value] | `height` (api) | 0, -5, 100000 and not a number | the nodes can be seen | ok |
| v-height-live | edge [live-change, many-items] | `height` (api) | From 100 to 300 after a scroll | the rows fill it | ok |
| v-virtual | edge [live-change, many-items] | `virtual` (api) | `false` with 500 rows, then on | the rows are the same | ok |
| v-scroll-width | typical | `scrollWidth` (api) | A width of 600 in a narrow place | the tree scrolls sideways, the page does not | ok |
| v-scroll-width-wrong | edge [zero, negative, huge, wrong-value] | `scrollWidth` (api) | 0, -5, 100000, not a number | the page does not scroll | ok |
| v-scroll-width-live | edge [live-change] | `scrollWidth` (api) | Taken away | the titles wrap again | ok |
| v-drag | edge [long-text, live-change] | `draggable` (api) | Long titles with the handle, switched | the handle is beside the first line | ok |
| v-allow | edge [keyboard-only, wrong-value] | `allowDrop` (api) | Never allowed, moved by keys | nothing is moved | ok |
| v-class-names | edge [empty, wrong-value] | `classNames` (api) | Empty names, an unknown part | no error | ok |
| v-styles | edge [large-font, long-text] | `styles` (api) | Letters of 28 px in a title | the marks stay at the first line, nothing is over another row | ok |
| v-node-disabled | edge [live-change, disabled-mix] | `disabled` (node) | A parent disabled, its child not | the child works | ok |
| v-node-box | edge [disabled-mix, live-change] | `disableCheckbox` (node) | In every row but one, then none | a press on the box does nothing | ok |
| v-node-checkable | edge [live-change] | `checkable` (node) | `false`, then not | the box comes | ok |
| v-node-selectable | edge [live-change, double-click] | `selectable` (node) | `false`, pressed twice | not selected | ok |
| v-node-leaf | edge [wrong-value, live-change] | `isLeaf` (node) | `true` with children, `false` without | no error | ok |
| v-directory | edge [live-change, double-click, long-text] | `expandAction` (directory) | A long name, a double press with `click`, then `doubleClick` | open and closed again, then open | ok |
| m-scroll | edge [wrong-value, rapid] | `scrollTo` (method) | An unknown key, the last of 500, three times | the last is seen | ok |
| m-focus | typical | `focus` (method), `blur` (method), `getPath` (method) | Each called | the focus is on a node, the path is right | ok |
| m-focus-none | edge [no-items] | `focus` (method) | A tree with no nodes | no error | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | A disabled tree | no error | ok |
| m-blur | edge [no-items] | `blur` (method) | With no focus in the tree | no error | ok |
| m-blur-focus | edge [keyboard-only] | `blur` (method) | After a node took focus | the outline goes | ok |
| v-markup | typical | `children` (api) | Two nodes written as markup, one inside the other | both are drawn | ok |
| v-markup-live | edge [live-change, rapid] | `children` (api) | A node comes and goes five times | the tree follows | ok |
| v-markup-long | edge [long-text, no-spaces, no-items] | `children` (api) | A sentence, a word of 80 letters, a tree with nothing inside | the titles wrap in the tree | ok |
| v-title-numbers | edge [zero, negative, huge] | `title` (node) | 0, -5 and 1000000 as titles | each is drawn | ok |

<!-- three-views runs: basic-1=bf5384a4f16e basic-2=6739f12c2bcc basic-3=444f26001d4c basic-4=cfd465c7d7da basic-5=d13ba487d68c basic-6=16de88aec9f8 basic-7=29319ced9acd controlled-1=d65b576ee1ae controlled-2=72d3490d11ce controlled-3=7582b927a0e7 controlled-4=6992ccf35a76 controlled-5=542411e8eef4 controlled-6=af4de8d5a72e controlled-7=3b63453e87be checkable-1=586d07229710 checkable-2=b9c04683b66e checkable-3=56a3dfbbdb4e checkable-4=56e2b769f5b7 checkable-5=421fbcbd5471 checkable-6=885c09b4598e checkable-7=1cf47f05cd1c disabled-1=4f5a199751cf disabled-2=5c8567b79c7c disabled-3=7bd9378f63ef disabled-4=219249d65193 disabled-5=5e1cc4f0dc40 disabled-6=39c7211f231b disabled-7=0426b0ccfb52 icons-1=8799157e3153 icons-2=4a7838d0c038 icons-3=c324edade158 icons-4=f489951f4923 icons-5=dd3ff0e41c8e icons-6=52e477f6c4bc icons-7=065e10a93df9 lines-1=e1b56a489914 lines-2=9b2bb1606c0a lines-3=14844321ba51 lines-4=d57bbffb6cc5 lines-5=19fdf70e1cb9 lines-6=5630d77000dd lines-7=298533eb57e8 block-1=83dc6832bf90 block-2=c0a3b6c983ee block-3=a0e9407526a1 block-4=87637aad374d block-5=51265f3a26e7 block-6=2d3f48a0a506 block-7=c8bc276a199f title-1=428ccd4cf383 title-2=ea664d79f51c title-3=f538a5349eec title-4=7ee2ba18b9cb title-5=f5284b405d2b title-6=d2a45884d24b title-7=394c2cb3a510 search-1=4708b01fe4ed search-2=1377614e67a6 search-3=9312b5d6ec29 search-4=e28f7931ed86 search-5=d71efdb3064a search-6=25b56d14e37a search-7=ee064cbf4766 async-1=58d43eb39fbb async-2=af9e7d170895 async-3=07d70171bf4d async-4=591243ad63bf async-5=d539ff58998b async-6=aeca3d8e15b4 async-7=eb1cd994d5eb virtual-1=2a6f3a9a5b4c virtual-2=00ea32f26348 virtual-3=b939f9867a84 virtual-4=f92e71c19e49 virtual-5=322415fc9dad virtual-6=4000f4fda348 virtual-7=ce8b0fd757e6 drag-1=5b3992cb40ef drag-2=323219500cf9 drag-3=1cbe5837d9a4 drag-4=2a7a35246d85 drag-5=68879f4c57c8 drag-6=efabe9e4f556 drag-7=25321972f7e3 markup-1=afd98da6ac3a markup-2=c94b2948d388 markup-3=4757d4e26dfc markup-4=f36fb8feb4d7 markup-5=dfe0c213b3b2 markup-6=75cc3f10132d markup-7=8f5d043a774f directory-1=373624d62f87 directory-2=84642cfcc435 directory-3=a3e0cecfc9d6 directory-4=468e3d533588 directory-5=acee383807d9 directory-6=2a88ec3dc6f9 directory-7=bd410e6e04da semantic-1=ba699c46a2f8 semantic-2=3107df8b6d45 semantic-3=e43b42049928 semantic-4=a6dd777e0ab0 semantic-5=cc2e827749bb semantic-6=e85b579fef96 semantic-7=6157f0ef1219 v-data-texts=8531b4889958 v-data-title-live=9e7536707b58 v-data-none=d251f26ecb29 v-data-live=c95b50c2107c v-data-deep=393fc0c4fd75 v-children-none=bd0c58bc2c1d v-field-names=3b61eef5f093 v-field-names-wrong=cdccde880ebc v-field-names-live=3edb1d8d2289 v-expanded=173130feef5d v-selected=d3ed76f5d222 v-checked=e0edcef8d8d4 v-loaded=05cdf50415ee v-all=ce5a03470145 v-parent=09674fd2f94f v-parent-off=dc89aaaf3e3e v-parent-live=1801bfce6ab5 v-auto-parent=7d5031bd47ca v-selectable=f5ba936b344b v-selectable-live=bb2885f884cd v-selectable-keys=f491ac7a1e5a v-multiple=aa8943d544d7 v-checkable=af591dc6d457 v-strict=0719dba1881b v-disabled=9cb38cb2f9c7 v-block=480364ad201a v-line=747951bd55b9 v-line-none=deec03f65db6 v-show-icon=f40a11f70ea7 v-icon=0817593bb0dc v-icon-node=dbaf79668f02 v-switcher=5de948e0bb8f v-switcher-node=0226175c4da8 v-loading-icon=cf2976309060 v-title-render=0692f3ff54ba v-load=1bfb86615e1a v-filter=319f17be05cb v-height=31ffea0b0c3a v-height-live=1f5bb572acd9 v-virtual=932fca395b38 v-scroll-width=1d85234bdc3d v-scroll-width-wrong=df9478d8c0f9 v-scroll-width-live=c7b959eadb86 v-drag=190d6ecfc684 v-allow=b5b0dddf75af v-class-names=900c5a4e9874 v-styles=1c289b56b876 v-node-disabled=a35eb0d3f3d5 v-node-box=62d828bef7f8 v-node-checkable=4c2c5e032918 v-node-selectable=4d552b56885c v-node-leaf=5454dffc5db0 v-directory=9245951c4da6 m-scroll=a176426cb9ea m-focus=bdfe649d87a9 m-focus-none=4406926cb466 m-focus-disabled=980a3363bbff m-blur=6a8049065b2c m-blur-focus=e405a7115cb1 v-markup=b7f2866bae2b v-markup-live=f58540c10fc4 v-markup-long=4057ce48635a v-title-numbers=c0bdfefb5613 -->
