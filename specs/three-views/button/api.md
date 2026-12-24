# Three views: Button, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `type` | api | `types`, `sizes`, `shape` |  |
| `color` | api | `colors` |  |
| `variant` | api | `colors` |  |
| `size` | api | `sizes` |  |
| `shape` | api | `shape`, `icons` |  |
| `disabled` | api | `disabled` |  |
| `loading` | api | `loading` |  |
| `danger` | api | `danger`, `ghost` |  |
| `ghost` | api | `ghost` |  |
| `block` | api | `block` |  |
| `href` | api | `disabled`, `link`, `native` |  |
| `target / rel / download` | api | not visual | attributes of the element itself, given by the application |
| `htmlType` | api | `native` |  |
| `form / name / value` | api | not visual | attributes of the element itself, given by the application |
| `icon` | api | `shape`, `icons` |  |
| `iconPlacement` | api | `icons` |  |
| `children` | api | `types` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | not visual | an inline style of the application, put on the root |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
| `onclick` | api | not visual | a call to the application; what it is given is held by the tests |
