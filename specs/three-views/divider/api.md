# Three views: Divider, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with ``:
look at the example, then remove the ``. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `orientation` | api | `vertical` |  |
| `vertical` | api | `vertical`, `variant` |  |
| `titlePlacement` | api | `title`, `plain`, `heading` |  |
| `plain` | api | `plain` |  |
| `dashed` | api | `horizontal` |  |
| `variant` | api | `variant` |  |
| `size` | api | `size` |  |
| `children` | api | `title`, `plain`, `heading`, `variant` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class name on the root, checked by the unit tests |
| `style` | api | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | api | not visual | attributes passed to the root, checked by the unit tests |
