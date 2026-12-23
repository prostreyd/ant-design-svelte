# Three views: Typography, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `type` | api | `text`, `link`, `editable` |  |
| `disabled` | api | `text`, `link` |  |
| `code` | api | `basic`, `text` |  |
| `mark` | api | `basic`, `text` |  |
| `underline` | api | `text` |  |
| `delete` | api | `text` |  |
| `strong` | api | `basic`, `text` |  |
| `italic` | api | `text` |  |
| `keyboard` | api | `basic`, `text` |  |
| `content` | api | `copyable`, `editable`, `actions` |  |
| `copyable` | api | `link`, `copyable`, `actions` |  |
| `editable` | api | `editable`, `actions`, `semantic` |  |
| `editing` | api | `editable` |  |
| `ellipsis` | api | `ellipsis`, `expandable`, `controlled` |  |
| `expanded` | api | `expandable`, `controlled` |  |
| `actions` | api | `actions`, `semantic` |  |
| `shimmer` | api | `shimmer` |  |
| `children` | api | `basic`, `html` |  |
| `onclick` | api | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | `semantic` |  |
| `level` | api | `basic`, `title` |  |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
| `text` | copyable | `copyable`, `actions`, `semantic` |  |
| `oncopy` | copyable | not visual | a call to the application; what it is given is held by the tests |
| `icon` | copyable | `editable` |  |
| `tooltips` | copyable | `copyable` |  |
| `tabIndex` | copyable | `copyable` |  |
| `text` | editable | `copyable`, `actions`, `semantic` |  |
| `maxLength` | editable | `editable` |  |
| `autoSize` | editable | `editable` |  |
| `icon` | editable | `editable` |  |
| `tooltip` | editable | `editable`, `ellipsis` |  |
| `enterIcon` | editable | `editable` |  |
| `triggerType` | editable | `editable` |  |
| `tabIndex` | editable | `editable` |  |
| `onstart` | editable | not visual | a call to the application; what it is given is held by the tests |
| `onchange` | editable | not visual | a call to the application; what it is given is held by the tests |
| `onend` | editable | not visual | a call to the application; what it is given is held by the tests |
| `oncancel` | editable | not visual | a call to the application; what it is given is held by the tests |
| `rows` | ellipsis | `ellipsis`, `expandable`, `controlled` |  |
| `expandable` | ellipsis | `expandable`, `controlled`, `suffix` |  |
| `suffix` | ellipsis | `suffix` |  |
| `symbol` | ellipsis | `expandable` |  |
| `tooltip` | ellipsis | `editable`, `ellipsis` |  |
| `onexpand` | ellipsis | not visual | a call to the application; what it is given is held by the tests |
| `onellipsis` | ellipsis | not visual | a call to the application; what it is given is held by the tests |
