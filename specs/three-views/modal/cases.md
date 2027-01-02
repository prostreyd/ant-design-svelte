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

<!-- three-views runs: basic-1=9399f79fe713 basic-2=d1c8d79d26f0 basic-3=4a855987ce77 basic-4=6172e18bde48 basic-5=7eaa9b10a3b9 basic-6=1a5c337e0dde basic-7=2225aa385f95 async-1=5f23b64b0ca2 async-2=f5ca3cc49f43 async-3=925235e7ca7e async-4=88cd3b06b1b3 async-5=4cf209bd2c0e async-6=4e46be65c1aa async-7=25a567bf5991 footer-1=8bec1ff5edeb footer-2=d040836ff0dd footer-3=54db97236d9b footer-4=c23f2fd8a0a0 footer-5=7cedea6c552f footer-6=5f9db046de0a footer-7=ef1270203ac1 buttons-1=97ca00be8b58 buttons-2=77373469fc6a buttons-3=b7d85168f466 buttons-4=33c8de4bbad2 buttons-5=88a4321204e9 buttons-6=715d76b1d6d3 buttons-7=780772670de3 mask-1=4d63ef2cd87a mask-2=2e86c90a887d mask-3=33a44f21514a mask-4=41f5cfc06c0f mask-5=5e0ff61f77f1 mask-6=47791e7446c1 mask-7=3b02e586fa1e position-1=fa4c6a086e5f position-2=43224247af90 position-3=e3b738d43df8 position-4=ac69f4a9cd1e position-5=9b078487f667 position-6=381cbda50cce position-7=5a5765ce55e4 title-1=298ed0fdc9a6 title-2=d4b4c36704ce title-3=6edac81cd08f title-4=3f8fc2bf22a5 title-5=4ac634336820 title-6=6fc04d78b88d title-7=8231cdca3b3f long-1=84381707dd27 long-2=f14046f0a8f2 long-3=bcf31510a737 long-4=8d189637955a long-5=169ed315b4d8 long-6=d99043a8b7a9 long-7=f99377e73f4c nested-1=25d9abcae80c nested-2=f27d57683f76 nested-3=53eb57ac9973 nested-4=3b56b9c8c356 nested-5=a3ce291a2a53 nested-6=91d217361eca nested-7=ac8237061fea destroy-1=c613f6c78695 destroy-2=8f9a14b1854e destroy-3=2f99fe1dc9de destroy-4=106ec434dbd8 destroy-5=0549e2038153 destroy-6=756b3268025f destroy-7=9e8c1a1cdfbc container-1=25c531a34247 container-2=c0ab32e3fc1e container-3=240390358633 container-4=085aca8b5402 container-5=5eb4c20cac75 container-6=189782ef5122 container-7=619202aa1eec styling-1=1e4a2181e056 styling-2=2f9f8ad13da6 styling-3=309e2629b840 styling-4=73e9684008b5 styling-5=88e208c55150 styling-6=6eea3a0a1a85 styling-7=2102ee71a900 focusable-1=6ca5ac55bfb0 focusable-2=e7ee0bc2929b focusable-3=eefcb78891da focusable-4=19ee02ba7b79 focusable-5=b272bdf02af5 focusable-6=921c3901d39a focusable-7=2bef0d1e0893 render-1=20b2c09e542f render-2=d04d0d89c163 render-3=507eb02ff54f render-4=b0b235cd0347 render-5=3b93950618bc render-6=08f51a56279b render-7=79864e9b6242 select-1=81a983e65be1 select-2=e1d4594a8f92 select-3=e78b908bd6e2 select-4=9265408d3ec7 select-5=7e28215e3428 select-6=513359d78042 select-7=ef1668b50d88 static-1=941aafb928c8 static-2=54b4c034d7c6 static-3=d0204223c8bd static-4=dd44a4afc4d5 static-5=7bfb52a35f51 static-6=92d517496aa8 static-7=c69c4c12d4d3 await-1=9d45b282b154 await-2=7bbe6b09336d await-3=1a256c4fe2b7 await-4=96950652cf20 await-5=0e9eb712ebc3 await-6=b65cfbe8109f await-7=347b0e3e54f4 promise-1=02f8406b3e3a promise-2=c9581c3f86a9 promise-3=cf835b6e3f9b promise-4=6d243386d150 promise-5=2dbf7eb46be3 promise-6=d37816e23dd2 promise-7=9b64d848bea0 update-1=d1e12f319892 update-2=5dfbc3b89a15 update-3=e1cb9f3a9387 update-4=bbf49a880e16 update-5=213a239e3cbf update-6=5003a547f71e update-7=88b167c8be07 host-1=962f5772a4ea host-2=6ef64b169533 host-3=349b72924691 host-4=6cc637787caa host-5=8c4d5405a160 host-6=f82b048f6a88 host-7=1961357b699c p-title-texts=3dfc55086c17 f-title-texts=253d7e9e2a20 p-title-live=10755bc83511 f-title-live=c6066ca8d065 p-children-none=03b113f5fa2f p-children-long=7199f6e8c896 p-children-only=73e9e29ef9f9 p-children-wide=9d2a220b06e1 f-content-texts=649235682370 f-content-only=b943b9b04b17 p-footer-texts=f755e7f98c07 f-footer-texts=0a457acc55d7 p-footer-live=47c5821b6d60 f-footer-live=c988ff99b25a p-okText-texts=bfdc15bfb44e f-okText-texts=dbef4f2c3aae p-okText-live=67d7b8c3e0d8 f-okText-live=a16bf87ed779 p-cancelText-texts=f9f1988c612c f-cancelText-texts=5dc288291e6b p-cancelText-live=16cfb8ace8c8 f-cancelText-live=63afd4243f53 f-icon-texts=b832fdbcb105 f-icon-off=c6a0c0199976 p-width=ec0bec90607c f-width=3c6438de5b93 p-width-live=5a55ba2db868 f-width-live=14b01d4494ea p-z-index=89e1218c1303 f-z-index=04fc1f952ee1 p-z-index-live=ef6398392321 f-z-index-live=f6e7708c8909 p-open=dea03e2a77f5 p-open-gone=0e9975a0113e p-ok-type=6b4e8569519f f-ok-type=8549f00d761b p-ok-type-live=b1dbb2eabde6 f-ok-type-live=50f604adda96 p-ok-props=293e258592e6 f-ok-props=32d7fc3c5068 p-ok-props-live=57387fc47060 f-ok-props-live=f14c69b51ee8 p-cancel-props=f4f453dccf74 f-cancel-props=8e531ff66f66 p-cancel-props-live=4a916ba2ac67 f-cancel-props-live=926a2b857702 p-loading=62ab73e55dc8 p-close-on-ok=a722c5fb501c f-ok-cancel=f1d59d291b43 f-ok-cancel-off=7089ae7c6978 p-closable=b8d89c4677dd f-closable=e7c5bef6c5ed p-closable-live=b945443a637e f-closable-live=5b637de8ac96 p-close-icon=935e2cb94489 f-close-icon=8e42ab56cfc4 p-close-icon-none=13c81175c9a6 f-close-icon-none=0b297d748d4c p-mask=162d3c6f61e6 f-mask=7ae88a7fc19a p-mask-live=bf11a58a0e5d f-mask-live=308fbc51a2c3 p-keyboard=02ae808f922e f-keyboard=25b7fa2ca99b p-centered=48b3faf42ca8 f-centered=5932e0c9fe56 p-container=7c28968ed309 f-container=4c445dc0189f p-container-box=45889a142377 p-destroy=f7aa428d493b p-force=5c9654d688dc p-force-live=70a569790f98 p-focusable=29950ad2260b f-focusable=fcbf036d9d6f p-focusable-live=8cc44e757391 f-focusable-live=c49acea42d7e p-scroll-lock=581dd9a72e72 f-scroll-lock=48d61d62dc56 p-zoom=f34ce42cfe4c f-zoom=62333e9299e0 p-render=eac648933860 p-render-none=6776aa6c086c p-class=4ec708b30602 f-class=5c5d677ded31 p-style=ed3f4b8e6846 f-style=3b9c98e96476 p-wrap-class=b9a0690543a6 f-wrap-class=77a4ece07258 p-class-names=69df76afe4df f-class-names=6ef0590df97a p-styles=b3b5eea9779c f-styles=4b43cca04701 m-confirm=56c7958a7450 m-many=5d8f8d0f442a m-destroy-all=04ca406961d3 m-destroy=a3ece796f5e0 m-update=5cc77c11a10b m-then=9e5b56649646 m-host=494d18070a43 p-title-numbers=ce5762c7452d p-footer-numbers=6c2d0eb8cea5 p-oktext-numbers=2aca73b5ef3a p-canceltext-numbers=5e0c88a24d73 p-width-texts=0d5c666ed85e p-style-texts=aa619691e9af f-footer-usual=741ed9e85a89 f-oktype-usual=00159a6c9531 f-okbuttonprops-usual=d6796a361621 f-cancelbuttonprops-usual=2b3edc4c7cc8 f-closable-usual=e6afceff6bf2 f-closeicon-usual=e8c4c274a615 f-mask-usual=01ab70574e81 f-keyboard-usual=65ca031eef60 f-centered-usual=f83823697194 f-width-usual=558c68cf102e f-zindex-usual=da1646ba9d42 f-container-usual=fba22250791b f-focusable-usual=3af21ff04bbf f-scrolllock-usual=06cf8ad79a66 f-style-usual=85ec64fefe9c f-classnames-usual=24a336e389a0 f-styles-usual=9b5ae20f3c41 f-keyboard-many=021b0bbf40d6 f-centered-long=8376ef252a22 f-container-box=82b8f2d58de2 f-scroll-lock-many=42b376b4b6af f-style-live=e8b33dcb277f f-class-names-live=edfde1d65907 f-styles-live=29fdbd7e59b2 -->
