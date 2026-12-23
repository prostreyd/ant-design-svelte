# Three views: Grid, scenarios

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
| basic-1 | typical | `basic`, `span` (col), `children` (col), `children` (row) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `span` (col), `children` (col), `children` (row) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `span` (col), `children` (col), `children` (row) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| gutter-1 | typical | `gutter`, `gutter` (row) | Look at the example | every part in its place, nothing cut | ok |
| gutter-2 | typical | `gutter`, `gutter` (row) | Use the example as it is meant | it does what it says | ok |
| gutter-3 | middle | `gutter` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| gutter-4 | edge [rtl] | `gutter`, `gutter` (row) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| gutter-5 | edge [forced-colors, keyboard-only, tab-back] | `gutter` | Tab through the example in forced colors and back | every stop has an outline | ok |
| gutter-6 | edge [zoom-200, large-font] | `gutter` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| gutter-7 | edge [double-click, rapid] | `gutter` | Every button pressed twice at once | no error | ok |
| offset-1 | typical | `offset`, `offset` (col) | Look at the example | every part in its place, nothing cut | ok |
| offset-2 | typical | `offset`, `offset` (col) | Use the example as it is meant | it does what it says | ok |
| offset-3 | middle | `offset` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| offset-4 | edge [rtl] | `offset`, `offset` (col) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| offset-5 | edge [forced-colors, keyboard-only, tab-back] | `offset` | Tab through the example in forced colors and back | every stop has an outline | ok |
| offset-6 | edge [zoom-200, large-font] | `offset` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| offset-7 | edge [double-click, rapid] | `offset` | Every button pressed twice at once | no error | ok |
| sort-1 | typical | `sort`, `push` (col), `pull` (col) | Look at the example | every part in its place, nothing cut | ok |
| sort-2 | typical | `sort`, `push` (col), `pull` (col) | Use the example as it is meant | it does what it says | ok |
| sort-3 | middle | `sort` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sort-4 | edge [rtl] | `sort`, `push` (col), `pull` (col) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| sort-5 | edge [forced-colors, keyboard-only, tab-back] | `sort` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sort-6 | edge [zoom-200, large-font] | `sort` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sort-7 | edge [double-click, rapid] | `sort` | Every button pressed twice at once | no error | ok |
| justify-1 | typical | `justify`, `justify` (row) | Look at the example | every part in its place, nothing cut | ok |
| justify-2 | typical | `justify`, `justify` (row) | Use the example as it is meant | it does what it says | ok |
| justify-3 | middle | `justify` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| justify-4 | edge [rtl] | `justify`, `justify` (row) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| justify-5 | edge [forced-colors, keyboard-only, tab-back] | `justify` | Tab through the example in forced colors and back | every stop has an outline | ok |
| justify-6 | edge [zoom-200, large-font] | `justify` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| justify-7 | edge [double-click, rapid] | `justify` | Every button pressed twice at once | no error | ok |
| align-1 | typical | `align`, `align` (row) | Look at the example | every part in its place, nothing cut | ok |
| align-2 | typical | `align`, `align` (row) | Use the example as it is meant | it does what it says | ok |
| align-3 | middle | `align` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| align-4 | edge [rtl] | `align`, `align` (row) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| align-5 | edge [forced-colors, keyboard-only, tab-back] | `align` | Tab through the example in forced colors and back | every stop has an outline | ok |
| align-6 | edge [zoom-200, large-font] | `align` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| align-7 | edge [double-click, rapid] | `align` | Every button pressed twice at once | no error | ok |
| order-1 | typical | `order`, `order` (col) | Look at the example | every part in its place, nothing cut | ok |
| order-2 | typical | `order`, `order` (col) | Use the example as it is meant | it does what it says | ok |
| order-3 | middle | `order` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| order-4 | edge [rtl] | `order`, `order` (col) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| order-5 | edge [forced-colors, keyboard-only, tab-back] | `order` | Tab through the example in forced colors and back | every stop has an outline | ok |
| order-6 | edge [zoom-200, large-font] | `order` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| order-7 | edge [double-click, rapid] | `order` | Every button pressed twice at once | no error | ok |
| flex-1 | typical | `flex`, `flex` (col) | Look at the example | every part in its place, nothing cut | ok |
| flex-2 | typical | `flex`, `flex` (col) | Use the example as it is meant | it does what it says | ok |
| flex-3 | middle | `flex` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| flex-4 | edge [rtl] | `flex`, `flex` (col) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| flex-5 | edge [forced-colors, keyboard-only, tab-back] | `flex` | Tab through the example in forced colors and back | every stop has an outline | ok |
| flex-6 | edge [zoom-200, large-font] | `flex` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| flex-7 | edge [double-click, rapid] | `flex` | Every button pressed twice at once | no error | ok |
| wrap-1 | typical | `wrap`, `wrap` (row) | Look at the example | every part in its place, nothing cut | ok |
| wrap-2 | typical | `wrap`, `wrap` (row) | Use the example as it is meant | it does what it says | ok |
| wrap-3 | middle | `wrap` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| wrap-4 | edge [rtl] | `wrap`, `wrap` (row) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| wrap-5 | edge [forced-colors, keyboard-only, tab-back] | `wrap` | Tab through the example in forced colors and back | every stop has an outline | ok |
| wrap-6 | edge [zoom-200, large-font] | `wrap` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| wrap-7 | edge [double-click, rapid] | `wrap` | Every button pressed twice at once | no error | ok |
| nested-1 | typical | `nested`, `gutter` (row) | Look at the example | every part in its place, nothing cut | ok |
| nested-2 | typical | `nested`, `gutter` (row) | Use the example as it is meant | it does what it says | ok |
| nested-3 | middle | `nested` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| nested-4 | edge [rtl] | `nested`, `gutter` (row) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| nested-5 | edge [forced-colors, keyboard-only, tab-back] | `nested` | Tab through the example in forced colors and back | every stop has an outline | ok |
| nested-6 | edge [zoom-200, large-font] | `nested` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| nested-7 | edge [double-click, rapid] | `nested` | Every button pressed twice at once | no error | ok |
| hidden-1 | typical | `hidden`, `xs` (col), `md` (col), `span` (col) | Look at the example | every part in its place, nothing cut | ok |
| hidden-2 | typical | `hidden`, `xs` (col), `md` (col), `span` (col) | Use the example as it is meant | it does what it says | ok |
| hidden-3 | middle | `hidden` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| hidden-4 | edge [rtl] | `hidden`, `xs` (col), `md` (col), `span` (col) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| hidden-5 | edge [forced-colors, keyboard-only, tab-back] | `hidden` | Tab through the example in forced colors and back | every stop has an outline | ok |
| hidden-6 | edge [zoom-200, large-font] | `hidden` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| hidden-7 | edge [double-click, rapid] | `hidden` | Every button pressed twice at once | no error | ok |
| responsive-1 | typical | `responsive`, `xs` (col), `sm` (col), `md` (col), `lg` (col), `xl` (col), `xxl` (col), `xxxl` (col) | Look at the example | every part in its place, nothing cut | ok |
| responsive-2 | typical | `responsive`, `xs` (col), `sm` (col), `md` (col), `lg` (col), `xl` (col), `xxl` (col), `xxxl` (col) | Use the example as it is meant | it does what it says | ok |
| responsive-3 | middle | `responsive` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| responsive-4 | edge [rtl] | `responsive`, `xs` (col), `sm` (col), `md` (col), `lg` (col), `xl` (col), `xxl` (col), `xxxl` (col) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| responsive-5 | edge [forced-colors, keyboard-only, tab-back] | `responsive` | Tab through the example in forced colors and back | every stop has an outline | ok |
| responsive-6 | edge [zoom-200, large-font] | `responsive` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| responsive-7 | edge [double-click, rapid] | `responsive` | Every button pressed twice at once | no error | ok |
| responsive-flex-1 | typical | `responsive-flex`, `xs` (col), `sm` (col), `md` (col), `lg` (col), `xl` (col), `flex` (size) | Look at the example | every part in its place, nothing cut | ok |
| responsive-flex-2 | typical | `responsive-flex`, `xs` (col), `sm` (col), `md` (col), `lg` (col), `xl` (col), `flex` (size) | Use the example as it is meant | it does what it says | ok |
| responsive-flex-3 | middle | `responsive-flex` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| responsive-flex-4 | edge [rtl] | `responsive-flex`, `xs` (col), `sm` (col), `md` (col), `lg` (col), `xl` (col), `flex` (size) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| responsive-flex-5 | edge [forced-colors, keyboard-only, tab-back] | `responsive-flex` | Tab through the example in forced colors and back | every stop has an outline | ok |
| responsive-flex-6 | edge [zoom-200, large-font] | `responsive-flex` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| responsive-flex-7 | edge [double-click, rapid] | `responsive-flex` | Every button pressed twice at once | no error | ok |
| responsive-more-1 | typical | `responsive-more`, `span` (size), `offset` (size), `push` (size), `pull` (size), `order` (size), `flex` (size) | Look at the example | every part in its place, nothing cut | ok |
| responsive-more-2 | typical | `responsive-more`, `span` (size), `offset` (size), `push` (size), `pull` (size), `order` (size), `flex` (size) | Use the example as it is meant | it does what it says | ok |
| responsive-more-3 | middle | `responsive-more` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| responsive-more-4 | edge [rtl] | `responsive-more`, `span` (size), `offset` (size), `push` (size), `pull` (size), `order` (size), `flex` (size) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| responsive-more-5 | edge [forced-colors, keyboard-only, tab-back] | `responsive-more` | Tab through the example in forced colors and back | every stop has an outline | ok |
| responsive-more-6 | edge [zoom-200, large-font] | `responsive-more` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| responsive-more-7 | edge [double-click, rapid] | `responsive-more` | Every button pressed twice at once | no error | ok |
| playground-1 | typical | `playground`, `gutter` (row), `span` (col) | Look at the example | every part in its place, nothing cut | ok |
| playground-2 | typical | `playground`, `gutter` (row), `span` (col) | Use the example as it is meant | it does what it says | ok |
| playground-3 | middle | `playground` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| playground-4 | edge [rtl] | `playground`, `gutter` (row), `span` (col) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| playground-5 | edge [forced-colors, keyboard-only, tab-back] | `playground` | Tab through the example in forced colors and back | every stop has an outline | ok |
| playground-6 | edge [zoom-200, large-font] | `playground` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| playground-7 | edge [double-click, rapid] | `playground` | Every button pressed twice at once | no error | ok |
| breakpoints-1 | typical | `breakpoints`, `new Breakpoints(options?)` (breakpoints), `options.fallback` (breakpoints), `current` (breakpoints), `xs` (breakpoints), `sm` (breakpoints), `md` (breakpoints), `lg` (breakpoints), `xl` (breakpoints), `xxl` (breakpoints), `xxxl` (breakpoints) | Look at the example | every part in its place, nothing cut | ok |
| breakpoints-2 | typical | `breakpoints`, `new Breakpoints(options?)` (breakpoints), `options.fallback` (breakpoints), `current` (breakpoints), `xs` (breakpoints), `sm` (breakpoints), `md` (breakpoints), `lg` (breakpoints), `xl` (breakpoints), `xxl` (breakpoints), `xxxl` (breakpoints) | Use the example as it is meant | it does what it says | ok |
| breakpoints-3 | middle | `breakpoints` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| breakpoints-4 | edge [rtl] | `breakpoints`, `new Breakpoints(options?)` (breakpoints), `options.fallback` (breakpoints), `current` (breakpoints), `xs` (breakpoints), `sm` (breakpoints), `md` (breakpoints), `lg` (breakpoints), `xl` (breakpoints), `xxl` (breakpoints), `xxxl` (breakpoints) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| breakpoints-5 | edge [forced-colors, keyboard-only, tab-back] | `breakpoints` | Tab through the example in forced colors and back | every stop has an outline | ok |
| breakpoints-6 | edge [zoom-200, large-font] | `breakpoints` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| breakpoints-7 | edge [double-click, rapid] | `breakpoints` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| rest | typical | `class` (col), `style` (col), `class` (row), `style` (row) | A class and a style on both | each does what it says | ok |
| v-col-span | edge [zero, negative, huge, wrong-value] | `span` (col) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-span-live | edge [live-change, rapid] | `span` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size-span | edge [zero, negative, huge, wrong-value] | `span` (size) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-span-live | edge [live-change, rapid] | `span` (size) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-offset | edge [zero, negative, huge, wrong-value] | `offset` (col) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-offset-live | edge [live-change, rapid] | `offset` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size-offset | edge [zero, negative, huge, wrong-value] | `offset` (size) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-offset-live | edge [live-change, rapid] | `offset` (size) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-push | edge [zero, negative, huge, wrong-value] | `push` (col) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-push-live | edge [live-change, rapid] | `push` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size-push | edge [zero, negative, huge, wrong-value] | `push` (size) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-push-live | edge [live-change, rapid] | `push` (size) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-pull | edge [zero, negative, huge, wrong-value] | `pull` (col) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-pull-live | edge [live-change, rapid] | `pull` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size-pull | edge [zero, negative, huge, wrong-value] | `pull` (size) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-pull-live | edge [live-change, rapid] | `pull` (size) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-order | edge [zero, negative, huge, wrong-value] | `order` (col) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-order-live | edge [live-change, rapid] | `order` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size-order | edge [zero, negative, huge, wrong-value] | `order` (size) | 0, -5, 1000000, not a number, a fraction, more than 24 | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-order-live | edge [live-change, rapid] | `order` (size) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-flex | edge [empty, only-spaces, long-text, rtl, zero, negative, huge, wrong-value] | `flex` (col) | An empty text, spaces, a sentence, 0, -5, 1000000, not a number, 100px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-flex-live | edge [live-change, rapid] | `flex` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size-flex | edge [empty, only-spaces, long-text, rtl, zero, negative, huge, wrong-value] | `flex` (size) | An empty text, spaces, a sentence, 0, -5, 1000000, not a number, 100px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-flex-live | edge [live-change, rapid] | `flex` (size) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-xs | edge [zero, negative, huge, wrong-value] | `xs` (col) | 0, -5, 1000000, not a number, an empty object, a text | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-xs-live | edge [live-change, rapid] | `xs` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-sm | edge [zero, negative, huge, wrong-value] | `sm` (col) | 0, -5, 1000000, not a number, an empty object, a text | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-sm-live | edge [live-change, rapid] | `sm` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-md | edge [zero, negative, huge, wrong-value] | `md` (col) | 0, -5, 1000000, not a number, an empty object, a text | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-md-live | edge [live-change, rapid] | `md` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-lg | edge [zero, negative, huge, wrong-value] | `lg` (col) | 0, -5, 1000000, not a number, an empty object, a text | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-lg-live | edge [live-change, rapid] | `lg` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-xl | edge [zero, negative, huge, wrong-value] | `xl` (col) | 0, -5, 1000000, not a number, an empty object, a text | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-xl-live | edge [live-change, rapid] | `xl` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-xxl | edge [zero, negative, huge, wrong-value] | `xxl` (col) | 0, -5, 1000000, not a number, an empty object, a text | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-xxl-live | edge [live-change, rapid] | `xxl` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-xxxl | edge [zero, negative, huge, wrong-value] | `xxxl` (col) | 0, -5, 1000000, not a number, an empty object, a text | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-xxxl-live | edge [live-change, rapid] | `xxxl` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-children | edge [long-text, no-spaces, no-items] | `children` (col) | A long text, a word that may break, nothing | the columns keep their share | ok |
| v-col-children-live | edge [live-change] | `children` (col) | A column that goes | the others move | ok |
| v-row-children | edge [no-items, many-items] | `children` (row) | No column, a hundred | they wrap | ok |
| v-row-children-live | edge [live-change, rapid] | `children` (row) | From four columns to one | they follow | ok |
| v-row-gutter | edge [zero, negative, wrong-value] | `gutter` (row) | 0, -5, not a number, a word, pairs of them, empty ones | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-row-gutter-live | edge [live-change, rapid] | `gutter` (row) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-rowapi-gutter-huge | edge [huge] | `gutter` (row) | A gap of 1000000 px | no error, the page is not wider | ok |
| v-row-justify | edge [wrong-value] | `justify` (row) | The values `'x'`, `{}`, `{ xs: 'x' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-row-justify-live | edge [live-change, rapid] | `justify` (row) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-row-align | edge [wrong-value] | `align` (row) | The values `'x'`, `{}`, `{ xs: 'x' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-row-align-live | edge [live-change, rapid] | `align` (row) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-row-wrap | edge [many-items] | `wrap` (row) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-row-wrap-live | edge [live-change, rapid] | `wrap` (row) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-col-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (col) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-col-style-live | edge [live-change, rapid] | `style` (col) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-row-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (row) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-row-style-live | edge [live-change, rapid] | `style` (row) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-breakpoints | edge [wrong-value, no-items] | `new Breakpoints(options?)` (breakpoints) | Made with nothing and with an unknown fallback | the size of the screen | ok |
| v-breakpoints-live | edge [live-change] | `new Breakpoints(options?)` (breakpoints) | The screen gets half as wide | the new size | ok |

<!-- three-views runs: basic-1=f037d288fbf8 basic-2=db40cbbcf91e basic-3=454e2fa99d72 basic-4=c2df7a12a4cc basic-5=264adc853e69 basic-6=6c669e1d00cd basic-7=bc7a6c0a0d22 gutter-1=aa73b15716a9 gutter-2=4814e6326024 gutter-3=f61b5f21d0d3 gutter-4=5eaa1a88266f gutter-5=279c97b46cc0 gutter-6=e1c8c3aeab9a gutter-7=b8a8073fe3cc offset-1=bad84a397bdb offset-2=cf6b43b8a322 offset-3=ef07d7452b6c offset-4=bc888e166529 offset-5=4c79d9f5d833 offset-6=6c27417af1ea offset-7=3bd7b4cd81ff sort-1=a79450510229 sort-2=f8625291b8f4 sort-3=b458e953b12f sort-4=5057d100140e sort-5=a786d8d59255 sort-6=802a91104bf8 sort-7=ae5f73722f2d justify-1=54dd3d2b296d justify-2=f4a7223178ac justify-3=ad50ee884ce8 justify-4=bb1208b34a8d justify-5=fdbfc8e9ba9f justify-6=e7c6a729cfde justify-7=5fd9bba2e419 align-1=33853b1bb26f align-2=18b1121929ba align-3=037952d7f4e7 align-4=4e9892fc5b4e align-5=59d9053dd93f align-6=6420e7112c4b align-7=da8c2d169f4a order-1=5acde454c0a9 order-2=338fd13f13aa order-3=5251f83e6b02 order-4=2219469ecff0 order-5=c679d685d8df order-6=60f5bc6be9d9 order-7=e6bf7a8e8254 flex-1=46ac3372298f flex-2=4cf6df1c9597 flex-3=33b2a0688478 flex-4=ab54da8bf3ee flex-5=799cfe62cc33 flex-6=f4a8c7cf8e39 flex-7=48d80aa19b16 wrap-1=1289495dbf1d wrap-2=3c741777954f wrap-3=4bff62b37061 wrap-4=d6581a52f5fd wrap-5=e397021b5a3d wrap-6=153cfdd86e4e wrap-7=6caeb01be108 nested-1=462a377105e2 nested-2=e2e547118e71 nested-3=762a8df44076 nested-4=9f8d7b50f804 nested-5=4f00ed92eea7 nested-6=c46e71e1de95 nested-7=570767663a1c hidden-1=ecd6762394d4 hidden-2=7dd3bcfdbb4c hidden-3=869a244cae87 hidden-4=983c68211bfb hidden-5=ac2708b3217a hidden-6=0e6dfce4cdb0 hidden-7=0a1343be807e responsive-1=f9c5707b1b3e responsive-2=a0122a173816 responsive-3=5f484c48f37f responsive-4=99f6db09aaa1 responsive-5=fbfe617c6ea4 responsive-6=262dbdc38945 responsive-7=9d8f5d0e414f responsive-flex-1=c8081a02ac02 responsive-flex-2=9953f3023d77 responsive-flex-3=082a7179ac8a responsive-flex-4=12ddddd7c1e5 responsive-flex-5=ec31da2d9828 responsive-flex-6=3aa31da26e23 responsive-flex-7=d68d3e563438 responsive-more-1=5914c1678de9 responsive-more-2=00cfb49109fa responsive-more-3=8909773a1157 responsive-more-4=bf25af7d4e6b responsive-more-5=d8f593083971 responsive-more-6=6455bff15bf6 responsive-more-7=1b8ab9e38297 playground-1=d664c41cc5c2 playground-2=ffd42dc04f67 playground-3=7a288c01ea1e playground-4=289fed2452e2 playground-5=5b004133e06b playground-6=4868ed687457 playground-7=c3f4bcaa988d breakpoints-1=679ee97f16ad breakpoints-2=dc0cf21833e8 breakpoints-3=b1544fed498a breakpoints-4=b5f87185f413 breakpoints-5=c1b464a9d88b breakpoints-6=7661be86e06f breakpoints-7=89aaf09c1e73 places=a3ee85ca91d8 rest=c31dcb7ad1d0 v-col-span=9e05c1168ee0 v-col-span-live=c0cf93cbf188 v-size-span=d40392cf7e5c v-size-span-live=1b1c75e5f793 v-col-offset=373f26175cf5 v-col-offset-live=b0c4c1c8091c v-size-offset=4451921ff386 v-size-offset-live=ef049f8c7309 v-col-push=809cdd2f7894 v-col-push-live=7919f67bb58f v-size-push=1337ea292065 v-size-push-live=9a4447113bfe v-col-pull=65016d7d304f v-col-pull-live=98278e9a8a09 v-size-pull=003d96d6c40e v-size-pull-live=f93a55652b63 v-col-order=26d1d9091438 v-col-order-live=ff5662eb8036 v-size-order=7105fdf687f4 v-size-order-live=262542644c33 v-col-flex=f1a2f2964ef7 v-col-flex-live=7f003d80a6e4 v-size-flex=1527515391d9 v-size-flex-live=cdaedb5deea5 v-col-xs=21230c5d1c39 v-col-xs-live=127619645b0d v-col-sm=bf3ebaf73143 v-col-sm-live=df62c504bd63 v-col-md=28e95ae72169 v-col-md-live=6b13026332e9 v-col-lg=f2462b11218e v-col-lg-live=dd28d3311abb v-col-xl=df4385dd3f90 v-col-xl-live=9e40be765782 v-col-xxl=a2bb4736a7bf v-col-xxl-live=126149779ff7 v-col-xxxl=6334733322d6 v-col-xxxl-live=b92d212a1e0b v-col-children=5122d088ab56 v-col-children-live=5cd1a4247295 v-row-children=ced6f0f4e4c7 v-row-children-live=3e4f1c54849c v-row-gutter=0fd1b25f16f7 v-row-gutter-live=a91d6c1b5188 v-rowapi-gutter-huge=6a266a003791 v-row-justify=2c11886cba5e v-row-justify-live=a4e4de47cae6 v-row-align=cd8dfa89b88e v-row-align-live=bee550e381c0 v-row-wrap=8823564623b6 v-row-wrap-live=348ab3f4e0a9 v-col-style=3ab38e43d26d v-col-style-live=80c6cc8fc459 v-row-style=81fec1bfe6d1 v-row-style-live=303a04301285 v-breakpoints=385c1afeb235 v-breakpoints-live=d7ee63a57dac -->
