# Three views: Tabs, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `items` | api | `items`, `size` |  |
| `children` | api | `basic`, `icon` |  |
| `activeKey` | api | `items`, `many`, `guard` |  |
| `type` | api | `card`, `editable` |  |
| `size` | api | `size`, `card` |  |
| `tabPlacement` | api | `placement` |  |
| `centered` | api | `centered` |  |
| `tabBarGutter` | api | `bar` |  |
| `tabBarStyle` | api | `bar` |  |
| `tabBarExtraContent` | api | `extra` |  |
| `animated` | api | `panels` |  |
| `indicator` | api | `indicator` |  |
| `hideAdd` | api | `icons` |  |
| `addIcon` | api | `icons` |  |
| `removeIcon` | api | `icons` |  |
| `destroyOnHidden` | api | `panels` |  |
| `more` | api | `more` |  |
| `renderTabBar` | api | `bar` |  |
| `locale` | api | not visual | names of the buttons for a screen reader, checked by the unit tests |
| `onchange` | api | not visual | a callback, checked by the unit tests |
| `onedit` | api | not visual | a callback, checked by the unit tests and used in the example of adding and closing |
| `ontabclick` | api | not visual | a callback, checked by the unit tests |
| `ontabscroll` | api | not visual | a callback, checked by the browser tests |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class name on one element, checked by the unit tests |
| `style` | api | not visual | an inline style on one element, checked by the unit tests |
| `native attributes` | api | not visual | attributes passed to the root, checked by the unit tests |
| `key` | pane | `basic` |  |
| `label` | pane | `basic`, `items` |  |
| `icon` | pane | `icon` |  |
| `children` | pane | `basic` |  |
| `disabled` | pane | `items` |  |
| `closable` | pane | `editable` |  |
| `closeIcon` | pane | `icons` |  |
| `forceRender` | pane | not visual | a hidden panel, checked by the unit tests and its own scenarios |
| `destroyOnHidden` | pane | `panels` |  |
| `class` | pane | not visual | a class name on one element, checked by the unit tests |
| `style` | pane | not visual | an inline style on one element, checked by the unit tests |
