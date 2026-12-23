# Three views: Message, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `type` | option | not visual | names the entry, draws nothing by itself |
| `content` | option | `update`, `content`, `icon` |  |
| `duration` | option | `update`, `content`, `closable` |  |
| `icon` | option | `icon`, `styling` |  |
| `key` | option | not visual | names the entry, draws nothing by itself |
| `pauseOnHover` | option | `pause` |  |
| `closable` | option | `styling`, `pause`, `closable` |  |
| `class` | option | not visual | a class of the application, put on the element |
| `style` | option | `styling` |  |
| `classNames` | option | `styling` |  |
| `styles` | option | `styling` |  |
| `onclick` | option | not visual | a call to the application; what it is given is held by the tests |
| `onclose` | option | not visual | a call to the application; what it is given is held by the tests |
| `top` | setting | `top`, `host` |  |
| `duration` | setting | `update`, `content`, `closable` |  |
| `maxCount` | setting | `count` |  |
| `container` | setting | `container` |  |
| `closable` | setting | `styling`, `pause`, `closable` |  |
| `labels` | setting | not visual | names that a screen reader says, not drawn |
| `classNames` | setting | `styling` |  |
| `styles` | setting | `styling` |  |
| `stack` | setting | `stack` |  |
