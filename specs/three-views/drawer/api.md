# Three views: Drawer, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `open` | prop | `basic`, `placement`, `size` |  |
| `title` | prop | `basic`, `placement`, `size` |  |
| `extra` | prop | `header`, `long-field` |  |
| `children` | prop | `basic`, `select`, `long`, `long-field` |  |
| `footer` | prop | `footer`, `form`, `styling` |  |
| `placement` | prop | `placement`, `header`, `nested` |  |
| `size` | prop | `size`, `header`, `form` |  |
| `closable` | prop | `header`, `mask` |  |
| `closeIcon` | prop | `header` |  |
| `mask` | prop | `mask`, `styling` |  |
| `keyboard` | prop | `mask` |  |
| `push` | prop | `nested` |  |
| `zIndex` | prop | `styling` |  |
| `container` | prop | `container` |  |
| `destroyOnHidden` | prop | `destroy` |  |
| `forceRender` | prop | `destroy` |  |
| `focusable` | prop | `focusable` |  |
| `resizable` | prop | `resizable` |  |
| `maxSize` | prop | `resizable` |  |
| `minSize` | prop | `resizable` |  |
| `drawerRender` | prop | `render` |  |
| `class` | prop | not visual | a class of the application, put on the element |
| `style` | prop | `styling`, `select` |  |
| `rootClassName` | prop | not visual | a class of the application, put on the element |
| `rootStyle` | prop | `styling` |  |
| `classNames` | prop | `styling` |  |
| `styles` | prop | `styling` |  |
| `onclose` | prop | not visual | a call to the application; what it is given is held by the tests |
| `onafteropenchange` | prop | not visual | a call to the application; what it is given is held by the tests |
