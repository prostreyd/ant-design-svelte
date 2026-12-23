# Three views: Checkbox, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `checked` | api | `basic`, `disabled`, `controlled` |  |
| `indeterminate` | api | `disabled`, `check-all` |  |
| `disabled` | api | `disabled`, `group`, `layout` |  |
| `value` | api | not visual | what the field sends in a form, draws nothing |
| `name` | api | not visual | the name of the field in a form, draws nothing |
| `children` | api | `basic`, `layout` |  |
| `onchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | `layout`, `semantic` |  |
| `title` | api | `group`, `labels` |  |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
| `value` | group | `check-all`, `group`, `layout` |  |
| `options` | group | `check-all`, `group`, `semantic` |  |
| `children` | group | `layout` |  |
| `disabled` | group | `disabled`, `group`, `layout` |  |
| `name` | group | not visual | the name of the field in a form, draws nothing |
| `onchange` | group | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | group | `semantic` |  |
| `styles` | group | `semantic` |  |
| `class` | group | not visual | a class of the application, put on the element |
| `style` | group | `layout`, `semantic` |  |
| `native attributes` | group | not visual | attributes of the element itself, given by the application |
