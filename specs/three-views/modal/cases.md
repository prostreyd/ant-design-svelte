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

<!-- three-views runs: basic-1=7d14d83acc4f basic-2=93c463638cdb basic-3=e04cf0e61859 basic-4=7196eaf84589 basic-5=cb5761f0b260 basic-6=3b34308d9924 basic-7=edcd91aa975c async-1=1fd77b2308bd async-2=60d2024dcc08 async-3=cc7888222b88 async-4=d9206c4568e2 async-5=7d5804dc99ce async-6=9e2729c1113a async-7=734758591e48 footer-1=1ed8470b612f footer-2=d6b11bbd9e14 footer-3=08d701fbacf4 footer-4=c9fa777ada18 footer-5=fef03972e07c footer-6=982449975058 footer-7=48ce2d690e48 buttons-1=3c53d25bc92a buttons-2=85d9cdfe6956 buttons-3=0023811e91e0 buttons-4=4089a11ef628 buttons-5=9c61fcc5c596 buttons-6=581fcce36e64 buttons-7=dc4310c581f6 mask-1=d0e4939e37f4 mask-2=625d8138b526 mask-3=4a1606d489a1 mask-4=aa3b89482879 mask-5=db7e1c5df895 mask-6=8d8cb6b8f2d3 mask-7=b9affcefd104 position-1=74f1598a84a4 position-2=a3bda000c854 position-3=c6fdfd543a70 position-4=ff2421a54c68 position-5=9e931aef0f35 position-6=f5004b814a5f position-7=fe3a45f38335 title-1=bb06d7108f33 title-2=4f78d37a10e0 title-3=f8d4b1ed066c title-4=3c8f42097ffa title-5=81a0fccae892 title-6=6854ea001fa8 title-7=2b35e59573e6 long-1=88035195698f long-2=0e3302109b7d long-3=d9d9474e8a1c long-4=7b16d7078d42 long-5=1561f8a83074 long-6=97b7a5d41586 long-7=00eef877a7e8 nested-1=e3d68cd408b4 nested-2=17c76ca7006f nested-3=6e4347784098 nested-4=ff4d9ee53404 nested-5=fda8c6a0a341 nested-6=92be55d163c6 nested-7=f85b0b65f2c5 destroy-1=a85073706d1f destroy-2=ae52b57071e3 destroy-3=09971a4bbf07 destroy-4=f00086c57746 destroy-5=953012c8da03 destroy-6=44bf956ad602 destroy-7=0aa688aa35c3 container-1=d4df7fcc4eb6 container-2=252da0b30c07 container-3=8e053999a26d container-4=1b89201e9fb3 container-5=b0db31f5813d container-6=352cc869579f container-7=9b348cef6ccd styling-1=43e0be7d7379 styling-2=9410720d0eff styling-3=3dd44b36ffbf styling-4=11447fb0614b styling-5=a693d4888ff6 styling-6=cd3fd65bdf67 styling-7=ec5485f35cf7 focusable-1=c558fb8599e3 focusable-2=a4a29ccad94d focusable-3=a258f5a4b8f5 focusable-4=f44fdf42edcd focusable-5=ec261acd4ef4 focusable-6=65053e751e68 focusable-7=ece4a919bbbb render-1=814e70b95bd0 render-2=27f32a54310e render-3=3215431ad303 render-4=de7879460f2e render-5=6ac9c7779c56 render-6=91fa8bd609a8 render-7=8efc6e681986 select-1=1b321d98ecaf select-2=e1187f3027dc select-3=af558a59809a select-4=4284d1fd1f8c select-5=4b30505574b4 select-6=6fdb527c3f87 select-7=a14a68148e18 static-1=145ae3cccff2 static-2=28406a0658bb static-3=3f82961be4ab static-4=b872e201d185 static-5=31197caa0ac0 static-6=1ac4d22a19df static-7=f97d5a78842b await-1=602fda9790cf await-2=b8a92029ff48 await-3=0ffaf729d85d await-4=ed7882015f36 await-5=5d9688ebce98 await-6=2e097d840a7b await-7=3e3201411f44 promise-1=552fdcb6f6d6 promise-2=ccbf706f20ee promise-3=fc2e7784cb9d promise-4=b502b55333d2 promise-5=050b4578d196 promise-6=a4aec001c67b promise-7=f0fcca95498e update-1=687752154123 update-2=1fd6c581d296 update-3=085c33de7240 update-4=17547980eaa4 update-5=fa7b303a08cf update-6=e2cdfe1a5ce2 update-7=dee11ca8319b host-1=d8365028297c host-2=e3f74fa02b47 host-3=72c63b4e4fbb host-4=5592e8fef3bf host-5=1ef981e32c78 host-6=95a065a447a4 host-7=948beb7e6174 p-title-texts=60ac1c40fc46 f-title-texts=82eabf758376 p-title-live=b1b2d2d4bcca f-title-live=92969aac1378 p-children-none=bb5a930ae2d4 p-children-long=266ba873a172 p-children-only=facc5671567c p-children-wide=76979705214d f-content-texts=adf21fab7c7e f-content-only=3bb52b322ff1 p-footer-texts=27074e48a0b7 f-footer-texts=7b907734acad p-footer-live=5bc10350f373 f-footer-live=700356c612ec p-okText-texts=a1ec9e06e0ea f-okText-texts=8206187a1011 p-okText-live=a0b879327cc5 f-okText-live=d6e7f9eae781 p-cancelText-texts=1db02b51e374 f-cancelText-texts=e852491583a0 p-cancelText-live=7e045906a099 f-cancelText-live=e759761aa7ef f-icon-texts=8b6c3f77c175 f-icon-off=7c483150ef15 p-width=67299594ef1c f-width=81f7ee95c163 p-width-live=631561b63471 f-width-live=9f904ebc1c3d p-z-index=0857001f9182 f-z-index=9624f9ef72e1 p-z-index-live=2ece7823f7d4 f-z-index-live=7b5f001e42f5 p-open=adcd26e6df32 p-open-gone=660711a62f81 p-ok-type=684fbd80aa04 f-ok-type=40d1a7411d99 p-ok-type-live=750fdbb344bb f-ok-type-live=a631b6ad12a2 p-ok-props=d63fc096f328 f-ok-props=bd40322540c4 p-ok-props-live=9e28b0d8fe4a f-ok-props-live=ecd37c53f9aa p-cancel-props=b4d0053e6a6b f-cancel-props=18b77f84d3e4 p-cancel-props-live=a8d3026221a6 f-cancel-props-live=2dffe32a1313 p-loading=141f590e7860 p-close-on-ok=8743d1206fa8 f-ok-cancel=dafed378694a f-ok-cancel-off=9a09abe8579a p-closable=c314d6f5807b f-closable=aa6cb8faa95c p-closable-live=3361c07b577c f-closable-live=ddfc5819e4ce p-close-icon=99b3a07283d0 f-close-icon=b8096fc66c45 p-close-icon-none=2c58b6e3aa5f f-close-icon-none=d6075b826354 p-mask=4aa2674f2edd f-mask=506eda040bed p-mask-live=af577c97e5cc f-mask-live=5b2b35b09357 p-keyboard=a06018505710 f-keyboard=1d6579e81696 p-centered=df9f7a254d63 f-centered=573ef4b2c0ab p-container=c94ba1813157 f-container=4729daef5ac8 p-container-box=03fb07f6c19a p-destroy=f9fcaf37b64c p-force=b0b813a410b8 p-force-live=b56f75d869d1 p-focusable=ea015f1006d4 f-focusable=7f14e95d39fd p-focusable-live=35d9858c3f53 f-focusable-live=07d107d269ef p-scroll-lock=cfca0bf92a11 f-scroll-lock=8dad2f7b016f p-zoom=8d0b893e7d06 f-zoom=d9d4ef3ac975 p-render=894ec5b51182 p-render-none=26441927ecef p-class=2a8985164038 f-class=43431cc85487 p-style=e5089511f894 f-style=7e5d2b5d6ffe p-wrap-class=a780fd1fd4d7 f-wrap-class=df33e95b1329 p-class-names=cdce673477c7 f-class-names=a58c5e121f88 p-styles=ba0c04731ff4 f-styles=2a57d330039f m-confirm=8a134eb632cf m-many=1b2b37caa285 m-destroy-all=67ec8bccd552 m-destroy=de18870e7649 m-update=262e85febda1 m-then=56ca1db7e1b7 m-host=77c2d249aa72 p-title-numbers=2f48d963c0d5 p-footer-numbers=b8af0e5246f7 p-oktext-numbers=d8f1ec98b016 p-canceltext-numbers=a63cc02523b9 p-width-texts=fb16bd4c8c90 p-style-texts=8efc9fe0a462 f-footer-usual=e56759d032e5 f-oktype-usual=827ff1725608 f-okbuttonprops-usual=2b6a557d3a62 f-cancelbuttonprops-usual=c43bc43d3d04 f-closable-usual=87dbf86dd605 f-closeicon-usual=904da2f6e251 f-mask-usual=87e47f12a7f5 f-keyboard-usual=9110f7a4b5ad f-centered-usual=37f12cf74618 f-width-usual=52f2bbb6bc98 f-zindex-usual=b48b1b7c7d54 f-container-usual=3d79643b77ee f-focusable-usual=b1a574b89010 f-scrolllock-usual=cc91fa4b4fc1 f-style-usual=9f2fd6758f24 f-classnames-usual=96e7e8c6dc70 f-styles-usual=6d3895d66640 f-keyboard-many=83aacf146a55 f-centered-long=147e379e20f9 f-container-box=b697221195bc f-scroll-lock-many=8668c4c9eedf f-style-live=e6d196f228a0 f-class-names-live=19198e135d30 f-styles-live=1b591fd7de05 -->
