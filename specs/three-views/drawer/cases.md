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

<!-- three-views runs: basic-1=a7074677162c basic-2=bbfce2f7d361 basic-3=f98b440e5c00 basic-4=5d7df64fcdbe basic-5=634bbabb61bd basic-6=70b612c025e8 basic-7=f134cd7b5218 placement-1=881c49ff41ff placement-2=a504efeb8722 placement-3=a5a949201de6 placement-4=846f57c92016 placement-5=f3f2e8c87b38 placement-6=ee71eca75881 placement-7=c28f43ccaca9 size-1=113947d5fa54 size-2=d4ad6f08bd1c size-3=a1f6c8e5890d size-4=d8d8f3be1d43 size-5=f0aced016551 size-6=baa0238c1488 size-7=5ae5f7fa6a1e header-1=9fd569e12bfb header-2=3c827256e0b1 header-3=b0e16c664759 header-4=223b2e921e4a header-5=f395535158f6 header-6=91203bde0820 header-7=8905af168a66 footer-1=0c6821be2b34 footer-2=f800c18cb3cb footer-3=7a72fdbbe2ba footer-4=bb7130161355 footer-5=6c0d12db1e71 footer-6=1aedd821336c footer-7=90d0077be33c form-1=e8087e0843c2 form-2=e0dfb1f81055 form-3=69549b8e7c82 form-4=38eb931e5dfa form-5=08772864b563 form-6=33b2d334fd82 form-7=ad973b8abb8e mask-1=479b76dd7859 mask-2=1838ba77d1a2 mask-3=95cdd2d77b53 mask-4=e49d5c0986c7 mask-5=881ef6d8c241 mask-6=8807f4f1f81d mask-7=219445023b41 nested-1=3821b774f844 nested-2=ffec0b6b3760 nested-3=5a821eeeddaf nested-4=c0e71cb08a29 nested-5=bcb3bb91d985 nested-6=a6ff762888f4 nested-7=60b0840bfcca container-1=bd11fce58ed4 container-2=dc64399ac381 container-3=af52d3690d6a container-4=679dd7b4fb7e container-5=9388bd664da7 container-6=a33dfe95e0cd container-7=3d203aefd169 destroy-1=88cd1f187424 destroy-2=dd654ac039b5 destroy-3=6a32b2c54c6e destroy-4=34c091804138 destroy-5=fbb2fed28f36 destroy-6=151693afaf13 destroy-7=b052bb33e068 styling-1=20783e6c525e styling-2=4c7a0b9a866d styling-3=6ba2204fcd0d styling-4=1ad3a2d340c1 styling-5=f719d58f075a styling-6=e4812daea364 styling-7=8be3e00a7c41 render-1=9fff37780d62 render-2=65bba4703fc1 render-3=19fde9b5b54c render-4=95a5dbc7284f render-5=2756cd9d1bf7 render-6=8173a0374803 render-7=d68083724ffe focusable-1=971ba55d0d35 focusable-2=87b0ccb02ecd focusable-3=1a2fe6dc237c focusable-4=2033e09294c9 focusable-5=05637b3236c2 focusable-6=4cc7f384edc0 focusable-7=dd9c2607286b select-1=204e5f89571d select-2=4f1fbfe3da00 select-3=8fe7c2e7a909 select-4=d14317c87797 select-5=e1d382e88568 select-6=c32333b8a911 select-7=1aa11032d912 long-1=7ab4ee81cb3c long-2=74d4d72859e9 long-3=26e2ec17b778 long-4=344dcfc5c427 long-5=08eb57f6135c long-6=54ddf99b8960 long-7=ad5c894bff1d resizable-1=4918c256672e resizable-2=7c799848ff93 resizable-3=01c68417fa91 resizable-4=8cc71cb8e8cd resizable-5=66225781e195 resizable-6=91c6e2645f04 resizable-7=0d28e3d027ff long-field-1=3609bd964e8e long-field-2=9d4c403af408 long-field-3=1befc30e1f99 long-field-4=1a9c44f0d3fa long-field-5=44d03c432116 long-field-6=df14af867d84 long-field-7=c73fad6c2178 v-open=95c1f1fd2387 v-open-live=fda8b601e012 v-title-long=56772d4c257c v-title-word=655541bd07e5 v-title-empty=c5029eb7ec41 v-title-spaces=f5ab32236959 v-title-hebrew=9ef3b1cf4957 v-title-zero=2845601e8234 v-title-negative=56aefea1c21d v-title-huge=9c4e31663812 v-title-big=22ae04c8e917 v-title-live=3805d5d41b09 v-extra-long=bfb5579e3ddd v-extra-word=8a57cd5282ea v-extra-empty=c4250e680d8f v-extra-spaces=234fe72a36aa v-extra-hebrew=4bf8f6281faf v-extra-zero=e6f9ad44907a v-extra-negative=798bdd9abb0e v-extra-huge=b41192f6a463 v-extra-big=6ce5d87a1411 v-extra-live=84e88b513ff9 v-footer-long=a0970900a4c6 v-footer-word=efb270e0acf4 v-footer-empty=d5baf3552641 v-footer-spaces=81fcb0c91db1 v-footer-hebrew=00d2180c4c14 v-footer-zero=c47ce0ed61ae v-footer-negative=b5081b8cec03 v-footer-huge=948bc38a1689 v-footer-big=2f5a56887653 v-footer-live=828d03bd4acb v-children-long=0cddd0340dc9 v-children-none=436c367367dc v-placement-x=f9f0f4cd00ec v-placement-top=ef59554aea7b v-placement-left=1b482611524f v-placement-live=75b33079ae8f v-size-zero=95cb7c81a2d7 v-size-negative=b3676a8f0003 v-size-huge=25241a4ea14c v-size-nan=3eeb2a5b4a7d v-size-word=3cfc49ab7d4e v-size-empty=bf977840deee v-size-spaces=5a4f3fb8a506 v-size-long=93d0c38c47a7 v-size-hebrew=30d715af1143 v-size-live=26ef394320e9 v-closable-empty=a87ca2379ae4 v-closable-icon=a65bd78f9454 v-closable-off=5ffee222617d v-closable-live=2d22f2cc4e95 v-closeicon-none=d0c2965090cf v-closeicon-big=7489545403d1 v-closeicon-live=e9bc7b06d7d0 v-mask-empty=37d78c6defd0 v-mask-live=b12c920e4aeb v-keyboard-esc=c0b6cb023ad5 v-keyboard-live=e8fcf38da181 v-push-nan=f02034e49102 v-push-negative=54075e6db92a v-push-huge=284b6f2a32ac v-push-empty=b44317e0eac4 v-zindex-zero=8ea42552ddc7 v-zindex-negative=06810439cd2c v-zindex-huge=c70e3786da65 v-zindex-nan=ef8dc47f0613 v-zindex-live=4457bdf2b104 v-container-selector=158dba06c3bd v-container-empty=523adcacf588 v-container-spaces=7e39fb25c5f3 v-container-long=12d7869dfade v-container-hebrew=47d5ede18ccd v-destroyonhidden-move=332925f0a108 v-destroyonhidden-live=68eedb9cdb48 v-forcerender=765c29931357 v-forcerender-live=35dbec5f3526 v-focusable-empty=9ca3fa1ce57d v-focusable-live=72e64e1771dc v-resizable-keys=5f7647f69151 v-resizable-live=313c42a26dd3 v-maxsize-zero=d6ad2aba353d v-maxsize-negative=014b2ead298c v-maxsize-huge=4fc5b7e7abd8 v-maxsize-nan=01cbefd348c6 v-maxsize-live=cbe8b71fff28 v-minsize-zero=2b347dcfda26 v-minsize-negative=c8f381595fcd v-minsize-huge=9ab0cdca4d8e v-minsize-nan=3f48e2d374ea v-minsize-live=258aaeff407d v-drawerrender=efcbff69e62c v-drawerrender-live=57166f6288b2 v-style-empty=93f6df3c647e v-style-spaces=95adf43ab86b v-style-rtl=e93d723f77fc v-style-long=8b7ddb67279e v-style-live=4b09f0815f43 v-rootstyle-empty=d1688c9aae12 v-rootstyle-spaces=c24ed4c4e61d v-rootstyle-rtl=dbe3d3e462ff v-rootstyle-long=f8e11c601e83 v-rootstyle-live=edd033f16f67 v-classnames-empty=ddf32c845347 v-classnames-live=5159edca0224 v-styles-large=8a4b314d4521 v-styles-live=912e4b12cea4 -->
