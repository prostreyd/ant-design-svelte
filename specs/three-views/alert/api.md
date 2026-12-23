# Three views: Alert, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `type` | api | `types`, `description`, `icon` |  |
| `title` | api | `types`, `description`, `icon` |  |
| `description` | api | `description`, `icon`, `action` |  |
| `showIcon` | api | `types`, `description`, `icon` |  |
| `icon` | api | `icon`, `semantic` |  |
| `action` | api | `action` |  |
| `banner` | api | `banner` |  |
| `variant` | api | `variant`, `global` |  |
| `closable` | api | `closable`, `close-button`, `global` |  |
| `onclose` | api | `closable` |  |
| `onafterclose` | api | `closable` |  |
| `labels` | api | `speech` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class name on the root, checked by the unit tests |
| `style` | api | not visual | an inline style on the root, checked by the unit tests |
| `native attributes` | api | not visual | attributes passed to the root, checked by the unit tests |
| `title` | boundary | `error-boundary` |  |
| `description` | boundary | `error-boundary` |  |
| `onerror` | boundary | `error-boundary` |  |
| `children` | boundary | `error-boundary` |  |
| `closeIcon` | closable | `close-button` |  |
| `disabled` | closable | `close-button` |  |
| `aria-label` | closable | not visual | the accessible name of the button, checked by the unit tests |
