# Three views: Drawer, scenarios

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
| basic-1 | typical | `basic`, `open` (prop), `title` (prop), `children` (prop) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `open` (prop), `title` (prop), `children` (prop) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `open` (prop), `title` (prop), `children` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| placement-1 | typical | `placement`, `placement` (prop) | Look at the example | every part in its place, nothing cut | ok |
| placement-2 | typical | `placement`, `placement` (prop) | Use the example as it is meant | it does what it says | ok |
| placement-3 | middle | `placement` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement`, `placement` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| placement-5 | edge [forced-colors, keyboard-only, tab-back] | `placement` | Tab through the example in forced colors and back | every stop has an outline | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| placement-7 | edge [double-click, rapid] | `placement` | Every button pressed twice at once | no error | ok |
| size-1 | typical | `size`, `size` (prop) | Look at the example | every part in its place, nothing cut | ok |
| size-2 | typical | `size`, `size` (prop) | Use the example as it is meant | it does what it says | ok |
| size-3 | middle | `size` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| size-4 | edge [rtl] | `size`, `size` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| size-5 | edge [forced-colors, keyboard-only, tab-back] | `size` | Tab through the example in forced colors and back | every stop has an outline | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| size-7 | edge [double-click, rapid] | `size` | Every button pressed twice at once | no error | ok |
| header-1 | typical | `header`, `extra` (prop), `closable` (prop), `closeIcon` (prop) | Look at the example | every part in its place, nothing cut | ok |
| header-2 | typical | `header`, `extra` (prop), `closable` (prop), `closeIcon` (prop) | Use the example as it is meant | it does what it says | ok |
| header-3 | middle | `header` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| header-4 | edge [rtl] | `header`, `extra` (prop), `closable` (prop), `closeIcon` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| header-5 | edge [forced-colors, keyboard-only, tab-back] | `header` | Tab through the example in forced colors and back | every stop has an outline | ok |
| header-6 | edge [zoom-200, large-font] | `header` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| header-7 | edge [double-click, rapid] | `header` | Every button pressed twice at once | no error | ok |
| footer-1 | typical | `footer`, `footer` (prop) | Look at the example | every part in its place, nothing cut | ok |
| footer-2 | typical | `footer`, `footer` (prop) | Use the example as it is meant | it does what it says | ok |
| footer-3 | middle | `footer` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| footer-4 | edge [rtl] | `footer`, `footer` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| footer-5 | edge [forced-colors, keyboard-only, tab-back] | `footer` | Tab through the example in forced colors and back | every stop has an outline | ok |
| footer-6 | edge [zoom-200, large-font] | `footer` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| footer-7 | edge [double-click, rapid] | `footer` | Every button pressed twice at once | no error | ok |
| form-1 | typical | `form`, `size` (prop) | Look at the example | every part in its place, nothing cut | ok |
| form-2 | typical | `form`, `size` (prop) | Use the example as it is meant | it does what it says | ok |
| form-3 | middle | `form` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| form-4 | edge [rtl] | `form`, `size` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| form-5 | edge [forced-colors, keyboard-only, tab-back] | `form` | Tab through the example in forced colors and back | every stop has an outline | ok |
| form-6 | edge [zoom-200, large-font] | `form` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| form-7 | edge [double-click, rapid] | `form` | Every button pressed twice at once | no error | ok |
| mask-1 | typical | `mask`, `mask` (prop), `keyboard` (prop) | Look at the example | every part in its place, nothing cut | ok |
| mask-2 | typical | `mask`, `mask` (prop), `keyboard` (prop) | Use the example as it is meant | it does what it says | ok |
| mask-3 | middle | `mask` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| mask-4 | edge [rtl] | `mask`, `mask` (prop), `keyboard` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| mask-5 | edge [forced-colors, keyboard-only, tab-back] | `mask` | Tab through the example in forced colors and back | every stop has an outline | ok |
| mask-6 | edge [zoom-200, large-font] | `mask` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| mask-7 | edge [double-click, rapid] | `mask` | Every button pressed twice at once | no error | ok |
| nested-1 | typical | `nested`, `push` (prop) | Look at the example | every part in its place, nothing cut | ok |
| nested-2 | typical | `nested`, `push` (prop) | Use the example as it is meant | it does what it says | ok |
| nested-3 | middle | `nested` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| nested-4 | edge [rtl] | `nested`, `push` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| nested-5 | edge [forced-colors, keyboard-only, tab-back] | `nested` | Tab through the example in forced colors and back | every stop has an outline | ok |
| nested-6 | edge [zoom-200, large-font] | `nested` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| nested-7 | edge [double-click, rapid] | `nested` | Every button pressed twice at once | no error | ok |
| container-1 | typical | `container`, `container` (prop) | Look at the example | every part in its place, nothing cut | ok |
| container-2 | typical | `container`, `container` (prop) | Use the example as it is meant | it does what it says | ok |
| container-3 | middle | `container` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| container-4 | edge [rtl] | `container`, `container` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| container-5 | edge [forced-colors, keyboard-only, tab-back] | `container` | Tab through the example in forced colors and back | every stop has an outline | ok |
| container-6 | edge [zoom-200, large-font] | `container` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| container-7 | edge [double-click, rapid] | `container` | Every button pressed twice at once | no error | ok |
| destroy-1 | typical | `destroy`, `destroyOnHidden` (prop), `forceRender` (prop) | Look at the example | every part in its place, nothing cut | ok |
| destroy-2 | typical | `destroy`, `destroyOnHidden` (prop), `forceRender` (prop) | Use the example as it is meant | it does what it says | ok |
| destroy-3 | middle | `destroy` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| destroy-4 | edge [rtl] | `destroy`, `destroyOnHidden` (prop), `forceRender` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| destroy-5 | edge [forced-colors, keyboard-only, tab-back] | `destroy` | Tab through the example in forced colors and back | every stop has an outline | ok |
| destroy-6 | edge [zoom-200, large-font] | `destroy` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| destroy-7 | edge [double-click, rapid] | `destroy` | Every button pressed twice at once | no error | ok |
| styling-1 | typical | `styling`, `class` (prop), `style` (prop), `rootClassName` (prop), `rootStyle` (prop), `zIndex` (prop), `classNames` (prop), `styles` (prop) | Look at the example | every part in its place, nothing cut | ok |
| styling-2 | typical | `styling`, `class` (prop), `style` (prop), `rootClassName` (prop), `rootStyle` (prop), `zIndex` (prop), `classNames` (prop), `styles` (prop) | Use the example as it is meant | it does what it says | ok |
| styling-3 | middle | `styling` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| styling-4 | edge [rtl] | `styling`, `class` (prop), `style` (prop), `rootClassName` (prop), `rootStyle` (prop), `zIndex` (prop), `classNames` (prop), `styles` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| styling-5 | edge [forced-colors, keyboard-only, tab-back] | `styling` | Tab through the example in forced colors and back | every stop has an outline | ok |
| styling-6 | edge [zoom-200, large-font] | `styling` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| styling-7 | edge [double-click, rapid] | `styling` | Every button pressed twice at once | no error | ok |
| render-1 | typical | `render`, `drawerRender` (prop) | Look at the example | every part in its place, nothing cut | ok |
| render-2 | typical | `render`, `drawerRender` (prop) | Use the example as it is meant | it does what it says | ok |
| render-3 | middle | `render` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| render-4 | edge [rtl] | `render`, `drawerRender` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| render-5 | edge [forced-colors, keyboard-only, tab-back] | `render` | Tab through the example in forced colors and back | every stop has an outline | ok |
| render-6 | edge [zoom-200, large-font] | `render` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| render-7 | edge [double-click, rapid] | `render` | Every button pressed twice at once | no error | ok |
| focusable-1 | typical | `focusable`, `focusable` (prop) | Look at the example | every part in its place, nothing cut | ok |
| focusable-2 | typical | `focusable`, `focusable` (prop) | Use the example as it is meant | it does what it says | ok |
| focusable-3 | middle | `focusable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| focusable-4 | edge [rtl] | `focusable`, `focusable` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| focusable-5 | edge [forced-colors, keyboard-only, tab-back] | `focusable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| focusable-6 | edge [zoom-200, large-font] | `focusable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| focusable-7 | edge [double-click, rapid] | `focusable` | Every button pressed twice at once | no error | ok |
| select-1 | typical | `select`, `children` (prop) | Look at the example | every part in its place, nothing cut | ok |
| select-2 | typical | `select`, `children` (prop) | Use the example as it is meant | it does what it says | ok |
| select-3 | middle | `select` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| select-4 | edge [rtl] | `select`, `children` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| select-5 | edge [forced-colors, keyboard-only, tab-back] | `select` | Tab through the example in forced colors and back | every stop has an outline | ok |
| select-6 | edge [zoom-200, large-font] | `select` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| select-7 | edge [double-click, rapid] | `select` | Every button pressed twice at once | no error | ok |
| long-1 | typical | `long`, `children` (prop), `footer` (prop) | Look at the example | every part in its place, nothing cut | ok |
| long-2 | typical | `long`, `children` (prop), `footer` (prop) | Use the example as it is meant | it does what it says | ok |
| long-3 | middle | `long` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| long-4 | edge [rtl] | `long`, `children` (prop), `footer` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| long-5 | edge [forced-colors, keyboard-only, tab-back] | `long` | Tab through the example in forced colors and back | every stop has an outline | ok |
| long-6 | edge [zoom-200, large-font] | `long` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| long-7 | edge [double-click, rapid] | `long` | Every button pressed twice at once | no error | ok |
| resizable-1 | typical | `resizable`, `resizable` (prop), `minSize` (prop), `maxSize` (prop) | Look at the example | every part in its place, nothing cut | ok |
| resizable-2 | typical | `resizable`, `resizable` (prop), `minSize` (prop), `maxSize` (prop) | Use the example as it is meant | it does what it says | ok |
| resizable-3 | middle | `resizable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| resizable-4 | edge [rtl] | `resizable`, `resizable` (prop), `minSize` (prop), `maxSize` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| resizable-5 | edge [forced-colors, keyboard-only, tab-back] | `resizable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| resizable-6 | edge [zoom-200, large-font] | `resizable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| resizable-7 | edge [double-click, rapid] | `resizable` | Every button pressed twice at once | no error | ok |
| long-field-1 | typical | `long-field`, `children` (prop) | Look at the example | every part in its place, nothing cut | ok |
| long-field-2 | typical | `long-field`, `children` (prop) | Use the example as it is meant | it does what it says | ok |
| long-field-3 | middle | `long-field` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| long-field-4 | edge [rtl] | `long-field`, `children` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| long-field-5 | edge [forced-colors, keyboard-only, tab-back] | `long-field` | Tab through the example in forced colors and back | every stop has an outline | ok |
| long-field-6 | edge [zoom-200, large-font] | `long-field` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| long-field-7 | edge [double-click, rapid] | `long-field` | Every button pressed twice at once | no error | ok |
| v-open | edge [wrong-value] | `open` (prop) | `undefined` and `null` | nothing is open | ok |
| v-open-live | edge [live-change, rapid, mid-animation] | `open` (prop) | Opened and closed five times while it moves | it ends closed | ok |
| v-title-long | edge [long-text] | `title` (prop) | A sentence | the title, the cross and the words beside them have room of their own | ok |
| v-title-word | edge [no-spaces] | `title` (prop) | A word of 90 letters | the title, the cross and the words beside them have room of their own | ok |
| v-title-empty | edge [empty] | `title` (prop) | An empty text | the title, the cross and the words beside them have room of their own | ok |
| v-title-spaces | edge [only-spaces] | `title` (prop) | Spaces | the title, the cross and the words beside them have room of their own | ok |
| v-title-hebrew | edge [rtl] | `title` (prop) | Hebrew | the title, the cross and the words beside them have room of their own | ok |
| v-title-zero | edge [zero] | `title` (prop) | The number 0 | the title, the cross and the words beside them have room of their own | ok |
| v-title-negative | edge [negative] | `title` (prop) | The number -5 | the title, the cross and the words beside them have room of their own | ok |
| v-title-huge | edge [huge] | `title` (prop) | The number 1000000 | the title, the cross and the words beside them have room of their own | ok |
| v-title-big | edge [long-item] | `title` (prop) | A picture of 100 px | the title, the cross and the words beside them have room of their own | ok |
| v-title-live | edge [live-change, rapid] | `title` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-extra-long | edge [long-text] | `extra` (prop) | A sentence | the title, the cross and the words beside them have room of their own | ok |
| v-extra-word | edge [no-spaces] | `extra` (prop) | A word of 90 letters | the title, the cross and the words beside them have room of their own | ok |
| v-extra-empty | edge [empty] | `extra` (prop) | An empty text | the title, the cross and the words beside them have room of their own | ok |
| v-extra-spaces | edge [only-spaces] | `extra` (prop) | Spaces | the title, the cross and the words beside them have room of their own | ok |
| v-extra-hebrew | edge [rtl] | `extra` (prop) | Hebrew | the title, the cross and the words beside them have room of their own | ok |
| v-extra-zero | edge [zero] | `extra` (prop) | The number 0 | the title, the cross and the words beside them have room of their own | ok |
| v-extra-negative | edge [negative] | `extra` (prop) | The number -5 | the title, the cross and the words beside them have room of their own | ok |
| v-extra-huge | edge [huge] | `extra` (prop) | The number 1000000 | the title, the cross and the words beside them have room of their own | ok |
| v-extra-big | edge [long-item] | `extra` (prop) | A picture of 100 px | the title, the cross and the words beside them have room of their own | ok |
| v-extra-live | edge [live-change, rapid] | `extra` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-footer-long | edge [long-text] | `footer` (prop) | A sentence | the title, the cross and the words beside them have room of their own | ok |
| v-footer-word | edge [no-spaces] | `footer` (prop) | A word of 90 letters | the title, the cross and the words beside them have room of their own | ok |
| v-footer-empty | edge [empty] | `footer` (prop) | An empty text | the title, the cross and the words beside them have room of their own | ok |
| v-footer-spaces | edge [only-spaces] | `footer` (prop) | Spaces | the title, the cross and the words beside them have room of their own | ok |
| v-footer-hebrew | edge [rtl] | `footer` (prop) | Hebrew | the title, the cross and the words beside them have room of their own | ok |
| v-footer-zero | edge [zero] | `footer` (prop) | The number 0 | the title, the cross and the words beside them have room of their own | ok |
| v-footer-negative | edge [negative] | `footer` (prop) | The number -5 | the title, the cross and the words beside them have room of their own | ok |
| v-footer-huge | edge [huge] | `footer` (prop) | The number 1000000 | the title, the cross and the words beside them have room of their own | ok |
| v-footer-big | edge [long-item] | `footer` (prop) | A picture of 100 px | the title, the cross and the words beside them have room of their own | ok |
| v-footer-live | edge [live-change, rapid] | `footer` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-children-long | edge [long-text, no-spaces] | `children` (prop) | A sentence and a word of 90 letters | they wrap or the body scrolls | ok |
| v-children-none | edge [no-items] | `children` (prop) | Nothing | an empty body | ok |
| v-placement-x | edge [wrong-value] | `placement` (prop) | `x` with a long text | the panel is at an edge of the screen | ok |
| v-placement-top | edge [long-text] | `placement` (prop) | `top` with a long text | the panel is at an edge of the screen | ok |
| v-placement-left | edge [long-text] | `placement` (prop) | `left` with a long text | the panel is at an edge of the screen | ok |
| v-placement-live | edge [live-change, rapid] | `placement` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-size-zero | edge [zero] | `size` (prop) | `0` | a panel that can be read and closed | ok |
| v-size-negative | edge [negative] | `size` (prop) | `-5` | a panel that can be read and closed | ok |
| v-size-huge | edge [huge] | `size` (prop) | `1000000` | a panel that can be read and closed | ok |
| v-size-nan | edge [wrong-value] | `size` (prop) | `NaN` | a panel that can be read and closed | ok |
| v-size-word | edge [wrong-value] | `size` (prop) | `'x'` | a panel that can be read and closed | ok |
| v-size-empty | edge [empty] | `size` (prop) | `''` | a panel that can be read and closed | ok |
| v-size-spaces | edge [only-spaces] | `size` (prop) | `'  '` | a panel that can be read and closed | ok |
| v-size-long | edge [long-text] | `size` (prop) | `LONG` | a panel that can be read and closed | ok |
| v-size-hebrew | edge [rtl] | `size` (prop) | `'טקסט בעברית'` | a panel that can be read and closed | ok |
| v-size-live | edge [live-change, rapid] | `size` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-closable-empty | edge [wrong-value] | `closable` (prop) | `{}` | the title keeps room | ok |
| v-closable-icon | edge [no-items] | `closable` (prop) | `{ closeIcon: none }` | the title keeps room | ok |
| v-closable-off | edge [disabled-mix] | `closable` (prop) | `{ disabled: true, placement: "end" }` | the title keeps room | ok |
| v-closable-live | edge [live-change, rapid] | `closable` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-closeicon-none | edge [no-items] | `closeIcon` (prop) | `none` | the title keeps room | ok |
| v-closeicon-big | edge [long-item] | `closeIcon` (prop) | `big` | the title keeps room | ok |
| v-closeicon-live | edge [live-change, rapid] | `closeIcon` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-mask-empty | edge [wrong-value] | `mask` (prop) | `{}` | the page is dimmed | ok |
| v-mask-live | edge [live-change, rapid] | `mask` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-keyboard-esc | edge [keyboard-only] | `keyboard` (prop) | `false` and Escape | it stays open | ok |
| v-keyboard-live | edge [live-change, rapid] | `keyboard` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-push-nan | edge [wrong-value] | `push` (prop) | `{ distance: NaN }` with a second drawer | both can be closed | ok |
| v-push-negative | edge [negative] | `push` (prop) | `{ distance: -500 }` with a second drawer | both can be closed | ok |
| v-push-huge | edge [huge] | `push` (prop) | `{ distance: 1000000 }` with a second drawer | both can be closed | ok |
| v-push-empty | edge [no-items] | `push` (prop) | `{}` with a second drawer | both can be closed | ok |
| v-zindex-zero | edge [zero] | `zIndex` (prop) | `0` | it is drawn | ok |
| v-zindex-negative | edge [negative] | `zIndex` (prop) | `-5` | it is drawn | ok |
| v-zindex-huge | edge [huge] | `zIndex` (prop) | `1000000` | it is drawn | ok |
| v-zindex-nan | edge [wrong-value] | `zIndex` (prop) | `NaN` | it is drawn | ok |
| v-zindex-live | edge [live-change, rapid] | `zIndex` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-container-selector | edge [wrong-value] | `container` (prop) | `'#nope'` | it is in the page, no error | ok |
| v-container-empty | edge [empty] | `container` (prop) | `''` | it is in the page, no error | ok |
| v-container-spaces | edge [only-spaces] | `container` (prop) | `'  '` | it is in the page, no error | ok |
| v-container-long | edge [long-text] | `container` (prop) | `LONG` | it is in the page, no error | ok |
| v-container-hebrew | edge [rtl] | `container` (prop) | `'טקסט בעברית'` | it is in the page, no error | ok |
| v-destroyonhidden-move | edge [mid-animation, rapid] | `destroyOnHidden` (prop) | Closed and opened while it moves | it is open | ok |
| v-destroyonhidden-live | edge [live-change] | `destroyOnHidden` (prop) | Switched while it is open | no error | ok |
| v-forcerender | edge [no-items] | `forceRender` (prop) | Closed, with nothing in it | nothing is seen | ok |
| v-forcerender-live | edge [live-change] | `forceRender` (prop) | Switched while it is closed | nothing is seen | ok |
| v-focusable-empty | edge [wrong-value, tab-back] | `focusable` (prop) | `{}`, Tab and Shift+Tab | the focus stays inside | ok |
| v-focusable-live | edge [live-change, rapid] | `focusable` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-resizable-keys | edge [keyboard-only, rapid] | `resizable` (prop) | A hundred presses of the arrow to each side | a panel that can be read | ok |
| v-resizable-live | edge [live-change, rapid] | `resizable` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-maxsize-zero | edge [zero] | `maxSize` (prop) | `0`, the edge moved by the keys | a panel that can be read | ok |
| v-maxsize-negative | edge [negative] | `maxSize` (prop) | `-5`, the edge moved by the keys | a panel that can be read | ok |
| v-maxsize-huge | edge [huge] | `maxSize` (prop) | `1000000`, the edge moved by the keys | a panel that can be read | ok |
| v-maxsize-nan | edge [wrong-value] | `maxSize` (prop) | `NaN`, the edge moved by the keys | a panel that can be read | ok |
| v-maxsize-live | edge [live-change, rapid] | `maxSize` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-minsize-zero | edge [zero] | `minSize` (prop) | `0`, the edge moved by the keys | a panel that can be read | ok |
| v-minsize-negative | edge [negative] | `minSize` (prop) | `-5`, the edge moved by the keys | a panel that can be read | ok |
| v-minsize-huge | edge [huge] | `minSize` (prop) | `1000000`, the edge moved by the keys | a panel that can be read | ok |
| v-minsize-nan | edge [wrong-value] | `minSize` (prop) | `NaN`, the edge moved by the keys | a panel that can be read | ok |
| v-minsize-live | edge [live-change, rapid] | `minSize` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-drawerrender | edge [no-items] | `drawerRender` (prop) | A snippet that draws nothing | an empty panel, no error | ok |
| v-drawerrender-live | edge [live-change, rapid] | `drawerRender` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-style-empty | edge [empty] | `style` (prop) | `empty` | the usual look but for the style | ok |
| v-style-spaces | edge [only-spaces] | `style` (prop) | `spaces` | the usual look but for the style | ok |
| v-style-rtl | edge [rtl] | `style` (prop) | `rtl` | the usual look but for the style | ok |
| v-style-long | edge [long-text, large-font] | `style` (prop) | `long` | the usual look but for the style | ok |
| v-style-live | edge [live-change, rapid] | `style` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-rootstyle-empty | edge [empty] | `rootStyle` (prop) | `empty` | the usual look but for the style | ok |
| v-rootstyle-spaces | edge [only-spaces] | `rootStyle` (prop) | `spaces` | the usual look but for the style | ok |
| v-rootstyle-rtl | edge [rtl] | `rootStyle` (prop) | `rtl` | the usual look but for the style | ok |
| v-rootstyle-long | edge [long-text, large-font] | `rootStyle` (prop) | `long` | the usual look but for the style | ok |
| v-rootstyle-live | edge [live-change, rapid] | `rootStyle` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-classnames-empty | edge [empty, wrong-value] | `classNames` (prop) | Empty names, an unknown part | no error | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |
| v-styles-large | edge [large-font] | `styles` (prop) | Letters of 28 px in the title | the cross keeps its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (prop) | Changed five times in a row while it is open | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=ec7dc2242e46 basic-2=42e1f9596fe3 basic-3=9b91a41c81e0 basic-4=8c6d5c83bb73 basic-5=254bdb891276 basic-6=7446ff1580e7 basic-7=660b678aec93 placement-1=410f049e3b35 placement-2=8565dfc7e8ec placement-3=d27a92ea59c0 placement-4=c3ae6139b2b6 placement-5=54830a8d20ba placement-6=18235339c69d placement-7=e5cc0ee8d7ad size-1=f31027143a0b size-2=b09e443db074 size-3=244edd8a05ae size-4=c5f697da7210 size-5=3baf07342c35 size-6=528880fe1382 size-7=83b079c44a50 header-1=c29814ca0d53 header-2=db5dc7cbffa3 header-3=f1a370aa247d header-4=c95fd626c80b header-5=46f64691630e header-6=e4ecd44a30aa header-7=d65a2e3fd028 footer-1=d7fa3a5f9023 footer-2=e51dd29394e6 footer-3=c79f1a94b810 footer-4=1a6f40f4b7f4 footer-5=0bedb7fc9709 footer-6=4dd0bc8603ae footer-7=7fccf20ca186 form-1=8d6ed64f7f8e form-2=1efe8269baa1 form-3=2aff2a11f3c7 form-4=a0597aed0144 form-5=4943bc4560c9 form-6=e7574215ee01 form-7=5e5908e35d5a mask-1=7345818815de mask-2=03ba83e68cf6 mask-3=1b8074269b0a mask-4=1147ce1a985a mask-5=b79ed8e82565 mask-6=4ca462733b15 mask-7=e8bc3f77aab4 nested-1=56dc954b379c nested-2=1721f3a0658c nested-3=95976f0a94db nested-4=ad4573afc07a nested-5=a04b79d49abe nested-6=bb64ffda0c81 nested-7=dc105e3612c1 container-1=dbd3895cee76 container-2=d76700dc715a container-3=71d5ec70de05 container-4=1367c09fa6b8 container-5=822ebe75ccb2 container-6=6fdb8ac86e26 container-7=a127894d3dc0 destroy-1=7cf9a786aa98 destroy-2=5cbb128d15a7 destroy-3=07a0b7c2d2f6 destroy-4=a34373ff7281 destroy-5=2d4e71ce5887 destroy-6=6ce8a3040d27 destroy-7=91a3f2696f60 styling-1=60e254dd09c9 styling-2=0fb564b19392 styling-3=f5cdfe3993d8 styling-4=f8821703ab1c styling-5=693cd6e0ad5f styling-6=c172fbe63fd0 styling-7=ec77a22cea28 render-1=f4099c6a8794 render-2=3355fc294226 render-3=42502b447f9a render-4=83f7a2245e65 render-5=845e780eb02f render-6=7c4775b5e4f4 render-7=b32e5ba009eb focusable-1=abd6b17d7cdc focusable-2=21cf8dcff144 focusable-3=ec325fe6f389 focusable-4=23300aa795ac focusable-5=b6700d7838f0 focusable-6=fe254c26f081 focusable-7=68e55538e313 select-1=b5a1bf3d4b4d select-2=bf92cab423ca select-3=12b5a4c7b710 select-4=3d7da34ac4c2 select-5=dff7bbba92b9 select-6=7d08e2f3e4ab select-7=a7a50c1afa56 long-1=09634e66a77f long-2=5672a7d532fd long-3=1ca4eb312205 long-4=3567844c043b long-5=8c75c90c8fd3 long-6=951eaaff2646 long-7=e0f209792641 resizable-1=d38652c94a17 resizable-2=607b954e1708 resizable-3=0634d9418c81 resizable-4=7747a1eb2f79 resizable-5=47fdf56a150e resizable-6=76f68f5f452e resizable-7=293af0ac2ead long-field-1=e3d984353793 long-field-2=c09d68b3a9e8 long-field-3=fa731a60ac03 long-field-4=ba3a91443016 long-field-5=ac745c4b4e03 long-field-6=bb230aef8209 long-field-7=68a91f34f891 v-open=b6b83a072db1 v-open-live=5d8a518e044e v-title-long=57e11cbc9395 v-title-word=4beed23c7580 v-title-empty=194b494ff538 v-title-spaces=5c9a328385bc v-title-hebrew=850fbefb7c35 v-title-zero=39e4394402a7 v-title-negative=df4c0499d512 v-title-huge=a28d8b95980b v-title-big=1a118bb867a1 v-title-live=8c5e4cc5abab v-extra-long=5d446838dd90 v-extra-word=364f9d5b69e4 v-extra-empty=32b8bfe15d10 v-extra-spaces=ad03ab331517 v-extra-hebrew=5a13c37d424e v-extra-zero=f36961f04c84 v-extra-negative=8ae8808b526e v-extra-huge=abb47a53651b v-extra-big=eb7ce82afcd4 v-extra-live=4f6562700eff v-footer-long=8dd4502f5a1d v-footer-word=009d3694f306 v-footer-empty=23ec278476fd v-footer-spaces=76df6794c15e v-footer-hebrew=22d34e80d7ea v-footer-zero=96c852da1eb6 v-footer-negative=a4b9900b599e v-footer-huge=f7e0a6e64fa2 v-footer-big=9c628dcfff3b v-footer-live=732a3912f1bd v-children-long=fe1b6a923480 v-children-none=41893a09e2d5 v-placement-x=ebe40e538e4d v-placement-top=3c06f0957fbc v-placement-left=f6558432ebe9 v-placement-live=d10d42ae36ac v-size-zero=d3aaaa637050 v-size-negative=c4d0f881d872 v-size-huge=cf622a1d2f0b v-size-nan=9d46a8140a93 v-size-word=58109987cc99 v-size-empty=525143cfb2c0 v-size-spaces=416a532600cc v-size-long=25bccc7fcf38 v-size-hebrew=9b2287a37501 v-size-live=2bfbc657a286 v-closable-empty=a5678382763d v-closable-icon=4f2f828f6416 v-closable-off=40dfacf74b5f v-closable-live=e4d4292aff24 v-closeicon-none=c105ac8d6625 v-closeicon-big=7260707cf294 v-closeicon-live=03aa07012604 v-mask-empty=8c93b40d2dcd v-mask-live=221b1242b797 v-keyboard-esc=b773b96501a3 v-keyboard-live=91eb5707b25f v-push-nan=67814c1edace v-push-negative=d2415906cd7a v-push-huge=2484a2694093 v-push-empty=b9e3ff9371b3 v-zindex-zero=afc97377b788 v-zindex-negative=46ae78459834 v-zindex-huge=4c9175c78a7b v-zindex-nan=4777db02240d v-zindex-live=6c8428a1e910 v-container-selector=0408e6da6439 v-container-empty=02c706fdeaab v-container-spaces=c36f3a413559 v-container-long=030d66f2955a v-container-hebrew=fd8cf126fce8 v-destroyonhidden-move=5a90f0bcbc81 v-destroyonhidden-live=893a7de1445e v-forcerender=fdd4b4d8221e v-forcerender-live=b83d7bc848b7 v-focusable-empty=918bdc83d2e1 v-focusable-live=8bb7decdd9ec v-resizable-keys=6c3e235e9101 v-resizable-live=b476d113c4bc v-maxsize-zero=6282528df6f4 v-maxsize-negative=0588f5b1c814 v-maxsize-huge=7207775e18a9 v-maxsize-nan=f0f7ca15c617 v-maxsize-live=c3cd91de3cb5 v-minsize-zero=ae261c49db4b v-minsize-negative=5f508367fc39 v-minsize-huge=199098c91c10 v-minsize-nan=70add188848c v-minsize-live=81e841fd3dc9 v-drawerrender=69a4797ed634 v-drawerrender-live=37af4450bff4 v-style-empty=0d0ee20f8471 v-style-spaces=dce11c4b93eb v-style-rtl=263912437bfe v-style-long=a0600f6c4df3 v-style-live=a2f93771ae95 v-rootstyle-empty=3c334e4cb73b v-rootstyle-spaces=9294fd1019f5 v-rootstyle-rtl=a885c627f419 v-rootstyle-long=31d6fc1d9e1d v-rootstyle-live=99a439cfd87c v-classnames-empty=2864b179023d v-classnames-live=a0851b5b8fbb v-styles-large=41f79516de8b v-styles-live=6f2a9e0ec7a9 -->
