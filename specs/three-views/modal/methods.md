# Three views: Modal, methods

Every method and function of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Method | Table | Seen in | Note |
| --- | --- | --- | --- |
| `title` | func | `basic`, `async`, `footer` |  |
| `content` | func | `static`, `await`, `promise` |  |
| `icon` | func | `static` |  |
| `okCancel` | func | `static` |  |
| `footer` | func | `footer` |  |
| `okText` | func | `buttons`, `static`, `update` |  |
| `cancelText` | func | `buttons`, `static` |  |
| `okType` | func | `buttons` |  |
| `okButtonProps` | func | `buttons` |  |
| `cancelButtonProps` | func | `buttons` |  |
| `onok` | func | not visual | a call to the application; what it is given is held by the tests |
| `oncancel` | func | not visual | a call to the application; what it is given is held by the tests |
| `closable` | func | `mask`, `title` |  |
| `closeIcon` | func | `title` |  |
| `mask` | func | `mask` |  |
| `keyboard` | func | `mask` |  |
| `centered` | func | `position` |  |
| `width` | func | `footer`, `position`, `styling` |  |
| `zIndex` | func | `position` |  |
| `container` | func | `container` |  |
| `focusable` | func | `focusable` |  |
| `scrollLock` | func | `long` |  |
| `zoomFromClick` | func | `position`, `static` |  |
| `class` | func | not visual | a class of the application, put on the element |
| `style` | func | `footer`, `position`, `styling` |  |
| `wrapClassName` | func | not visual | a class of the application, put on the element |
| `classNames` | func | `styling` |  |
| `styles` | func | `styling` |  |
| `onafteropenchange` | func | not visual | a call to the application; what it is given is held by the tests |
| `onafterclose` | func | not visual | a call to the application; what it is given is held by the tests |
| `modal.confirm(options)` | method | `static`, `await` |  |
| `modal.info(options) · success · warning · error` | method | `static` |  |
| `modal.destroyAll()` | method | `update` |  |
| `handle.destroy()` | method | `update` |  |
| `handle.update(patch)` | method | `update` |  |
| `handle.then · await handle` | method | `await` |  |
| `&lt;ModalHost /&gt;` | method | `host` |  |
