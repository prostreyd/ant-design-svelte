# Three views: Modal, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `open` | prop | `basic`, `async`, `footer` |  |
| `title` | prop | `basic`, `async`, `footer` |  |
| `children` | prop | `basic`, `long`, `select` |  |
| `footer` | prop | `footer` |  |
| `okText` | prop | `buttons`, `static`, `update` |  |
| `cancelText` | prop | `buttons`, `static` |  |
| `okType` | prop | `buttons` |  |
| `okButtonProps` | prop | `buttons` |  |
| `cancelButtonProps` | prop | `buttons` |  |
| `confirmLoading` | prop | `async` |  |
| `onok` | prop | not visual | a call to the application; what it is given is held by the tests |
| `closeOnOk` | prop | `async`, `footer`, `mask` |  |
| `oncancel` | prop | not visual | a call to the application; what it is given is held by the tests |
| `closable` | prop | `mask`, `title` |  |
| `closeIcon` | prop | `title` |  |
| `mask` | prop | `mask` |  |
| `keyboard` | prop | `mask` |  |
| `centered` | prop | `position` |  |
| `width` | prop | `footer`, `position`, `styling` |  |
| `zIndex` | prop | `position` |  |
| `container` | prop | `container` |  |
| `destroyOnHidden` | prop | `destroy` |  |
| `forceRender` | prop | `destroy` |  |
| `focusable` | prop | `focusable` |  |
| `scrollLock` | prop | `long` |  |
| `zoomFromClick` | prop | `position`, `static` |  |
| `modalRender` | prop | `render` |  |
| `class` | prop | not visual | a class of the application, put on the element |
| `style` | prop | `footer`, `position`, `styling` |  |
| `wrapClassName` | prop | not visual | a class of the application, put on the element |
| `classNames` | prop | `styling` |  |
| `styles` | prop | `styling` |  |
| `onafteropenchange` | prop | not visual | a call to the application; what it is given is held by the tests |
| `onafterclose` | prop | not visual | a call to the application; what it is given is held by the tests |
