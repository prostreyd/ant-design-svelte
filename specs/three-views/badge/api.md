# Three views: Badge, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `count` | api | `basic`, `overflow`, `dynamic` |  |
| `overflowCount` | api | `overflow` |  |
| `showZero` | api | `basic`, `standalone` |  |
| `dot` | api | `dot`, `dynamic` |  |
| `status` | api | `status` |  |
| `text` | api | `status`, `colorful` |  |
| `color` | api | `standalone`, `colorful` |  |
| `size` | api | `size` |  |
| `offset` | api | `offset` |  |
| `title` | api | `dot`, `link`, `status` |  |
| `children` | api | `basic`, `link` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `colorful`, `semantic` |  |
| `class` | api | not visual | a class name on the root, checked by the unit tests |
| `style` | api | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | api | not visual | attributes passed to the root, checked by the unit tests |
| `text` | ribbon | `ribbon` |  |
| `color` | ribbon | `ribbon`, `semantic` |  |
| `placement` | ribbon | `ribbon` |  |
| `children` | ribbon | `ribbon` |  |
| `classNames` | ribbon | not visual | class names on the parts, checked by the unit tests |
| `styles` | ribbon | `semantic` |  |
| `class` | ribbon | not visual | a class name on the root, checked by the unit tests |
| `style` | ribbon | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | ribbon | not visual | attributes passed to the root, checked by the unit tests |
