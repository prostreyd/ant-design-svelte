# Three views: Typography, scenarios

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
| basic-1 | typical | `basic`, `children` (api), `strong` (api), `code` (api), `keyboard` (api), `mark` (api), `level` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `children` (api), `strong` (api), `code` (api), `keyboard` (api), `mark` (api), `level` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `children` (api), `strong` (api), `code` (api), `keyboard` (api), `mark` (api), `level` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| html-1 | typical | `html`, `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| html-2 | typical | `html`, `children` (api) | Use the example as it is meant | it does what it says | ok |
| html-3 | middle | `html` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| html-4 | edge [rtl] | `html`, `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| html-5 | edge [forced-colors, keyboard-only, tab-back] | `html` | Tab through the example in forced colors and back | every stop has an outline | ok |
| html-6 | edge [zoom-200, large-font] | `html` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| html-7 | edge [double-click, rapid] | `html` | Every button pressed twice at once | no error | ok |
| title-1 | typical | `title`, `level` (api) | Look at the example | every part in its place, nothing cut | ok |
| title-2 | typical | `title`, `level` (api) | Use the example as it is meant | it does what it says | ok |
| title-3 | middle | `title` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| title-4 | edge [rtl] | `title`, `level` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| title-5 | edge [forced-colors, keyboard-only, tab-back] | `title` | Tab through the example in forced colors and back | every stop has an outline | ok |
| title-6 | edge [zoom-200, large-font] | `title` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| title-7 | edge [double-click, rapid] | `title` | Every button pressed twice at once | no error | ok |
| text-1 | typical | `text`, `type` (api), `disabled` (api), `code` (api), `mark` (api), `underline` (api), `delete` (api), `strong` (api), `italic` (api), `keyboard` (api) | Look at the example | every part in its place, nothing cut | ok |
| text-2 | typical | `text`, `type` (api), `disabled` (api), `code` (api), `mark` (api), `underline` (api), `delete` (api), `strong` (api), `italic` (api), `keyboard` (api) | Use the example as it is meant | it does what it says | ok |
| text-3 | middle | `text` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| text-4 | edge [rtl] | `text`, `type` (api), `disabled` (api), `code` (api), `mark` (api), `underline` (api), `delete` (api), `strong` (api), `italic` (api), `keyboard` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| text-5 | edge [forced-colors, keyboard-only, tab-back] | `text` | Tab through the example in forced colors and back | every stop has an outline | ok |
| text-6 | edge [zoom-200, large-font] | `text` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| text-7 | edge [double-click, rapid] | `text` | Every button pressed twice at once | no error | ok |
| link-1 | typical | `link`, `type` (api), `disabled` (api), `copyable` (api) | Look at the example | every part in its place, nothing cut | ok |
| link-2 | typical | `link`, `type` (api), `disabled` (api), `copyable` (api) | Use the example as it is meant | it does what it says | ok |
| link-3 | middle | `link` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| link-4 | edge [rtl] | `link`, `type` (api), `disabled` (api), `copyable` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| link-5 | edge [forced-colors, keyboard-only, tab-back] | `link` | Tab through the example in forced colors and back | every stop has an outline | ok |
| link-6 | edge [zoom-200, large-font] | `link` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| link-7 | edge [double-click, rapid] | `link` | Every button pressed twice at once | no error | ok |
| copyable-1 | typical | `copyable`, `copyable` (api), `content` (api), `text` (copyable), `icon` (copyable), `tooltips` (copyable), `tabIndex` (copyable) | Look at the example | every part in its place, nothing cut | ok |
| copyable-2 | typical | `copyable`, `copyable` (api), `content` (api), `text` (copyable), `icon` (copyable), `tooltips` (copyable), `tabIndex` (copyable) | Use the example as it is meant | it does what it says | ok |
| copyable-3 | middle | `copyable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| copyable-4 | edge [rtl] | `copyable`, `copyable` (api), `content` (api), `text` (copyable), `icon` (copyable), `tooltips` (copyable), `tabIndex` (copyable) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| copyable-5 | edge [forced-colors, keyboard-only, tab-back] | `copyable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| copyable-6 | edge [zoom-200, large-font] | `copyable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| copyable-7 | edge [double-click, rapid] | `copyable` | Every button pressed twice at once | no error | ok |
| editable-1 | typical | `editable`, `editable` (api), `editing` (api), `content` (api), `text` (editable), `maxLength` (editable), `autoSize` (editable), `icon` (editable), `tooltip` (editable), `enterIcon` (editable), `triggerType` (editable), `tabIndex` (editable) | Look at the example | every part in its place, nothing cut | ok |
| editable-2 | typical | `editable`, `editable` (api), `editing` (api), `content` (api), `text` (editable), `maxLength` (editable), `autoSize` (editable), `icon` (editable), `tooltip` (editable), `enterIcon` (editable), `triggerType` (editable), `tabIndex` (editable) | Use the example as it is meant | it does what it says | ok |
| editable-3 | middle | `editable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| editable-4 | edge [rtl] | `editable`, `editable` (api), `editing` (api), `content` (api), `text` (editable), `maxLength` (editable), `autoSize` (editable), `icon` (editable), `tooltip` (editable), `enterIcon` (editable), `triggerType` (editable), `tabIndex` (editable) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| editable-5 | edge [forced-colors, keyboard-only, tab-back] | `editable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| editable-6 | edge [zoom-200, large-font] | `editable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| editable-7 | edge [double-click, rapid] | `editable` | Every button pressed twice at once | no error | ok |
| ellipsis-1 | typical | `ellipsis`, `ellipsis` (api), `rows` (ellipsis), `tooltip` (ellipsis) | Look at the example | every part in its place, nothing cut | ok |
| ellipsis-2 | typical | `ellipsis`, `ellipsis` (api), `rows` (ellipsis), `tooltip` (ellipsis) | Use the example as it is meant | it does what it says | ok |
| ellipsis-3 | middle | `ellipsis` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| ellipsis-4 | edge [rtl] | `ellipsis`, `ellipsis` (api), `rows` (ellipsis), `tooltip` (ellipsis) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| ellipsis-5 | edge [forced-colors, keyboard-only, tab-back] | `ellipsis` | Tab through the example in forced colors and back | every stop has an outline | ok |
| ellipsis-6 | edge [zoom-200, large-font] | `ellipsis` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| ellipsis-7 | edge [double-click, rapid] | `ellipsis` | Every button pressed twice at once | no error | ok |
| expandable-1 | typical | `expandable`, `expandable` (ellipsis), `symbol` (ellipsis) | Look at the example | every part in its place, nothing cut | ok |
| expandable-2 | typical | `expandable`, `expandable` (ellipsis), `symbol` (ellipsis) | Use the example as it is meant | it does what it says | ok |
| expandable-3 | middle | `expandable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| expandable-4 | edge [rtl] | `expandable`, `expandable` (ellipsis), `symbol` (ellipsis) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| expandable-5 | edge [forced-colors, keyboard-only, tab-back] | `expandable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| expandable-6 | edge [zoom-200, large-font] | `expandable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| expandable-7 | edge [double-click, rapid] | `expandable` | Every button pressed twice at once | no error | ok |
| controlled-1 | typical | `controlled`, `expanded` (api), `rows` (ellipsis) | Look at the example | every part in its place, nothing cut | ok |
| controlled-2 | typical | `controlled`, `expanded` (api), `rows` (ellipsis) | Use the example as it is meant | it does what it says | ok |
| controlled-3 | middle | `controlled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| controlled-4 | edge [rtl] | `controlled`, `expanded` (api), `rows` (ellipsis) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| controlled-5 | edge [forced-colors, keyboard-only, tab-back] | `controlled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| controlled-6 | edge [zoom-200, large-font] | `controlled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| controlled-7 | edge [double-click, rapid] | `controlled` | Every button pressed twice at once | no error | ok |
| suffix-1 | typical | `suffix`, `suffix` (ellipsis) | Look at the example | every part in its place, nothing cut | ok |
| suffix-2 | typical | `suffix`, `suffix` (ellipsis) | Use the example as it is meant | it does what it says | ok |
| suffix-3 | middle | `suffix` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| suffix-4 | edge [rtl] | `suffix`, `suffix` (ellipsis) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| suffix-5 | edge [forced-colors, keyboard-only, tab-back] | `suffix` | Tab through the example in forced colors and back | every stop has an outline | ok |
| suffix-6 | edge [zoom-200, large-font] | `suffix` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| suffix-7 | edge [double-click, rapid] | `suffix` | Every button pressed twice at once | no error | ok |
| actions-1 | typical | `actions`, `actions` (api) | Look at the example | every part in its place, nothing cut | ok |
| actions-2 | typical | `actions`, `actions` (api) | Use the example as it is meant | it does what it says | ok |
| actions-3 | middle | `actions` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| actions-4 | edge [rtl] | `actions`, `actions` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| actions-5 | edge [forced-colors, keyboard-only, tab-back] | `actions` | Tab through the example in forced colors and back | every stop has an outline | ok |
| actions-6 | edge [zoom-200, large-font] | `actions` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| actions-7 | edge [double-click, rapid] | `actions` | Every button pressed twice at once | no error | ok |
| shimmer-1 | typical | `shimmer`, `shimmer` (api) | Look at the example | every part in its place, nothing cut | ok |
| shimmer-2 | typical | `shimmer`, `shimmer` (api) | Use the example as it is meant | it does what it says | ok |
| shimmer-3 | middle | `shimmer` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| shimmer-4 | edge [rtl] | `shimmer`, `shimmer` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| shimmer-5 | edge [forced-colors, keyboard-only, tab-back] | `shimmer` | Tab through the example in forced colors and back | every stop has an outline | ok |
| shimmer-6 | edge [zoom-200, large-font] | `shimmer` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| shimmer-7 | edge [double-click, rapid] | `shimmer` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `text` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| places-ellipsis | edge [long-item, long-text, no-spaces] | `ellipsis` | A cut text in a flex row, in a grid, in a column of 60 px; a word of 90 letters | it keeps to its place | ok |
| v-type | edge [wrong-value, empty] | `type` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-type-live | edge [live-change, rapid] | `type` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [long-text, no-spaces] | `disabled` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-code | edge [long-text, no-spaces] | `code` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-code-live | edge [live-change, rapid] | `code` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-mark | edge [long-text, no-spaces] | `mark` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-mark-live | edge [live-change, rapid] | `mark` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-underline | edge [long-text, no-spaces] | `underline` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-underline-live | edge [live-change, rapid] | `underline` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-delete | edge [long-text, no-spaces] | `delete` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-delete-live | edge [live-change, rapid] | `delete` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-strong | edge [long-text, no-spaces] | `strong` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-strong-live | edge [live-change, rapid] | `strong` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-italic | edge [long-text, no-spaces] | `italic` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-italic-live | edge [live-change, rapid] | `italic` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-keyboard | edge [long-text, no-spaces] | `keyboard` (api) | A long text and a word of 90 letters, on and off | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-keyboard-live | edge [live-change, rapid] | `keyboard` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-content | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `content` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-content-live | edge [live-change, rapid] | `content` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-copyable | edge [wrong-value, long-text] | `copyable` (api) | The values `{}`, `null`, `{ text: LONG }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-copyable-live | edge [live-change, rapid] | `copyable` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable | edge [wrong-value] | `editable` (api) | The values `{}`, `null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-live | edge [live-change, rapid] | `editable` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editing | edge [long-text] | `editing` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editing-live | edge [live-change, rapid] | `editing` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-ellipsis | edge [wrong-value, long-text] | `ellipsis` (api) | The values `{}`, `null`, `true` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-ellipsis-live | edge [live-change, rapid] | `ellipsis` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-expanded | edge [long-text] | `expanded` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-expanded-live | edge [live-change, rapid] | `expanded` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-actions | edge [wrong-value] | `actions` (api) | The values `{}`, `{ placement: 'x' }`, `{ placement: 'start' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-actions-live | edge [live-change, rapid] | `actions` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-shimmer | edge [zero, negative, huge, wrong-value, long-text] | `shimmer` (api) | The values `true`, `{ duration: 0 }`, `{ duration: -5 }`, `{ duration: NaN }`, `{ duration: 1000000 }`, `{ duration: [] }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-shimmer-live | edge [live-change, rapid] | `shimmer` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `children` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | they wrap | ok |
| v-children-live | edge [live-change, long-item] | `children` (api) | A picture; a cut text that grows | no error | ok |
| v-level | edge [zero, negative, huge, wrong-value] | `level` (api) | 0, -5, 1000000, not a number, the first, the last | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-level-live | edge [live-change, rapid] | `level` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ root: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-copyable-text | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `text` (copyable) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-copyable-text-live | edge [live-change, rapid] | `text` (copyable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-copyable-icon | edge [long-item, no-items] | `icon` (copyable) | The values `none`, `big` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-copyable-icon-live | edge [live-change, rapid] | `icon` (copyable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-copyable-tooltips | edge [long-text, empty, no-items] | `tooltips` (copyable) | The values `[LONG, LONG]`, `['', '']`, `[]`, `false`, `[long, none]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-copyable-tooltips-live | edge [live-change, rapid] | `tooltips` (copyable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-copyable-tabindex | edge [zero, negative, huge, wrong-value] | `tabIndex` (copyable) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-copyable-tabindex-live | edge [live-change, rapid] | `tabIndex` (copyable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-tabindex | edge [zero, negative, huge, wrong-value] | `tabIndex` (editable) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-tabindex-live | edge [live-change, rapid] | `tabIndex` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-text | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `text` (editable) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-text-live | edge [live-change, rapid] | `text` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-maxlength | edge [zero, negative, huge, wrong-value] | `maxLength` (editable) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-maxlength-live | edge [live-change, rapid] | `maxLength` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-autosize | edge [wrong-value, long-text] | `autoSize` (editable) | The values `false`, `{}`, `{ minRows: 0, maxRows: -5 }`, `{ maxRows: 1 }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-autosize-live | edge [live-change, rapid] | `autoSize` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-icon | edge [long-item, no-items] | `icon` (editable) | The values `none`, `big` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-icon-live | edge [live-change, rapid] | `icon` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-tooltip | edge [long-text, empty, only-spaces, rtl] | `tooltip` (editable) | A long tip, an empty one, spaces, Hebrew, none, a snippet | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-tooltip-live | edge [live-change, rapid] | `tooltip` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-entericon | edge [long-item, no-items] | `enterIcon` (editable) | The values `none`, `big`, `null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-entericon-live | edge [live-change, rapid] | `enterIcon` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-editable-triggertype | edge [no-items, wrong-value] | `triggerType` (editable) | The values `[]`, `['x']`, `['text']` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-editable-triggertype-live | edge [live-change, rapid] | `triggerType` (editable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-ellipsis-rows | edge [zero, negative, huge, wrong-value] | `rows` (ellipsis) | 0, -5, 1000000, not a number, a fraction | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-ellipsis-rows-live | edge [live-change, rapid] | `rows` (ellipsis) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-ellipsis-expandable | edge [wrong-value, long-text] | `expandable` (ellipsis) | The values `'x'`, `'collapsible'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-ellipsis-expandable-live | edge [live-change, rapid] | `expandable` (ellipsis) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-ellipsis-suffix | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `suffix` (ellipsis) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-ellipsis-suffix-live | edge [live-change, rapid] | `suffix` (ellipsis) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-ellipsis-symbol | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, no-items, long-item] | `symbol` (ellipsis) | Every text, an empty snippet, a picture | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-ellipsis-symbol-live | edge [live-change, rapid] | `symbol` (ellipsis) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-ellipsis-tooltip | edge [empty, only-spaces, long-text, rtl] | `tooltip` (ellipsis) | An empty tip, spaces, a long one, Hebrew, a snippet, the props of a Tooltip | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-ellipsis-tooltip-live | edge [live-change, rapid] | `tooltip` (ellipsis) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=96dc3df2da9d basic-2=1836f0f08b05 basic-3=fdd39ac95cad basic-4=4be7c73fcc0d basic-5=e9fd8fb4028d basic-6=f9ec1c21f0f2 basic-7=543dc463bebe html-1=bec5b6a57849 html-2=e743c0f94776 html-3=fdeda66f92fe html-4=ead09053b490 html-5=1a73c5cc6e69 html-6=db5a593a5f5a html-7=0e678266cd13 title-1=e64a77c79cf3 title-2=202a00736254 title-3=62868388e4fd title-4=40e30988a872 title-5=8b2d60533b93 title-6=0fb5d0ff77c7 title-7=b78a04ebbdf5 text-1=6134a00cd435 text-2=db02b1b94ca8 text-3=a8fc2fe481b8 text-4=05861710ca23 text-5=bf5ba3f57917 text-6=b459ef58b89a text-7=63060606ddfe link-1=bd352d4136fa link-2=ce66d2d0cc98 link-3=dc7ff787c18a link-4=c63469506e09 link-5=7b365c72f0ee link-6=bec01a6e4661 link-7=dd6458442961 copyable-1=05c5e5f54d8a copyable-2=58307548257a copyable-3=5bc40c69282c copyable-4=9a088b105c59 copyable-5=0a2bf7312d86 copyable-6=08ac3d8a0024 copyable-7=acdc1ddfca28 editable-1=e2c6a40ead1d editable-2=897f5a48f519 editable-3=0c11ccd84562 editable-4=81bc0a0484d9 editable-5=5a1a3faf7249 editable-6=c724d79640ca editable-7=01a7cf67087f ellipsis-1=c11f4e84b3e8 ellipsis-2=db2a8775f65c ellipsis-3=8e479e04e925 ellipsis-4=2dd445acf4da ellipsis-5=3dcf91feb765 ellipsis-6=7febbbcaa892 ellipsis-7=dd0de0193d6a expandable-1=f8b7bc60c104 expandable-2=f2a471bbe3b0 expandable-3=d451e81ea1f3 expandable-4=a65a3baa69ae expandable-5=dc950613a3a1 expandable-6=97923fe0f73f expandable-7=b96d246c3923 controlled-1=e96767ea151f controlled-2=750400fdba47 controlled-3=691b19b1949c controlled-4=4e645c22a7b3 controlled-5=1f5a83870026 controlled-6=623c91d9333e controlled-7=b4a3c81fd356 suffix-1=78b3fc084b9f suffix-2=ffacd3537260 suffix-3=11146afca321 suffix-4=9ebd8c7a8215 suffix-5=ba6787e8b4b3 suffix-6=7a5b20682f13 suffix-7=d3d3b16a9575 actions-1=31e61d7aabfe actions-2=283508470a48 actions-3=59dd59201b69 actions-4=d27856710b37 actions-5=d6de5b9d45ad actions-6=a942b1a62f62 actions-7=691f693a2dc6 shimmer-1=241c67e28f01 shimmer-2=b6bf03734816 shimmer-3=5438641999d9 shimmer-4=fcfa2eb79a28 shimmer-5=9fb3a8fb7734 shimmer-6=f81a9f80b416 shimmer-7=f0e8844b1fa1 semantic-1=2f2d8edbae52 semantic-2=a2b392c8ad90 semantic-3=b8824a95278c semantic-4=4c79a77f6d05 semantic-5=a7eb15698fa8 semantic-6=8660436ad297 semantic-7=cb447cf075f4 places=3b065b161344 places-ellipsis=7b2debebd2f6 v-type=c623af886cbe v-type-live=2eaa891cb1cc v-disabled=f75448d69123 v-disabled-live=c45c658690ef v-code=14bc523992ef v-code-live=45d0fe3126d5 v-mark=1074b7f24641 v-mark-live=1dcac41b6c67 v-underline=bd10db16662c v-underline-live=801f5145882a v-delete=dd98954e9a60 v-delete-live=561f4eb3c9b1 v-strong=24e8fc403d61 v-strong-live=be376188efa6 v-italic=5e0e9b2d95fd v-italic-live=4187cf5f7a69 v-keyboard=5a587d48c877 v-keyboard-live=0e4c278337ce v-content=9c857b33681e v-content-live=45cd75d18803 v-copyable=ec3fa906f69d v-copyable-live=edda812949ff v-editable=d08f3a87c15c v-editable-live=fdf8dda33728 v-editing=047a03e94b4b v-editing-live=8fefe8c0d4d3 v-ellipsis=931843967ce4 v-ellipsis-live=084c6559149c v-expanded=d8ec343e8d76 v-expanded-live=74a07ce5c974 v-actions=7067c807c5e7 v-actions-live=2b15876f2729 v-shimmer=c53bef47f961 v-shimmer-live=a01367cd6dc7 v-children=0a1e7c92d0e5 v-children-live=7daaa41a16b8 v-level=10029b693fd3 v-level-live=488403a0e9a9 v-classnames=22e612cbb3e2 v-classnames-live=2eda29997b58 v-styles=62fefa44458a v-styles-live=b98cd469b46c v-style=96f4610e525c v-style-live=f428d31c9088 v-copyable-text=a8227510f514 v-copyable-text-live=2423ce36bb4f v-copyable-icon=7f7897573619 v-copyable-icon-live=b107f3dc9bf6 v-copyable-tooltips=4ed3491b88b7 v-copyable-tooltips-live=0a095a048156 v-copyable-tabindex=17e47e557a09 v-copyable-tabindex-live=31a08777323d v-editable-tabindex=a2a5a7346eb3 v-editable-tabindex-live=be12e0760d58 v-editable-text=1c73a220bbb2 v-editable-text-live=9b3b8b0a4d74 v-editable-maxlength=9ff24dc0a52e v-editable-maxlength-live=3c70ace073e9 v-editable-autosize=c63c9b776e1b v-editable-autosize-live=38c9a1e4af1d v-editable-icon=fe551eabf28e v-editable-icon-live=61c94c22abb3 v-editable-tooltip=a0eaab9faa91 v-editable-tooltip-live=619bcdf41048 v-editable-entericon=07c6bd50d316 v-editable-entericon-live=9628c3004657 v-editable-triggertype=ded1b7ef5abb v-editable-triggertype-live=1840530ffbaa v-ellipsis-rows=3bba11192f2d v-ellipsis-rows-live=bc4be756bbcc v-ellipsis-expandable=e809b294e562 v-ellipsis-expandable-live=d4cea39df4ec v-ellipsis-suffix=4bf649715518 v-ellipsis-suffix-live=8997cc3b9dc7 v-ellipsis-symbol=da1762b62c97 v-ellipsis-symbol-live=5c7b7968cdcf v-ellipsis-tooltip=9c11d92bc96e v-ellipsis-tooltip-live=7f0dbda8db80 -->
