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

<!-- three-views runs: basic-1=38c852c172ce basic-2=07132673ddbc basic-3=14cf1802daaf basic-4=3bd6d60ec3d5 basic-5=bd697c138a4b basic-6=567a5e8b80df basic-7=6767b947cd68 html-1=c648a51625c4 html-2=fa59dc46900c html-3=a1d48eedc6fd html-4=98d5a8458f63 html-5=aa21f33db6fa html-6=458bcef2ee0f html-7=3548f7fd1742 title-1=c72e7397087f title-2=e6e900b3fad8 title-3=bab40870aaad title-4=70d8422d5661 title-5=df4ba6c44ebf title-6=b3b149212a1f title-7=896d8d2bfba2 text-1=85aaf016c08c text-2=e4dda3639424 text-3=204f8f7cc012 text-4=80a63f8f2b22 text-5=f7f95c6a62bb text-6=9eccccc98e4d text-7=786ea1d5e0e7 link-1=115498a795d0 link-2=0e06246a2994 link-3=b24d0c5a7451 link-4=5ca53286d688 link-5=49d5312389f9 link-6=af0f4f18c5db link-7=81bd985bd095 copyable-1=0df67135bd57 copyable-2=b6d95fb023fa copyable-3=53101c14a4e2 copyable-4=fb10e2c49db4 copyable-5=9b4e9d4541e2 copyable-6=f0242ed87c57 copyable-7=ad43126b5c54 editable-1=467d38ce520f editable-2=f78d37540a45 editable-3=75a9bb615a16 editable-4=98595a917c40 editable-5=779c16a3925c editable-6=3c4cfbd8281b editable-7=9e59df44968a ellipsis-1=9471a52921c6 ellipsis-2=871f73022cc3 ellipsis-3=66a7921666df ellipsis-4=59039a7e8ca8 ellipsis-5=a884190893a2 ellipsis-6=20cb1958d27b ellipsis-7=08d51a32cf1c expandable-1=d57745566bc4 expandable-2=3bd3c1efe677 expandable-3=e275bc0a907b expandable-4=e78804fdaecc expandable-5=7724e1ddfa07 expandable-6=455fa3b6a320 expandable-7=c8c3abaa410e controlled-1=776cce034a41 controlled-2=1de844bdaf54 controlled-3=bc9d28243275 controlled-4=b53c51bfd1cc controlled-5=091734bf58a3 controlled-6=fea5efa73d0a controlled-7=c7d9cd08ced5 suffix-1=3a7ee9745c0a suffix-2=93d5a7403b95 suffix-3=15bde2236ae6 suffix-4=84378fc8df0f suffix-5=d7cfb455f6c5 suffix-6=bb7863c8a8c6 suffix-7=989e8042808e actions-1=19477cfb1720 actions-2=0b76be649ff3 actions-3=68a076040c95 actions-4=cbd515961555 actions-5=97e4f6beda8d actions-6=4579fa077391 actions-7=087bb47bb048 shimmer-1=18c6d13ef179 shimmer-2=6e26cb031403 shimmer-3=05abad9480c0 shimmer-4=432881f32741 shimmer-5=d2ea898daf15 shimmer-6=5cb3d3dd5d88 shimmer-7=5d83e9a238a2 semantic-1=37b219a33f2d semantic-2=d9e38b0c6de3 semantic-3=78e3f1e7b88e semantic-4=1d3c64afe343 semantic-5=cd3698e77b2d semantic-6=a06aca5c2f5d semantic-7=33eb27dfc654 places=c7551deedcb9 places-ellipsis=796472f14fcb v-type=c3df999f2daf v-type-live=8737929fca4b v-disabled=bad423f2183c v-disabled-live=a88c2ae1cc54 v-code=fe14c4847ae4 v-code-live=b505349ee96b v-mark=1fc4e8d1cb0e v-mark-live=a04e89ee8884 v-underline=0fb1c5c8bb71 v-underline-live=4a6a0d3aa6ac v-delete=1e4139a8c6e8 v-delete-live=fa2e05952ba8 v-strong=780a01306fff v-strong-live=5e7b6e6ecee0 v-italic=dc2e27ed613d v-italic-live=7420f63e561e v-keyboard=84d870e92073 v-keyboard-live=88435fc276c8 v-content=29c4fddf9585 v-content-live=c64ca2f5b0b9 v-copyable=234ed60b2fb3 v-copyable-live=3752ec6f7625 v-editable=a68626545885 v-editable-live=bde0eeaedd18 v-editing=2e158277ede3 v-editing-live=2b86fdbdc727 v-ellipsis=42cda1fb6fcc v-ellipsis-live=c03883c617e1 v-expanded=c60f6e34c0ab v-expanded-live=9f3260b9ce51 v-actions=c987c82fd607 v-actions-live=b9a8da2af2a3 v-shimmer=348d68ef1700 v-shimmer-live=92b5a052785b v-children=0ff9107435c7 v-children-live=29b2e4d954c8 v-level=48f53a19ba8c v-level-live=e9397fcf3d44 v-classnames=666f3f8a8757 v-classnames-live=548d8a9fe87d v-styles=601157800037 v-styles-live=f4b5d3872410 v-style=eb1e1e52d7a7 v-style-live=e4fa352cf708 v-copyable-text=28ab33c348ff v-copyable-text-live=aa9a2782f550 v-copyable-icon=c54838b3b4d3 v-copyable-icon-live=0a2710782c0c v-copyable-tooltips=5154f5bb7131 v-copyable-tooltips-live=7c1f907b17cf v-copyable-tabindex=580f6702a5a0 v-copyable-tabindex-live=0be8ac2cba7d v-editable-tabindex=c627b7391a7d v-editable-tabindex-live=2d588cfe8cfc v-editable-text=f3a69999121d v-editable-text-live=9ebe8c4a4ed1 v-editable-maxlength=619d861a5443 v-editable-maxlength-live=862aa7ccd48b v-editable-autosize=63d276f95270 v-editable-autosize-live=ac4f770d93c7 v-editable-icon=c9f247b7231d v-editable-icon-live=94a4debdede4 v-editable-tooltip=f0f7d3525044 v-editable-tooltip-live=695d93545dfc v-editable-entericon=92e099e466b3 v-editable-entericon-live=8b5a085faa07 v-editable-triggertype=42c31742ae2f v-editable-triggertype-live=926a841dd437 v-ellipsis-rows=26536bf33505 v-ellipsis-rows-live=8ef66f2fe702 v-ellipsis-expandable=96828f41dad0 v-ellipsis-expandable-live=40dbda21c48f v-ellipsis-suffix=0c4638760907 v-ellipsis-suffix-live=4c0e91dc1254 v-ellipsis-symbol=a584992fd0f3 v-ellipsis-symbol-live=ca38ea79114b v-ellipsis-tooltip=09cd336d09db v-ellipsis-tooltip-live=97ecd5e32d02 -->
