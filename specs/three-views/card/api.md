# Three views: Card, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `title` | api | `basic`, `long` |  |
| `extra` | api | `basic`, `long` |  |
| `cover` | api | `cover` |  |
| `actions` | api | `meta`, `actions`, `columns` |  |
| `children` | api | `basic`, `simple` |  |
| `size` | api | `basic` |  |
| `type` | api | `inner` |  |
| `variant` | api | `variant` |  |
| `hoverable` | api | `hoverable` |  |
| `loading` | api | `loading` |  |
| `tabList` | api | `tabs` |  |
| `activeTabKey` | api | `tabs` |  |
| `tabBarExtraContent` | api | `tab-props` |  |
| `tabProps` | api | `tab-props` |  |
| `ontabchange` | api | not visual | a callback, its call is written under the example tabs |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class name: the look of it belongs to the page |
| `style` | api | not visual | inline style: the look of it belongs to the page |
| `native attributes` | api | not visual | attributes go to the element as they are, no look of their own |
| `hoverable` | grid | `cells` |  |
| `children` | grid | `cells` |  |
| `class` | grid | not visual | a class name: the look of it belongs to the page |
| `style` | grid | not visual | inline style: the look of it belongs to the page |
| `native attributes` | grid | not visual | attributes go to the element as they are, no look of their own |
| `avatar` | meta | `meta` |  |
| `title` | meta | `cover` |  |
| `description` | meta | `cover` |  |
| `classNames` | meta | `semantic` |  |
| `styles` | meta | `semantic` |  |
| `class` | meta | not visual | a class name: the look of it belongs to the page |
| `style` | meta | not visual | inline style: the look of it belongs to the page |
| `native attributes` | meta | not visual | attributes go to the element as they are, no look of their own |
