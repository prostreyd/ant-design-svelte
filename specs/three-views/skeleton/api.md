# Three views: Skeleton, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `loading` | api | `loading`, `list` |  |
| `active` | api | `active`, `loading` |  |
| `avatar` | api | `avatar`, `list` |  |
| `title` | api | `basic`, `lines` |  |
| `paragraph` | api | `basic`, `avatar`, `lines` |  |
| `round` | api | `lines` |  |
| `children` | api | `loading`, `list` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class name on the root, checked by the unit tests |
| `style` | api | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | api | not visual | attributes passed to the root, checked by the unit tests |
| `active` | avatar | `shapes` |  |
| `size` | avatar | `shapes` |  |
| `shape` | avatar | `shapes` |  |
| `class` | avatar | not visual | a class name on the root, checked by the unit tests |
| `style` | avatar | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | avatar | not visual | attributes passed to the root, checked by the unit tests |
| `active` | button | `shapes` |  |
| `size` | button | `shapes` |  |
| `shape` | button | `shapes` |  |
| `block` | button | `shapes` |  |
| `class` | button | not visual | a class name on the root, checked by the unit tests |
| `style` | button | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | button | not visual | attributes passed to the root, checked by the unit tests |
| `active` | image | `node` |  |
| `class` | image | not visual | a class name on the root, checked by the unit tests |
| `style` | image | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | image | not visual | attributes passed to the root, checked by the unit tests |
| `active` | input | `shapes` |  |
| `size` | input | `shapes` |  |
| `block` | input | `shapes` |  |
| `class` | input | not visual | a class name on the root, checked by the unit tests |
| `style` | input | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | input | not visual | attributes passed to the root, checked by the unit tests |
| `active` | node | `node` |  |
| `children` | node | `node` |  |
| `class` | node | not visual | a class name on the root, checked by the unit tests |
| `style` | node | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | node | not visual | attributes passed to the root, checked by the unit tests |
