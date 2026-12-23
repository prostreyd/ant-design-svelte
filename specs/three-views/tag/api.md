# Three views: Tag, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `color` | api | `basic`, `colorful`, `status` |  |
| `variant` | api | `colorful`, `status`, `disabled` |  |
| `icon` | api | `semantic` |  |
| `closable` | api | `basic`, `add-remove`, `icon` |  |
| `closeIcon` | api | `icon` |  |
| `onclose` | api | not visual | a call to the application; what it is given is held by the tests |
| `disabled` | api | `group`, `disabled` |  |
| `href` | api | `basic`, `disabled` |  |
| `target` | api | `basic` |  |
| `children` | api | `basic`, `checkable`, `long` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | `add-remove` |  |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
| `checked` | checkable | `checkable`, `disabled` |  |
| `onchange` | checkable | not visual | a call to the application; what it is given is held by the tests |
| `icon` | checkable | `semantic` |  |
| `disabled` | checkable | `group`, `disabled` |  |
| `children` | checkable | `checkable` |  |
| `class` | checkable | not visual | a class of the application, put on the element |
| `style` | checkable | `add-remove` |  |
| `native attributes` | checkable | not visual | attributes of the element itself, given by the application |
| `options` | group | `group` |  |
| `value` | group | `add-remove`, `group` |  |
| `multiple` | group | `group` |  |
| `disabled` | group | `group`, `disabled` |  |
| `onchange` | group | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | group | `semantic` |  |
| `styles` | group | `semantic` |  |
| `class` | group | not visual | a class of the application, put on the element |
| `style` | group | `add-remove` |  |
| `native attributes` | group | not visual | attributes of the element itself, given by the application |
