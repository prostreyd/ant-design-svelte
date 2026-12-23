# Three views: Notification, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `title` | option | `basic`, `types`, `placement` |  |
| `description` | option | `basic`, `types`, `placement` |  |
| `actions` | option | `actions` |  |
| `icon` | option | `icon`, `styling` |  |
| `duration` | option | `placement`, `duration`, `update` |  |
| `key` | option | not visual | names the entry, draws nothing by itself |
| `placement` | option | `placement`, `host` |  |
| `closable` | option | `close` |  |
| `closeIcon` | option | `close` |  |
| `showProgress` | option | `progress`, `styling` |  |
| `pauseOnHover` | option | `progress`, `pause` |  |
| `role` | option | `count`, `events`, `container` |  |
| `class` | option | not visual | a class of the application, put on the element |
| `style` | option | `icon`, `styling` |  |
| `classNames` | option | `styling` |  |
| `styles` | option | `styling` |  |
| `props` | option | `styling`, `container` |  |
| `onclick` | option | not visual | a call to the application; what it is given is held by the tests |
| `onclose` | option | not visual | a call to the application; what it is given is held by the tests |
| `top` | setting | `placement` |  |
| `bottom` | setting | `placement`, `host` |  |
| `placement` | setting | `placement`, `host` |  |
| `duration` | setting | `placement`, `duration`, `update` |  |
| `maxCount` | setting | `count` |  |
| `container` | setting | `container` |  |
| `closable` | setting | `close` |  |
| `closeIcon` | setting | `close` |  |
| `showProgress` | setting | `progress`, `styling` |  |
| `pauseOnHover` | setting | `progress`, `pause` |  |
| `labels` | setting | not visual | names that a screen reader says, not drawn |
| `classNames` | setting | `styling` |  |
| `styles` | setting | `styling` |  |
| `stack` | setting | `stack` |  |
