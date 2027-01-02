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

<!-- three-views runs: basic-1=61e1833c8400 basic-2=1f73f881a71e basic-3=5eb8c9d087e0 basic-4=5b032737e6d9 basic-5=3b6ccea10006 basic-6=7c995415769c basic-7=9b0c2a68277b async-1=2345bd96938d async-2=db8d8054e05b async-3=f2e7de4262c6 async-4=62761bb0b2fe async-5=6f38d5bee10d async-6=82d8658d5244 async-7=006b447f1884 footer-1=cffd14a74557 footer-2=88afb434f065 footer-3=70e27ac3bb8b footer-4=856f868d4b7f footer-5=9782ba8c8fb1 footer-6=0f3860034599 footer-7=e219effab6f4 buttons-1=d07c24dfaaaf buttons-2=ad6f5bc66335 buttons-3=cfdd028835e5 buttons-4=659daa503cc3 buttons-5=2f85542d3868 buttons-6=ccb6ebb8f71c buttons-7=75fcc4580615 mask-1=ce92b7331631 mask-2=5de5bd023f97 mask-3=38cca9330400 mask-4=3a8a465858ff mask-5=f3bf16c025f3 mask-6=5472a24e1721 mask-7=8e5c6bfb1032 position-1=f1181f267a85 position-2=9d0b48556da8 position-3=93cc949eadb1 position-4=6bf5de741587 position-5=27dd54baea9b position-6=0128493e0a21 position-7=5491add59831 title-1=d235335b26b1 title-2=e4c1d82d7b3d title-3=571ab9e39baf title-4=16764759a1b2 title-5=4a24c35fede4 title-6=31a10698f656 title-7=1ee167ad8643 long-1=7be088f7df62 long-2=848e036ab79b long-3=79b611606c3f long-4=24c43233260f long-5=fc4738d3047d long-6=81241fc24f5f long-7=e581d424ab08 nested-1=54e71841f26c nested-2=1a7c639954b9 nested-3=738be3a60baa nested-4=c5d076cbcd2f nested-5=07d1ceaf23b0 nested-6=2bdeabd9730d nested-7=0280214f45b5 destroy-1=1c8d0ba7471f destroy-2=e8c0cf2f9de8 destroy-3=18b5f3bfb51b destroy-4=65ed7da6adfe destroy-5=2f00206fd6eb destroy-6=d08f5ccf359d destroy-7=f701466ce204 container-1=814307628f04 container-2=10099003d5eb container-3=a044b293c3a1 container-4=3c5ca1f898fb container-5=de5d173190a8 container-6=fba412f76591 container-7=3264089f7186 styling-1=1b34d739fbe3 styling-2=ae6dd30bb2c9 styling-3=aecdf58f89e9 styling-4=6064425b1b16 styling-5=ee18c23cc6ce styling-6=ded895f3029a styling-7=5cf03c9d3421 focusable-1=7d3a308f15a1 focusable-2=fa79694b7882 focusable-3=2594333fcb54 focusable-4=1e55c072958a focusable-5=0f91b47011cb focusable-6=9aa011163873 focusable-7=22d3fe0a31ea render-1=06625e7f0199 render-2=e7a5e6c75e95 render-3=653e0aff1da7 render-4=3a893a19dbf1 render-5=079fb6a4aa78 render-6=a981a533b1fb render-7=4878cb61179f select-1=33723495d6f9 select-2=c0658d79a85c select-3=5c71999fbf1a select-4=d517dbe27d7a select-5=c762784e6a08 select-6=cd680ff55f36 select-7=2b313667e600 static-1=7db10f77ce44 static-2=d03b6db537b4 static-3=2a1803e57c2d static-4=ddf70787b390 static-5=3470b91184ef static-6=1783405cc7c4 static-7=474c04991f42 await-1=f66904995558 await-2=13be18c68b65 await-3=fffa23cd5abc await-4=3773bb223239 await-5=218493cf91fd await-6=4e7c8c1ffc85 await-7=34dfe5fdf768 promise-1=f541fe6c3cd5 promise-2=973b4ac71433 promise-3=29dbfb4cc3f0 promise-4=c0e1e459f341 promise-5=75b37f5a254e promise-6=508ef6aae63a promise-7=ed680dc9f6c7 update-1=a0e3825214aa update-2=d0f4f97feb39 update-3=ff12167ce954 update-4=a4187f3faad1 update-5=b9ef01340151 update-6=2536501e0d4c update-7=50e3c1a8d7e7 host-1=7b1c83a02f1d host-2=3b1d6a4b2dbe host-3=e37f186962dc host-4=2e0a5dc76aa6 host-5=2ee0daebfd49 host-6=0c0740041bed host-7=d9b4bd9777a7 p-title-texts=20b70f42f776 f-title-texts=d2312b501448 p-title-live=7f8605b95801 f-title-live=0ee821bb84ad p-children-none=32013da17954 p-children-long=111c7b2f8e77 p-children-only=2d882f5a0370 p-children-wide=bddeb37847e4 f-content-texts=861b12a21425 f-content-only=55efe780fcae p-footer-texts=990a38d2bdec f-footer-texts=35297249e82b p-footer-live=39c3c89b4452 f-footer-live=ace01eba7169 p-okText-texts=ea4782499907 f-okText-texts=4206a364efdd p-okText-live=07ef3462d655 f-okText-live=7cba625fc38e p-cancelText-texts=ba6acdf43ef1 f-cancelText-texts=4650a159287c p-cancelText-live=a875f87a82c3 f-cancelText-live=264f53f6120c f-icon-texts=68df4cc7344b f-icon-off=dd06a271cba1 p-width=e86b15fad5b7 f-width=a49d9573cdda p-width-live=fdb3322c8d4e f-width-live=13cbf515964f p-z-index=f8148c57bd87 f-z-index=bc149d9701ec p-z-index-live=1ff5c1bfd57d f-z-index-live=7831a8031ada p-open=25d0b2a20dfc p-open-gone=eedb979bd75a p-ok-type=f81d77fb5d01 f-ok-type=89c12ca7aa2f p-ok-type-live=212ff124755a f-ok-type-live=d8e7d680400f p-ok-props=228342fa7949 f-ok-props=bab5623e3738 p-ok-props-live=95fb5a91e70f f-ok-props-live=60f6afceb7b4 p-cancel-props=0596aa73f889 f-cancel-props=d1678012a1a1 p-cancel-props-live=bcc95234cdac f-cancel-props-live=ebec8bf21e65 p-loading=0dbd924db96d p-close-on-ok=fe57207ce7d2 f-ok-cancel=215c175ea24d f-ok-cancel-off=5acfb1f4377c p-closable=98c362bf9c44 f-closable=7d75f008cbf1 p-closable-live=ff22a5ee4d80 f-closable-live=764484799958 p-close-icon=86146449de8f f-close-icon=d5ea1126996f p-close-icon-none=fccc6e9dbb93 f-close-icon-none=b4ee0f12d3db p-mask=5be196b16f72 f-mask=5b42ddfa90a0 p-mask-live=c8f260bd9342 f-mask-live=1cc595cd1bda p-keyboard=b46de26fe539 f-keyboard=fed6f216ed9c p-centered=c029b94f4797 f-centered=daf92771e46f p-container=863fefdeb019 f-container=3d9213de6cd7 p-container-box=319589f2e46b p-destroy=7f0a643f1854 p-force=6872d9937b7b p-force-live=3aa6815bc2a7 p-focusable=848615a4b487 f-focusable=dc7b3367cc7b p-focusable-live=e3e343603c17 f-focusable-live=4a25de02163d p-scroll-lock=4c1cc854fd2f f-scroll-lock=4514e6c2a1fd p-zoom=d9d9134bd51f f-zoom=fdcb7318ef4c p-render=b9dd72d9a362 p-render-none=7c2c83ef7d3a p-class=006f3759bc25 f-class=2ff658c43174 p-style=1b19fb07e694 f-style=ede6dbaee530 p-wrap-class=673813ae3fba f-wrap-class=949cf030e19a p-class-names=79ca05f9a6f9 f-class-names=a351731b2311 p-styles=9951cd6b84f3 f-styles=f63cb18dcf31 m-confirm=fd5ee845ae23 m-many=cd9c06f13a0c m-destroy-all=9f8f3b17defb m-destroy=6f0a0f590daa m-update=95a91e114728 m-then=adf97468d034 m-host=f3ba76625e45 p-title-numbers=01023fc2ab5e p-footer-numbers=e7bc1a03e8ac p-oktext-numbers=a6131eb82c13 p-canceltext-numbers=834d29945c12 p-width-texts=0023e01984fe p-style-texts=01ab65c84cf0 f-footer-usual=eb71220a32cb f-oktype-usual=dd9c02a8f178 f-okbuttonprops-usual=162f5041526c f-cancelbuttonprops-usual=fbf6e03c2d2c f-closable-usual=d6019a7e26ca f-closeicon-usual=354eca36eda7 f-mask-usual=48d9c8fe0c84 f-keyboard-usual=0c7908e3a3b2 f-centered-usual=c3012adfccd1 f-width-usual=2f266e02aea5 f-zindex-usual=38ac72007d11 f-container-usual=01ccb4fb58be f-focusable-usual=6906dd082f90 f-scrolllock-usual=c3ee7214bcf1 f-style-usual=90ff529716a0 f-classnames-usual=cf9843dd82ea f-styles-usual=a74d82c2c25b f-keyboard-many=5b7f956bdbbf f-centered-long=144144004215 f-container-box=189cbc9d6067 f-scroll-lock-many=d01a39b7b696 f-style-live=ebd343ff4565 f-class-names-live=9d6093005ff1 f-styles-live=bb18e5422341 -->
