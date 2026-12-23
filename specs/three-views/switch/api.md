# Three views: Switch, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `checked` | api | `basic`, `disabled`, `text` |  |
| `onchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `onclick` | api | not visual | a call to the application; what it is given is held by the tests |
| `disabled` | api | `disabled` |  |
| `loading` | api | `loading` |  |
| `size` | api | `text`, `sizes`, `loading` |  |
| `checkedChildren` | api | `text` |  |
| `unCheckedChildren` | api | `text` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | `semantic` |  |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
