# Three views: Modal, scenarios

The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to
break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as
`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has
2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has
1 typical and 2 edge scenarios with 2 different attacks, one of them its own: it covers no other property. There a
text, a color and a number get the attacks of their kind (KINDS). `Covers` names what a scenario checks: `basic` (an
example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in
`steps.mjs`; `npm run three-views:cases` runs them in the ten views, makes a sheet of pictures per scenario, to be
looked at, and writes `ok` and the line of runs at the end. `Result` is `ok` or the number of a fault described under
"Found" of `blocks.md`; no fault found is a fine result.

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `open` (prop), `title` (prop), `children` (prop), `onok` (prop), `oncancel` (prop), `onafterclose` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| basic-2 | typical | `basic`, `open` (prop), `title` (prop), `children` (prop), `onok` (prop), `oncancel` (prop), `onafterclose` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| basic-3 | middle | `basic` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `open` (prop), `title` (prop), `children` (prop), `onok` (prop), `oncancel` (prop), `onafterclose` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| async-1 | typical | `async`, `confirmLoading` (prop), `closeOnOk` (prop), `onok` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| async-2 | typical | `async`, `confirmLoading` (prop), `closeOnOk` (prop), `onok` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| async-3 | middle | `async` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| async-4 | edge [rtl] | `async`, `confirmLoading` (prop), `closeOnOk` (prop), `onok` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| async-5 | edge [forced-colors, keyboard-only, tab-back] | `async` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| async-6 | edge [zoom-200, large-font] | `async` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| async-7 | edge [double-click, rapid] | `async` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| footer-1 | typical | `footer`, `footer` (prop), `width` (prop), `style` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| footer-2 | typical | `footer`, `footer` (prop), `width` (prop), `style` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| footer-3 | middle | `footer` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| footer-4 | edge [rtl] | `footer`, `footer` (prop), `width` (prop), `style` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| footer-5 | edge [forced-colors, keyboard-only, tab-back] | `footer` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| footer-6 | edge [zoom-200, large-font] | `footer` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| footer-7 | edge [double-click, rapid] | `footer` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| buttons-1 | typical | `buttons`, `okText` (prop), `cancelText` (prop), `okType` (prop), `okButtonProps` (prop), `cancelButtonProps` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| buttons-2 | typical | `buttons`, `okText` (prop), `cancelText` (prop), `okType` (prop), `okButtonProps` (prop), `cancelButtonProps` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| buttons-3 | middle | `buttons` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| buttons-4 | edge [rtl] | `buttons`, `okText` (prop), `cancelText` (prop), `okType` (prop), `okButtonProps` (prop), `cancelButtonProps` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| buttons-5 | edge [forced-colors, keyboard-only, tab-back] | `buttons` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| buttons-6 | edge [zoom-200, large-font] | `buttons` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| buttons-7 | edge [double-click, rapid] | `buttons` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| mask-1 | typical | `mask`, `mask` (prop), `keyboard` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| mask-2 | typical | `mask`, `mask` (prop), `keyboard` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| mask-3 | middle | `mask` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| mask-4 | edge [rtl] | `mask`, `mask` (prop), `keyboard` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| mask-5 | edge [forced-colors, keyboard-only, tab-back] | `mask` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| mask-6 | edge [zoom-200, large-font] | `mask` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| mask-7 | edge [double-click, rapid] | `mask` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| position-1 | typical | `position`, `centered` (prop), `width` (prop), `zIndex` (prop), `style` (prop), `zoomFromClick` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| position-2 | typical | `position`, `centered` (prop), `width` (prop), `zIndex` (prop), `style` (prop), `zoomFromClick` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| position-3 | middle | `position` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| position-4 | edge [rtl] | `position`, `centered` (prop), `width` (prop), `zIndex` (prop), `style` (prop), `zoomFromClick` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| position-5 | edge [forced-colors, keyboard-only, tab-back] | `position` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| position-6 | edge [zoom-200, large-font] | `position` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| position-7 | edge [double-click, rapid] | `position` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| title-1 | typical | `title`, `title` (prop), `closable` (prop), `closeIcon` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| title-2 | typical | `title`, `title` (prop), `closable` (prop), `closeIcon` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| title-3 | middle | `title` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| title-4 | edge [rtl] | `title`, `title` (prop), `closable` (prop), `closeIcon` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| title-5 | edge [forced-colors, keyboard-only, tab-back] | `title` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| title-6 | edge [zoom-200, large-font] | `title` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| title-7 | edge [double-click, rapid] | `title` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| long-1 | typical | `long`, `scrollLock` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| long-2 | typical | `long`, `scrollLock` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| long-3 | middle | `long` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| long-4 | edge [rtl] | `long`, `scrollLock` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| long-5 | edge [forced-colors, keyboard-only, tab-back] | `long` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| long-6 | edge [zoom-200, large-font] | `long` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| long-7 | edge [double-click, rapid] | `long` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| nested-1 | typical | `nested`, `open` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| nested-2 | typical | `nested`, `open` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| nested-3 | middle | `nested` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| nested-4 | edge [rtl] | `nested`, `open` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| nested-5 | edge [forced-colors, keyboard-only, tab-back] | `nested` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| nested-6 | edge [zoom-200, large-font] | `nested` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| nested-7 | edge [double-click, rapid] | `nested` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| destroy-1 | typical | `destroy`, `destroyOnHidden` (prop), `forceRender` (prop), `onafteropenchange` (prop), `onafterclose` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| destroy-2 | typical | `destroy`, `destroyOnHidden` (prop), `forceRender` (prop), `onafteropenchange` (prop), `onafterclose` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| destroy-3 | middle | `destroy` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| destroy-4 | edge [rtl] | `destroy`, `destroyOnHidden` (prop), `forceRender` (prop), `onafteropenchange` (prop), `onafterclose` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| destroy-5 | edge [forced-colors, keyboard-only, tab-back] | `destroy` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| destroy-6 | edge [zoom-200, large-font] | `destroy` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| destroy-7 | edge [double-click, rapid] | `destroy` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| container-1 | typical | `container`, `container` (prop), `onafteropenchange` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| container-2 | typical | `container`, `container` (prop), `onafteropenchange` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| container-3 | middle | `container` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| container-4 | edge [rtl] | `container`, `container` (prop), `onafteropenchange` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| container-5 | edge [forced-colors, keyboard-only, tab-back] | `container` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| container-6 | edge [zoom-200, large-font] | `container` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| container-7 | edge [double-click, rapid] | `container` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| styling-1 | typical | `styling`, `width` (prop), `style` (prop), `class` (prop), `wrapClassName` (prop), `classNames` (prop), `styles` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| styling-2 | typical | `styling`, `width` (prop), `style` (prop), `class` (prop), `wrapClassName` (prop), `classNames` (prop), `styles` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| styling-3 | middle | `styling` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| styling-4 | edge [rtl] | `styling`, `width` (prop), `style` (prop), `class` (prop), `wrapClassName` (prop), `classNames` (prop), `styles` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| styling-5 | edge [forced-colors, keyboard-only, tab-back] | `styling` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| styling-6 | edge [zoom-200, large-font] | `styling` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| styling-7 | edge [double-click, rapid] | `styling` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| focusable-1 | typical | `focusable`, `focusable` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| focusable-2 | typical | `focusable`, `focusable` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| focusable-3 | middle | `focusable` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| focusable-4 | edge [rtl] | `focusable`, `focusable` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| focusable-5 | edge [forced-colors, keyboard-only, tab-back] | `focusable` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| focusable-6 | edge [zoom-200, large-font] | `focusable` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| focusable-7 | edge [double-click, rapid] | `focusable` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| render-1 | typical | `render`, `modalRender` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| render-2 | typical | `render`, `modalRender` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| render-3 | middle | `render` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| render-4 | edge [rtl] | `render`, `modalRender` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| render-5 | edge [forced-colors, keyboard-only, tab-back] | `render` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| render-6 | edge [zoom-200, large-font] | `render` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| render-7 | edge [double-click, rapid] | `render` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| select-1 | typical | `select`, `children` (prop) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| select-2 | typical | `select`, `children` (prop) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| select-3 | middle | `select` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| select-4 | edge [rtl] | `select`, `children` (prop) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| select-5 | edge [forced-colors, keyboard-only, tab-back] | `select` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| select-6 | edge [zoom-200, large-font] | `select` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| select-7 | edge [double-click, rapid] | `select` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| static-1 | typical | `static`, `title` (func), `content` (func), `icon` (func), `okCancel` (func), `okText` (func), `cancelText` (func), `zoomFromClick` (func), `modal.confirm(options)` (method), `modal.info(options) · success · warning · error` (method) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| static-2 | typical | `static`, `title` (func), `content` (func), `icon` (func), `okCancel` (func), `okText` (func), `cancelText` (func), `zoomFromClick` (func), `modal.confirm(options)` (method), `modal.info(options) · success · warning · error` (method) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| static-3 | middle | `static` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| static-4 | edge [rtl] | `static`, `title` (func), `content` (func), `icon` (func), `okCancel` (func), `okText` (func), `cancelText` (func), `zoomFromClick` (func), `modal.confirm(options)` (method), `modal.info(options) · success · warning · error` (method) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| static-5 | edge [forced-colors, keyboard-only, tab-back] | `static` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| static-6 | edge [zoom-200, large-font] | `static` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| static-7 | edge [double-click, rapid] | `static` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| await-1 | typical | `await`, `handle.then · await handle` (method) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| await-2 | typical | `await`, `handle.then · await handle` (method) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| await-3 | middle | `await` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| await-4 | edge [rtl] | `await`, `handle.then · await handle` (method) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| await-5 | edge [forced-colors, keyboard-only, tab-back] | `await` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| await-6 | edge [zoom-200, large-font] | `await` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| await-7 | edge [double-click, rapid] | `await` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| promise-1 | typical | `promise`, `onok` (func), `oncancel` (func) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| promise-2 | typical | `promise`, `onok` (func), `oncancel` (func) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| promise-3 | middle | `promise` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| promise-4 | edge [rtl] | `promise`, `onok` (func), `oncancel` (func) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| promise-5 | edge [forced-colors, keyboard-only, tab-back] | `promise` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| promise-6 | edge [zoom-200, large-font] | `promise` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| promise-7 | edge [double-click, rapid] | `promise` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| update-1 | typical | `update`, `modal.destroyAll()` (method), `handle.destroy()` (method), `handle.update(patch)` (method) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| update-2 | typical | `update`, `modal.destroyAll()` (method), `handle.destroy()` (method), `handle.update(patch)` (method) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| update-3 | middle | `update` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| update-4 | edge [rtl] | `update`, `modal.destroyAll()` (method), `handle.destroy()` (method), `handle.update(patch)` (method) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| update-5 | edge [forced-colors, keyboard-only, tab-back] | `update` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| update-6 | edge [zoom-200, large-font] | `update` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| update-7 | edge [double-click, rapid] | `update` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| host-1 | typical | `host`, `&lt;ModalHost /&gt;` (method) | Open the first dialog of the example | it is on the screen, nothing is cut or overlapping | ok |
| host-2 | typical | `host`, `&lt;ModalHost /&gt;` (method) | Use the example as it is meant, every dialog of it | each opens, does what it says and closes | ok |
| host-3 | middle | `host` | Change the theme of the site with the dialog open | the card, the texts and the mask take the colors of the other theme | ok |
| host-4 | edge [rtl] | `host`, `&lt;ModalHost /&gt;` (method) | The page in `dir="rtl"`, used | the close button and the footer change sides, nothing is cut | ok |
| host-5 | edge [forced-colors, keyboard-only, tab-back] | `host` | Open by Enter in forced colors, Tab through the dialog and back, Escape | the focus stays inside with an outline, comes back to the button | ok |
| host-6 | edge [zoom-200, large-font] | `host` | Zoom of 200 % (half of the window, 320 by 450 px at least), used | the dialog scrolls in its layer, nothing is cut | ok |
| host-7 | edge [double-click, rapid] | `host` | Opened by a double press, closed by a double Escape, five times | one dialog, no error, the page scrolls again | ok |
| p-title-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `title` (prop) | An empty title, spaces, a sentence, Hebrew, a word of 90 letters, with the close button | the title wraps in the card and does not run under the close button | ok |
| f-title-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `title` (func) | An empty title, spaces, a sentence, Hebrew, a word of 90 letters, with the close button, by a call | the title wraps in the card and does not run under the close button | ok |
| p-title-live | edge [live-change, change-while-open] | `title` (prop) | From a short to a long one while the dialog is open | it wraps | ok |
| f-title-live | edge [live-change, change-while-open] | `title` (func) | From a short to a long one while the dialog is open, by a call | it wraps | ok |
| p-children-none | edge [no-items] | `children` (prop) | Nothing inside | a title and the buttons | ok |
| p-children-long | edge [long-text, no-spaces, long-item] | `children` (prop) | A word of 90 letters and a picture of 900 px with `max-width`, a field | the word wraps in the card | ok |
| p-children-wide | edge [long-item, many-items] | `children` (prop) | A block of 900 px (a table, a code) | it can be reached: the card scrolls or the block is not lost | ok |
| f-content-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `content` (func) | An empty text, spaces, a sentence, Hebrew, a word | it wraps beside the icon | ok |
| f-content-only | edge [no-items, long-text] | `content` (func) | A text with no title and the close button | the text does not run under the button | ok |
| p-footer-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `footer` (prop) | An empty text, spaces, a sentence, Hebrew, a word | it wraps in the card | ok |
| f-footer-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `footer` (func) | An empty text, spaces, a sentence, Hebrew, a word, by a call | it wraps in the card | ok |
| p-footer-live | edge [live-change] | `footer` (prop) | From the buttons to none | the card gets lower | ok |
| f-footer-live | edge [live-change] | `footer` (func) | From the buttons to none, by a call | the card gets lower | ok |
| p-okText-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `okText` (prop) | An empty text, spaces, a sentence, Hebrew, a word | the button stays in the card and has a name | ok |
| f-okText-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `okText` (func) | An empty text, spaces, a sentence, Hebrew, a word, by a call | the button stays in the card and has a name | ok |
| p-okText-live | edge [live-change] | `okText` (prop) | Changed while the dialog is open | the new text | ok |
| f-okText-live | edge [live-change] | `okText` (func) | Changed while the dialog is open, by a call | the new text | ok |
| p-cancelText-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `cancelText` (prop) | An empty text, spaces, a sentence, Hebrew, a word | the button stays in the card and has a name | ok |
| f-cancelText-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `cancelText` (func) | An empty text, spaces, a sentence, Hebrew, a word, by a call | the button stays in the card and has a name | ok |
| p-cancelText-live | edge [live-change] | `cancelText` (prop) | Changed while the dialog is open | the new text | ok |
| f-cancelText-live | edge [live-change] | `cancelText` (func) | Changed while the dialog is open, by a call | the new text | ok |
| f-icon-texts | edge [empty, only-spaces, long-text, rtl, no-spaces] | `icon` (func) | An empty text, spaces, a sentence, Hebrew, a word | the icon takes a part of the line, the text keeps room | ok |
| f-icon-off | edge [wrong-value, live-change] | `icon` (func) | `false`, then the usual one | the text moves to the start and back | ok |
| p-width | edge [zero, negative, huge, wrong-value] | `width` (prop) | 100000, not a number, a text that is no length, -5 and 0 | the card is on the screen and can be read | ok |
| f-width | edge [zero, negative, huge, wrong-value] | `width` (func) | 100000, not a number, a text that is no length, -5 and 0, by a call | the card is on the screen and can be read | ok |
| p-width-live | edge [live-change] | `width` (prop) | From 300 to `90%` | the card follows | ok |
| f-width-live | edge [live-change] | `width` (func) | From 300 to `90%`, by a call | the card follows | ok |
| p-z-index | edge [zero, negative, huge, wrong-value] | `zIndex` (prop) | 0, 2147483647, not a number and -1 | the dialog is above the page | ok |
| f-z-index | edge [zero, negative, huge, wrong-value] | `zIndex` (func) | 0, 2147483647, not a number and -1, by a call | the dialog is above the page | ok |
| p-z-index-live | edge [live-change] | `zIndex` (prop) | From 1000 to 5000 | no jump | ok |
| f-z-index-live | edge [live-change] | `zIndex` (func) | From 1000 to 5000, by a call | no jump | ok |
| p-open | edge [rapid, live-change] | `open` (prop) | Switched seven times | it ends closed, then opens | ok |
| p-open-gone | edge [change-while-open] | `open` (prop) | Taken out of the page while open | the page scrolls again | ok |
| p-ok-type | edge [wrong-value, empty] | `okType` (prop) | An unknown type, an empty one, `dashed`, `text` | a button in the footer | ok |
| f-ok-type | edge [wrong-value, empty] | `okType` (func) | An unknown type, an empty one, `dashed`, `text`, by a call | a button in the footer | ok |
| p-ok-type-live | edge [live-change] | `okType` (prop) | Changed | the card keeps its size | ok |
| f-ok-type-live | edge [live-change] | `okType` (func) | Changed, by a call | the card keeps its size | ok |
| p-ok-props | edge [long-item, disabled-mix] | `okButtonProps` (prop) | Disabled, `block`, large, loading | both buttons stay in the card | ok |
| f-ok-props | edge [long-item, disabled-mix] | `okButtonProps` (func) | Disabled, `block`, large, loading, by a call | both buttons stay in the card | ok |
| p-ok-props-live | edge [live-change] | `okButtonProps` (prop) | Disabled while it has focus | no error, the focus stays in the dialog | ok |
| f-ok-props-live | edge [live-change] | `okButtonProps` (func) | Disabled while it has focus, by a call | no error, the focus stays in the dialog | ok |
| p-cancel-props | edge [long-item, disabled-mix] | `cancelButtonProps` (prop) | Disabled, `block`, large, loading | both buttons stay in the card | ok |
| f-cancel-props | edge [long-item, disabled-mix] | `cancelButtonProps` (func) | Disabled, `block`, large, loading, by a call | both buttons stay in the card | ok |
| p-cancel-props-live | edge [live-change] | `cancelButtonProps` (prop) | Disabled while it has focus | no error, the focus stays in the dialog | ok |
| f-cancel-props-live | edge [live-change] | `cancelButtonProps` (func) | Disabled while it has focus, by a call | no error, the focus stays in the dialog | ok |
| p-loading | edge [rapid, live-change] | `confirmLoading` (prop) | Switched five times | it ends loading, the footer keeps its height | ok |
| p-close-on-ok | edge [double-click, rapid] | `closeOnOk` (prop) | OK pressed twice at once, `onok` rejects | the dialog stays and can be closed | ok |
| f-ok-cancel | edge [live-change] | `okCancel` (func) | `true` for a dialog of one button, then `false` | Cancel goes | ok |
| f-ok-cancel-off | edge [wrong-value] | `okCancel` (func) | `false` for confirm | one button | ok |
| p-closable | edge [wrong-value, disabled-mix, empty] | `closable` (prop) | An empty name, a disabled button, a long icon | the button has a name and stays in its corner | ok |
| f-closable | edge [wrong-value, disabled-mix, empty] | `closable` (func) | An empty name, a disabled button, a long icon, by a call | the button has a name and stays in its corner | ok |
| p-closable-live | edge [live-change] | `closable` (prop) | Switched off while the button has focus | the focus stays in the dialog | ok |
| f-closable-live | edge [live-change] | `closable` (func) | Switched off while the button has focus, by a call | the focus stays in the dialog | ok |
| p-close-icon | edge [long-text, long-item] | `closeIcon` (prop) | The word "Close the dialog" as the icon | the text does not run over the title | ok |
| f-close-icon | edge [long-text, long-item] | `closeIcon` (func) | The word "Close the dialog" as the icon, by a call | the text does not run over the title | ok |
| p-close-icon-none | edge [no-items] | `closeIcon` (prop) | A snippet that draws nothing | the button keeps its size and its name | ok |
| f-close-icon-none | edge [no-items] | `closeIcon` (func) | A snippet that draws nothing, by a call | the button keeps its size and its name | ok |
| p-mask | edge [wrong-value] | `mask` (prop) | `{}`, `{ enabled: false }`, `true` | the page behind is out of reach in each | ok |
| f-mask | edge [wrong-value] | `mask` (func) | `{}`, `{ enabled: false }`, `true`, by a call | the page behind is out of reach in each | ok |
| p-mask-live | edge [live-change, change-while-open] | `mask` (prop) | Switched off while open | the mask goes, the dialog stays | ok |
| f-mask-live | edge [live-change, change-while-open] | `mask` (func) | Switched off while open, by a call | the mask goes, the dialog stays | ok |
| p-keyboard | edge [live-change, keyboard-only] | `keyboard` (prop) | Off, then on | Escape closes only when it is on | ok |
| f-keyboard | edge [live-change, keyboard-only] | `keyboard` (func) | Off, then on, by a call | Escape closes only when it is on | ok |
| p-centered | edge [long-item, many-items] | `centered` (prop) | Two hundred lines, centered | the first line can be reached | ok |
| f-centered | edge [live-change] | `centered` (func) | Switched on while open | it moves to the middle | ok |
| p-container | edge [wrong-value] | `container` (prop) | A selector that finds nothing, a function that gives nothing | the dialog is in the body | ok |
| f-container | edge [wrong-value] | `container` (func) | A selector that finds nothing, a function that gives nothing, by a call | the dialog is in the body | ok |
| p-container-box | edge [no-items, large-font] | `container` (prop) | A box of 100 px that cuts, with large letters | the dialog still covers the window | ok |
| p-destroy | edge [rapid, live-change] | `destroyOnHidden` (prop) | Opened and closed quickly | the content is fresh | ok |
| p-force | edge [many-items] | `forceRender` (prop) | Twenty hidden dialogs | nothing is seen, the page is not longer | ok |
| p-force-live | edge [live-change] | `forceRender` (prop) | Switched on | the content is in the page, hidden | ok |
| p-focusable | edge [wrong-value, disabled-mix] | `focusable` (prop) | `cancel`, `null`, an unknown button | the focus is in the dialog | ok |
| f-focusable | edge [wrong-value, disabled-mix] | `focusable` (func) | `cancel`, `null`, an unknown button, by a call | the focus is in the dialog | ok |
| p-focusable-live | edge [live-change, tab-back] | `focusable` (prop) | The trap switched on while open | Tab stays inside | ok |
| f-focusable-live | edge [live-change, tab-back] | `focusable` (func) | The trap switched on while open, by a call | Tab stays inside | ok |
| p-scroll-lock | edge [live-change, change-while-open] | `scrollLock` (prop) | Switched off while open | the page behind does not move | ok |
| f-scroll-lock | edge [live-change, change-while-open] | `scrollLock` (func) | Switched off while open, by a call | the page behind does not move | ok |
| p-zoom | edge [live-change, wrong-value] | `zoomFromClick` (prop) | Opened with no press | the dialog stands in its place | ok |
| f-zoom | edge [live-change, wrong-value] | `zoomFromClick` (func) | Opened with no press, by a call | the dialog stands in its place | ok |
| p-render | edge [long-item, long-text] | `modalRender` (prop) | A wrapper with a long word and a border | the card stays on the screen | ok |
| p-render-none | edge [no-items] | `modalRender` (prop) | A wrapper that draws nothing | no error, Escape closes | ok |
| p-class | edge [empty, wrong-value] | `class` (prop) | An empty class, spaces, nothing | the usual look | ok |
| f-class | edge [empty, wrong-value] | `class` (func) | An empty class, spaces, nothing, by a call | the usual look | ok |
| p-style | edge [empty, wrong-value, large-font] | `style` (prop) | An empty style, a wrong one, 28 px letters | nothing leaves the card | ok |
| f-style | edge [empty, wrong-value, large-font] | `style` (func) | An empty style, a wrong one, 28 px letters, by a call | nothing leaves the card | ok |
| p-wrap-class | edge [empty, live-change] | `wrapClassName` (prop) | An empty class, then a name | no error | ok |
| f-wrap-class | edge [empty, live-change] | `wrapClassName` (func) | An empty class, then a name, by a call | no error | ok |
| p-class-names | edge [empty, wrong-value] | `classNames` (prop) | Empty names, an unknown part | no error | ok |
| f-class-names | edge [empty, wrong-value] | `classNames` (func) | Empty names, an unknown part, by a call | no error | ok |
| p-styles | edge [large-font] | `styles` (prop) | Letters of 28 px in the title and the body, a padding of the content of 8 px | nothing leaves the card | ok |
| f-styles | edge [large-font] | `styles` (func) | Letters of 28 px in the title and the body, a padding of the content of 8 px, by a call | nothing leaves the card | ok |
| m-confirm | edge [empty, no-items] | `modal.confirm(options)` (method) | With no options | an icon and two buttons, no error | ok |
| m-many | edge [many-items, rapid] | `modal.info(options) · success · warning · error` (method) | Twenty calls at once | one mask, each Escape closes one | ok |
| m-destroy-all | edge [rapid, no-items] | `modal.destroyAll()` (method) | Called three times, with no dialog and with two | none is left | ok |
| m-destroy | edge [rapid, change-while-open] | `handle.destroy()` (method) | Called twice, and before the dialog is drawn | it is gone, the page scrolls | ok |
| m-update | edge [long-text, live-change] | `handle.update(patch)` (method) | A long text in place of a short one | the card grows and stays on the screen | ok |
| m-then | edge [keyboard-only, change-while-open] | `handle.then · await handle` (method) | Escape, and OK by Enter | `false`, then `true` | ok |
| m-host | edge [live-change, change-while-open] | `&lt;ModalHost /&gt;` (method) | The host goes while its dialog is open | the dialog stays, drawn by the library | ok |
| p-title-numbers | edge [zero, negative, huge] | `title` (prop) | 0, -5 and 1000000 in place of a text | it is drawn as a text or not at all | ok |
| p-footer-numbers | edge [zero, negative, huge] | `footer` (prop) | 0, -5 and 1000000 in place of a text | it is drawn as a text or not at all | ok |
| p-oktext-numbers | edge [zero, negative, huge] | `okText` (prop) | 0, -5 and 1000000 in place of a text | it is drawn as a text or not at all | ok |
| p-canceltext-numbers | edge [zero, negative, huge] | `cancelText` (prop) | 0, -5 and 1000000 in place of a text | it is drawn as a text or not at all | ok |
| p-width-texts | edge [empty, only-spaces, long-text, rtl] | `width` (prop) | An empty text, spaces, a sentence, Hebrew: none is a length | a card that can be read | ok |
| p-style-texts | edge [only-spaces, long-text, rtl] | `style` (prop) | Spaces, a sentence, Hebrew: none is a style; then a real one that writes from the right | nothing leaves the card | ok |
| f-footer-usual | typical | `footer` (func) | A call with `footer` as it is meant | it does what it says | ok |
| f-oktype-usual | typical | `okType` (func) | A call with `okType` as it is meant | it does what it says | ok |
| f-okbuttonprops-usual | typical | `okButtonProps` (func) | A call with `okButtonProps` as it is meant | it does what it says | ok |
| f-cancelbuttonprops-usual | typical | `cancelButtonProps` (func) | A call with `cancelButtonProps` as it is meant | it does what it says | ok |
| f-closable-usual | typical | `closable` (func) | A call with `closable` as it is meant | it does what it says | ok |
| f-closeicon-usual | typical | `closeIcon` (func) | A call with `closeIcon` as it is meant | it does what it says | ok |
| f-mask-usual | typical | `mask` (func) | A call with `mask` as it is meant | it does what it says | ok |
| f-keyboard-usual | typical | `keyboard` (func) | A call with `keyboard` as it is meant | it does what it says | ok |
| f-centered-usual | typical | `centered` (func) | A call with `centered` as it is meant | it does what it says | ok |
| f-width-usual | typical | `width` (func) | A call with `width` as it is meant | it does what it says | ok |
| f-zindex-usual | typical | `zIndex` (func) | A call with `zIndex` as it is meant | it does what it says | ok |
| f-container-usual | typical | `container` (func) | A call with `container` as it is meant | it does what it says | ok |
| f-focusable-usual | typical | `focusable` (func) | A call with `focusable` as it is meant | it does what it says | ok |
| f-scrolllock-usual | typical | `scrollLock` (func) | A call with `scrollLock` as it is meant | it does what it says | ok |
| f-style-usual | typical | `style` (func) | A call with `style` as it is meant | it does what it says | ok |
| f-classnames-usual | typical | `classNames` (func) | A call with `classNames` as it is meant | it does what it says | ok |
| f-styles-usual | typical | `styles` (func) | A call with `styles` as it is meant | it does what it says | ok |
| f-keyboard-many | edge [rapid, double-click] | `keyboard` (func) | Escape pressed five times with `keyboard: false` | the dialog stays | ok |
| f-centered-long | edge [long-text, many-items] | `centered` (func) | A text of a hundred sentences, centered | its start can be reached | ok |
| f-container-box | edge [no-items, large-font] | `container` (func) | An empty box of 100 px that cuts, with large letters | the dialog still covers the window | ok |
| f-scroll-lock-many | edge [many-items, wrong-value] | `scrollLock` (func) | Two dialogs, one locks and one does not | no jump, both can be closed | ok |
| f-style-live | edge [live-change] | `style` (func) | Changed while open | nothing leaves the card | ok |
| f-class-names-live | edge [live-change] | `classNames` (func) | Changed while open | the new name | ok |
| f-styles-live | edge [live-change] | `styles` (func) | Changed while open | nothing leaves the card | ok |

<!-- three-views runs: basic-1=eef90df14a2d basic-2=049057c20ba8 basic-3=38022b85a6b5 basic-4=25fa14725bcf basic-5=0beef02da008 basic-6=a556879f6cce basic-7=70bbd646f082 async-1=63b8ba33aff1 async-2=ed8dd39da38a async-3=f855b28102bf async-4=f0f5d5dad131 async-5=f7d962cbd228 async-6=b58381421bb4 async-7=e59cdfab4fde footer-1=08272f595219 footer-2=b897ff825c96 footer-3=d57e915d8ff6 footer-4=96381f0adb3c footer-5=05487c4a4fb2 footer-6=a90aca762db4 footer-7=c12b7dc41449 buttons-1=41132fde92d8 buttons-2=81d22d3bcd3f buttons-3=48e81f6010a4 buttons-4=02f5142aa8a0 buttons-5=a1c7a46e51dd buttons-6=ca76a08b3e8b buttons-7=d9ddda00d7c1 mask-1=b50b0b62b12f mask-2=e081e3810108 mask-3=ee0a7c0bee64 mask-4=1f615bcfbf9c mask-5=7ec0f29dcce1 mask-6=20a566e15d29 mask-7=36265405f9c9 position-1=3579de4ff505 position-2=2d0780865600 position-3=bf01097d85ef position-4=afc886951235 position-5=52c6ba045284 position-6=139193d68dba position-7=50692b8b3c25 title-1=9ab2d797fcde title-2=7475a0e633dc title-3=838a0c55e974 title-4=da520570e056 title-5=8aba79300f07 title-6=1c8896824958 title-7=c28d1f6c2b3c long-1=57599b9969bd long-2=79b5528d1396 long-3=1e9a89526789 long-4=2a88c56f84f8 long-5=0f07e3856f30 long-6=3e27c321dbfb long-7=704e3b2b0612 nested-1=321ef06bac15 nested-2=324ebf7e018a nested-3=f8a73bc4b668 nested-4=a850d27d60bd nested-5=1cdbc685371b nested-6=41803fa9a051 nested-7=4ec18e293be3 destroy-1=e0f5df65e1e3 destroy-2=abc1f6b564af destroy-3=59f6d6bd1f13 destroy-4=a5e9de6f55b6 destroy-5=75dd4aa3f58d destroy-6=8c5b71ec5741 destroy-7=956977f71eb7 container-1=19a1fc4e9dc9 container-2=43c085af5dee container-3=acb12738fca0 container-4=acf0d28bdeac container-5=321950e00152 container-6=500bd6b95dab container-7=7c7f97262182 styling-1=6d23767e3f15 styling-2=8998911bfed5 styling-3=1b675da6a472 styling-4=1a8cdf5ddc65 styling-5=a8b7c8f292fc styling-6=f414a597cc46 styling-7=30d9c6f459dd focusable-1=213e6908c9b4 focusable-2=a6c7d7ae5d9e focusable-3=2d27ed5faac1 focusable-4=907e4f4b2864 focusable-5=b2c12e55ea46 focusable-6=63f8b036b2ab focusable-7=a21e2cd214d9 render-1=143635505bc0 render-2=2396fb47c00c render-3=ea1f66694878 render-4=437f514ccbe0 render-5=f0b1425eecc6 render-6=1591740f8c8f render-7=8ca32ae2e75a select-1=5ced01f9bb91 select-2=d334f09b9b3a select-3=5631fbafabb3 select-4=7ae3b569a6ea select-5=ba1000f9716d select-6=72ce28fc6ca6 select-7=1c04394a7e03 static-1=b82d8c9ee595 static-2=b8fad1f76b7f static-3=7c71e10b7025 static-4=1340fa535bdb static-5=af35bd1e3bd2 static-6=c2e07dbb2af0 static-7=54697a58b48f await-1=f904e929d159 await-2=320c4ac6cdec await-3=fff531142449 await-4=665866ac1e28 await-5=fa40844284c4 await-6=d5c67bcd513d await-7=8bb5ba9c8081 promise-1=057cf2e24a13 promise-2=35c2e8914fd9 promise-3=60f931a9ed08 promise-4=9a780bbc1021 promise-5=cdf4d0bfe258 promise-6=7686f6e4d7ed promise-7=8a78bbc68fb8 update-1=2dcfa8eedb34 update-2=93b4a1271ab8 update-3=09925b5f4c25 update-4=2093a15e2dd8 update-5=30e9b99f3dc9 update-6=2eab038f1532 update-7=760868651649 host-1=9125c8e6d639 host-2=688f014cd1d8 host-3=621694f501e7 host-4=b4e9350bb65a host-5=6adf12e7c70c host-6=a23afebbfc08 host-7=34f5fc9dbdae p-title-texts=d000e9c274fb f-title-texts=97d6ebe2334b p-title-live=8c58e7b63f6a f-title-live=8a5cfc2df74a p-children-none=bfd0e33729aa p-children-long=8ea845a3ac6c p-children-wide=ac8d2bed438f f-content-texts=f1e3c82aa0cf f-content-only=b8f2c15df731 p-footer-texts=c08a0321d383 f-footer-texts=02f49bdbc077 p-footer-live=d4da4ce1b2b6 f-footer-live=c846d45c3be9 p-okText-texts=cbdc0fa9e671 f-okText-texts=a51ac04d8d9c p-okText-live=1c53f3b47aaa f-okText-live=3787f8001813 p-cancelText-texts=91d0204ac9c0 f-cancelText-texts=fd3f218e1ed2 p-cancelText-live=e49237d6d9c7 f-cancelText-live=70ad7b6f21ec f-icon-texts=37dcc54f98ee f-icon-off=e2a7bfdc0579 p-width=b3df060a3159 f-width=bb417770998c p-width-live=4294c0a19839 f-width-live=2c2e400d22de p-z-index=daab608d6df7 f-z-index=9bd64702ee90 p-z-index-live=88c9b25c2109 f-z-index-live=e1a5d4f6e44c p-open=edd654664c3b p-open-gone=2a50f23ff6e1 p-ok-type=2c56e2f79974 f-ok-type=0cab9dd843a1 p-ok-type-live=0b16704966bd f-ok-type-live=dd29fded1982 p-ok-props=a2e6e7fab7a7 f-ok-props=d170504b6606 p-ok-props-live=7210bd51d1a5 f-ok-props-live=0b82f79431f8 p-cancel-props=779bd3a2bde6 f-cancel-props=6e35e7e9b67a p-cancel-props-live=c05d521efc1d f-cancel-props-live=42f120de900f p-loading=2a11f6ed1f7f p-close-on-ok=396b9c280957 f-ok-cancel=e01ac53ac09d f-ok-cancel-off=290f0f85c9f5 p-closable=35fde85f9bfb f-closable=c33e4b5158f2 p-closable-live=b906854f623a f-closable-live=e7f515f53c9c p-close-icon=fe177815449f f-close-icon=5ee99d4ec897 p-close-icon-none=131d1b3682cb f-close-icon-none=7c686ba9d6f8 p-mask=c4fb7bf38244 f-mask=a7bf967cc7c8 p-mask-live=4b4cb0640f51 f-mask-live=c3f3c52431d9 p-keyboard=7305e8a5eb99 f-keyboard=9572cc307349 p-centered=8e6da181c4c2 f-centered=7cb908adca22 p-container=40de61853eea f-container=66d40b83ffe1 p-container-box=a083f7ccc082 p-destroy=b83892444ae3 p-force=a8d602590451 p-force-live=66c950f0b706 p-focusable=cd5c6ea0e8e6 f-focusable=488a444c7849 p-focusable-live=833ca334cb45 f-focusable-live=f50b70d25765 p-scroll-lock=22f72ba98444 f-scroll-lock=1946b26fdd33 p-zoom=eae7cc438941 f-zoom=bff9f4a99ee9 p-render=e5ed3c52111d p-render-none=474f30bd52c2 p-class=469914d2add0 f-class=b08fee1a3099 p-style=8d3dce766c4b f-style=3367f5fbc255 p-wrap-class=9bd1ba7c26e2 f-wrap-class=80027fa8543d p-class-names=3ca33d68173f f-class-names=c20527295d2d p-styles=96577428ef6f f-styles=8367f9435a4d m-confirm=7805695c9dce m-many=b490268bfd41 m-destroy-all=b7f77a23a729 m-destroy=524114ea12d7 m-update=693a45eba889 m-then=61d7fd4265c8 m-host=853698762687 p-title-numbers=0261c27e27e6 p-footer-numbers=ca750748981e p-oktext-numbers=ac877db82934 p-canceltext-numbers=9ca889f820b1 p-width-texts=aea98c7a33b8 p-style-texts=8905bb17885b f-footer-usual=8c37bdd35d42 f-oktype-usual=d4a3b09912ae f-okbuttonprops-usual=f0bddd3dde7a f-cancelbuttonprops-usual=2c594a8f07ba f-closable-usual=6cb5938c6a1a f-closeicon-usual=94394715f409 f-mask-usual=d9a3515da4cc f-keyboard-usual=80677c0d7351 f-centered-usual=44ea6424d841 f-width-usual=d947764ee162 f-zindex-usual=de2569cdf7bf f-container-usual=48c18f3f719b f-focusable-usual=64449a361f95 f-scrolllock-usual=6b4fba31163d f-style-usual=8298e3583be6 f-classnames-usual=f473ea76d569 f-styles-usual=a407dec7d860 f-keyboard-many=698c9822b018 f-centered-long=c93427d0da94 f-container-box=6d3fcd57314e f-scroll-lock-many=dd67ac13d14d f-style-live=cfb8a6a6ccdb f-class-names-live=3b84333c0756 f-styles-live=077b0ff87106 -->
