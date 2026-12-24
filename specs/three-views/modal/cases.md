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
| p-children-only | edge [long-text, no-spaces, rtl] | `children` (prop) | No title: a sentence, a word of 90 letters, Hebrew, a field as the first thing | neither the text nor the field runs under the close button | ok |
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

<!-- three-views runs: basic-1=58c02aaeefdf basic-2=be86f434c180 basic-3=00017b67629e basic-4=077c2538a6f8 basic-5=4f0bddcf0c34 basic-6=d0e41d0c299e basic-7=9e56d4d343e7 async-1=e230829cf4e7 async-2=5dcda8e762f2 async-3=946ab1c9c0b0 async-4=c33788f2c224 async-5=6ca7cd1278cf async-6=5db08e003585 async-7=76c86b60b586 footer-1=be728d73cc9f footer-2=4fcb6519de88 footer-3=28d7ed7b88cc footer-4=339e76d270ea footer-5=282ca32efe1f footer-6=7e6fc4c16528 footer-7=fa58a1d723c6 buttons-1=57edb870102c buttons-2=39f5f9b8faa5 buttons-3=f4315031f7b9 buttons-4=45093671f069 buttons-5=f8efed9e1be0 buttons-6=3d3ee2558e79 buttons-7=a4418ace3e48 mask-1=2da461c01767 mask-2=e14935ae4f11 mask-3=d6e482d458eb mask-4=5ff424ee1006 mask-5=bf50b6585243 mask-6=31d76d39ba7c mask-7=8102ffa32f62 position-1=6189bafe19eb position-2=961115398ce3 position-3=75c68bb666d8 position-4=4f397c77302f position-5=45b7499e91fd position-6=60ba3aedd781 position-7=611563b3b1d4 title-1=8a7d49fd3d37 title-2=08aac7c4f0ff title-3=4f500594d1fa title-4=20f8b5375eec title-5=707dfc58c971 title-6=db06af8aa8ff title-7=eefa71b3c13d long-1=19f5ade482d5 long-2=8d8a3639f92b long-3=374e6cbe266e long-4=8aae9a977b56 long-5=b1151463ecd8 long-6=97f9e7bae99c long-7=14e93ca92f48 nested-1=8c5f20f97417 nested-2=b1b953f2bb29 nested-3=2d8c29e0cb9c nested-4=d147ccc022c8 nested-5=f809784269b0 nested-6=a8ed411105fd nested-7=126a1c02831d destroy-1=b15d82dbc112 destroy-2=1c7c01e5e38e destroy-3=1e6f9409e9e9 destroy-4=80a3305b995f destroy-5=3711f167bbae destroy-6=bd74555a5ba4 destroy-7=ee53d1b73205 container-1=231106b64a89 container-2=f8793f4e1533 container-3=5fb477955bf7 container-4=d6df0968f998 container-5=e16766e0ec0f container-6=cf39d186f832 container-7=3383b507252b styling-1=e7c7d48ea518 styling-2=52ec7a6f1004 styling-3=47998dfbcf5f styling-4=4f4f23ca5c9e styling-5=6417e50ba434 styling-6=e72cc76793e1 styling-7=3659d8f9564c focusable-1=748ddb85d5b0 focusable-2=e06dfb60c1f9 focusable-3=d248760b95c8 focusable-4=c5d08aef99aa focusable-5=d3c23d2e49ab focusable-6=b73b2857fb97 focusable-7=2f56f547f96a render-1=801d7603d05b render-2=4067afa201c7 render-3=cafa863eaf73 render-4=f6bbc1defbfc render-5=6498d72caf5d render-6=838d46fd1696 render-7=345c64cfc35d select-1=b7915d28f37d select-2=422e95460b46 select-3=ece71812fc22 select-4=999d1003f850 select-5=85ce95a2083c select-6=9db7a260df0b select-7=465067bfa6dc static-1=787936671810 static-2=206d1f3f47b2 static-3=c840538f0c51 static-4=881d273a09c8 static-5=b9a6b703ec81 static-6=17f86deec19f static-7=b1f0692e5032 await-1=3931ed111e89 await-2=1e0b93a1b25a await-3=602858fd7bc0 await-4=ae0e45376bb3 await-5=441486d0d652 await-6=33b9fd3df754 await-7=7752a94c261b promise-1=9356bd630afb promise-2=6bdbe1c09e88 promise-3=ae58e7d79400 promise-4=0330b9355ed4 promise-5=12018bfefc9c promise-6=fb96a2f1b554 promise-7=d6a3f0bce7d0 update-1=e00d5b35adc6 update-2=d2c9f0a65b36 update-3=618d53b0210c update-4=7bb11d33de24 update-5=349473ad3e33 update-6=0dbe5dae8c73 update-7=5884f096ca7d host-1=33b50dccec01 host-2=096976e771a5 host-3=6fe4976de81c host-4=45562d6bb5ba host-5=bf14d43083de host-6=d825d70e95c5 host-7=9e317205932f p-title-texts=6edc85a3ab08 f-title-texts=fdd2b54a6935 p-title-live=3fe6bd038ba1 f-title-live=cc7561482cda p-children-none=bab30ac1c2cc p-children-long=7ba2a5b8f511 p-children-only=da23751eb5df p-children-wide=4b3de45ea73d f-content-texts=f3f2ddcdb0e7 f-content-only=9db3828accf2 p-footer-texts=a37482f09151 f-footer-texts=af4d7ee03fc3 p-footer-live=162f8914c343 f-footer-live=1396843b7f1d p-okText-texts=a4a9a08faa5e f-okText-texts=188120d4182f p-okText-live=1b171b47d17a f-okText-live=b174d6c5c4e0 p-cancelText-texts=40396af9af2d f-cancelText-texts=a0fde6bc7e3f p-cancelText-live=a987e0b5a0dd f-cancelText-live=45e590684320 f-icon-texts=f27cd107a445 f-icon-off=4852b5e9f265 p-width=ed0902496ecd f-width=42f870982702 p-width-live=820faf53c204 f-width-live=72a741817333 p-z-index=b20e4e91800e f-z-index=8ecf8232e966 p-z-index-live=b99923e74a9d f-z-index-live=f490fb56d043 p-open=d303d09914f9 p-open-gone=dbd18615669f p-ok-type=aaf8c29de3cb f-ok-type=1a2dee2e0b7e p-ok-type-live=aef69b60da5a f-ok-type-live=215dff72b661 p-ok-props=7216efd19ff8 f-ok-props=47ce4928283c p-ok-props-live=d5007afa2023 f-ok-props-live=cecda1870b77 p-cancel-props=187a1d98c14a f-cancel-props=3c6d43a29696 p-cancel-props-live=b92e64899120 f-cancel-props-live=52b4dc91f467 p-loading=8be0a744afe9 p-close-on-ok=57082e9122e2 f-ok-cancel=6b57e2989eac f-ok-cancel-off=4910b8b352f1 p-closable=53246fb3f2de f-closable=049b9ae3c21b p-closable-live=4384ce07008a f-closable-live=f5c7adfea528 p-close-icon=f358f74ebea9 f-close-icon=808c09439029 p-close-icon-none=1025bab1d6af f-close-icon-none=8720df6fdd97 p-mask=62b05bf45ccf f-mask=9f05f2614fe6 p-mask-live=1c24ea128856 f-mask-live=8a2ff3cfbcc5 p-keyboard=db83fc8cd49f f-keyboard=3ee9ab16af5d p-centered=5fa35b867579 f-centered=0ec3f17edde2 p-container=828f4e4d23fb f-container=8fad5f85f6e0 p-container-box=7c5ee695f9ec p-destroy=e37070341081 p-force=33c331bea372 p-force-live=a436dff69a79 p-focusable=47cd7097fa62 f-focusable=657587896c3d p-focusable-live=97a94cb701f9 f-focusable-live=91ce9df6768c p-scroll-lock=a85280aeea6f f-scroll-lock=a7f34109a21c p-zoom=6b9f1989ee0a f-zoom=f402b9a68c2a p-render=bd41341efebf p-render-none=85411e5c1a10 p-class=a1bddcdc7971 f-class=a7bd70f51dc9 p-style=1da624bfd62b f-style=89d77091355c p-wrap-class=e1ee3f4b3296 f-wrap-class=91c228a7ec7a p-class-names=48398cf30ae8 f-class-names=12fdfb75c911 p-styles=e3823669cab4 f-styles=238b2c7ff244 m-confirm=45f6d3b8cbeb m-many=7c991a0c14e5 m-destroy-all=ec9807c37ba7 m-destroy=170b29c70096 m-update=82c562d32bb5 m-then=4db047cdfd63 m-host=f2b82473e56e p-title-numbers=70a35109b827 p-footer-numbers=89131ccfd74f p-oktext-numbers=ce435ffadfa9 p-canceltext-numbers=9b5d98a4a6a9 p-width-texts=b2cda8d71728 p-style-texts=f311a99d4a8b f-footer-usual=b85ebf72e189 f-oktype-usual=9199410e6524 f-okbuttonprops-usual=9d80bfb9d8d0 f-cancelbuttonprops-usual=14768b924a96 f-closable-usual=4aff38f52a5b f-closeicon-usual=06fcdb48e5fc f-mask-usual=9ceb01c40c48 f-keyboard-usual=a9dc693b4eb2 f-centered-usual=ebf36eb7c761 f-width-usual=50d723bfcfad f-zindex-usual=67e569071292 f-container-usual=44db71f55c86 f-focusable-usual=95302ba12c4d f-scrolllock-usual=51e1917c0944 f-style-usual=ea7cff24ba11 f-classnames-usual=71f655a7dcfa f-styles-usual=d029dd2df770 f-keyboard-many=70df27a123ef f-centered-long=e7db5c195852 f-container-box=71d07756e6ad f-scroll-lock-many=8a2c5be4d7ba f-style-live=2750f30ab526 f-class-names-live=1c40331b613c f-styles-live=7b324623349b -->
