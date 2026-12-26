# Three views: Radio, scenarios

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

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `checked` (api), `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `checked` (api), `children` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `checked` (api), `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| disabled-1 | typical | `disabled`, `disabled` (api), `checked` (api), `disabled` (group), `disabled` (option) | Look at the example | every part in its place, nothing cut | ok |
| disabled-2 | typical | `disabled`, `disabled` (api), `checked` (api), `disabled` (group), `disabled` (option) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api), `checked` (api), `disabled` (group), `disabled` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-7 | edge [double-click, rapid] | `disabled` | Every button pressed twice at once | no error | ok |
| group-1 | typical | `group`, `value` (group), `name` (group), `children` (group), `value` (api) | Look at the example | every part in its place, nothing cut | ok |
| group-2 | typical | `group`, `value` (group), `name` (group), `children` (group), `value` (api) | Use the example as it is meant | it does what it says | ok |
| group-3 | middle | `group` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| group-4 | edge [rtl] | `group`, `value` (group), `name` (group), `children` (group), `value` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| group-5 | edge [forced-colors, keyboard-only, tab-back] | `group` | Tab through the example in forced colors and back | every stop has an outline | ok |
| group-6 | edge [zoom-200, large-font] | `group` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| group-7 | edge [double-click, rapid] | `group` | Every button pressed twice at once | no error | ok |
| options-1 | typical | `options`, `options` (group), `value` (group), `label` (option), `value` (option), `disabled` (option), `title` (option), `id` (option), `required` (option) | Look at the example | every part in its place, nothing cut | ok |
| options-2 | typical | `options`, `options` (group), `value` (group), `label` (option), `value` (option), `disabled` (option), `title` (option), `id` (option), `required` (option) | Use the example as it is meant | it does what it says | ok |
| options-3 | middle | `options` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| options-4 | edge [rtl] | `options`, `options` (group), `value` (group), `label` (option), `value` (option), `disabled` (option), `title` (option), `id` (option), `required` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| options-5 | edge [forced-colors, keyboard-only, tab-back] | `options` | Tab through the example in forced colors and back | every stop has an outline | ok |
| options-6 | edge [zoom-200, large-font] | `options` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| options-7 | edge [double-click, rapid] | `options` | Every button pressed twice at once | no error | ok |
| button-1 | typical | `button`, `optionType` (group), `buttonStyle` (group), `value` (group), `value` (button), `children` (button), `disabled` (button), `checked` (button) | Look at the example | every part in its place, nothing cut | ok |
| button-2 | typical | `button`, `optionType` (group), `buttonStyle` (group), `value` (group), `value` (button), `children` (button), `disabled` (button), `checked` (button) | Use the example as it is meant | it does what it says | ok |
| button-3 | middle | `button` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| button-4 | edge [rtl] | `button`, `optionType` (group), `buttonStyle` (group), `value` (group), `value` (button), `children` (button), `disabled` (button), `checked` (button) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| button-5 | edge [forced-colors, keyboard-only, tab-back] | `button` | Tab through the example in forced colors and back | every stop has an outline | ok |
| button-6 | edge [zoom-200, large-font] | `button` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| button-7 | edge [double-click, rapid] | `button` | Every button pressed twice at once | no error | ok |
| size-1 | typical | `size`, `size` (group) | Look at the example | every part in its place, nothing cut | ok |
| size-2 | typical | `size`, `size` (group) | Use the example as it is meant | it does what it says | ok |
| size-3 | middle | `size` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| size-4 | edge [rtl] | `size`, `size` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| size-5 | edge [forced-colors, keyboard-only, tab-back] | `size` | Tab through the example in forced colors and back | every stop has an outline | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| size-7 | edge [double-click, rapid] | `size` | Every button pressed twice at once | no error | ok |
| layout-1 | typical | `layout`, `orientation` (group), `vertical` (group), `block` (group), `children` (group) | Look at the example | every part in its place, nothing cut | ok |
| layout-2 | typical | `layout`, `orientation` (group), `vertical` (group), `block` (group), `children` (group) | Use the example as it is meant | it does what it says | ok |
| layout-3 | middle | `layout` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| layout-4 | edge [rtl] | `layout`, `orientation` (group), `vertical` (group), `block` (group), `children` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| layout-5 | edge [forced-colors, keyboard-only, tab-back] | `layout` | Tab through the example in forced colors and back | every stop has an outline | ok |
| layout-6 | edge [zoom-200, large-font] | `layout` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| layout-7 | edge [double-click, rapid] | `layout` | Every button pressed twice at once | no error | ok |
| controlled-1 | typical | `controlled`, `checked` (api), `value` (group) | Look at the example | every part in its place, nothing cut | ok |
| controlled-2 | typical | `controlled`, `checked` (api), `value` (group) | Use the example as it is meant | it does what it says | ok |
| controlled-3 | middle | `controlled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| controlled-4 | edge [rtl] | `controlled`, `checked` (api), `value` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| controlled-5 | edge [forced-colors, keyboard-only, tab-back] | `controlled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| controlled-6 | edge [zoom-200, large-font] | `controlled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| controlled-7 | edge [double-click, rapid] | `controlled` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api), `classNames` (button), `styles` (button), `class` (button), `style` (button), `classNames` (group), `styles` (group), `class` (group), `style` (group), `class` (option), `style` (option) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api), `classNames` (button), `styles` (button), `class` (button), `style` (button), `classNames` (group), `styles` (group), `class` (group), `style` (group), `class` (option), `style` (option) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api), `classNames` (button), `styles` (button), `class` (button), `style` (button), `classNames` (group), `styles` (group), `class` (group), `style` (group), `class` (option), `style` (option) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| labels-1 | typical | `labels`, `title` (api), `native attributes` (api) | Look at the example | every part in its place, nothing cut | ok |
| labels-2 | typical | `labels`, `title` (api), `native attributes` (api) | Use the example as it is meant | it does what it says | ok |
| labels-3 | middle | `labels` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| labels-4 | edge [rtl] | `labels`, `title` (api), `native attributes` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| labels-5 | edge [forced-colors, keyboard-only, tab-back] | `labels` | Tab through the example in forced colors and back | every stop has an outline | ok |
| labels-6 | edge [zoom-200, large-font] | `labels` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| labels-7 | edge [double-click, rapid] | `labels` | Every button pressed twice at once | no error | ok |
| native-1 | typical | `native`, `name` (api), `value` (api), `name` (group), `native attributes` (group) | Look at the example | every part in its place, nothing cut | ok |
| native-2 | typical | `native`, `name` (api), `value` (api), `name` (group), `native attributes` (group) | Use the example as it is meant | it does what it says | ok |
| native-3 | middle | `native` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| native-4 | edge [rtl] | `native`, `name` (api), `value` (api), `name` (group), `native attributes` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| native-5 | edge [forced-colors, keyboard-only, tab-back] | `native` | Tab through the example in forced colors and back | every stop has an outline | ok |
| native-6 | edge [zoom-200, large-font] | `native` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| native-7 | edge [double-click, rapid] | `native` | Every button pressed twice at once | no error | ok |
| keyboard-1 | typical | `keyboard`, `value` (group) | Look at the example | every part in its place, nothing cut | ok |
| keyboard-2 | typical | `keyboard`, `value` (group) | Use the example as it is meant | it does what it says | ok |
| keyboard-3 | middle | `keyboard` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| keyboard-4 | edge [rtl] | `keyboard`, `value` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| keyboard-5 | edge [forced-colors, keyboard-only, tab-back] | `keyboard` | Tab through the example in forced colors and back | every stop has an outline | ok |
| keyboard-6 | edge [zoom-200, large-font] | `keyboard` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| keyboard-7 | edge [double-click, rapid] | `keyboard` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| places-buttons | edge [long-item, no-spaces] | `button` | Buttons in a flex row beside a long text and in a column of 90 px | they keep to their place | ok |
| m-typical | typical | `focus` (method), `blur` (method) | Focus by the method, then blur | the outline comes and goes | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | On a disabled one | no error | ok |
| m-focus-rapid | edge [rapid] | `focus` (method) | Called ten times at once | no error | ok |
| m-blur-disabled | edge [disabled-mix] | `blur` (method) | On a disabled one | no error | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | Called ten times at once | no error | ok |
| v-checked | edge [wrong-value] | `checked` (api) | The values `null`, `'x'`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checked-live | edge [live-change, rapid] | `checked` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-api-children | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `children` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | the text wraps or is cut in its place | ok |
| v-api-children-live | edge [live-change, long-item] | `children` (api) | A picture of 100 px; a text that goes | no error | ok |
| v-title | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `title` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-title-live | edge [live-change, rapid] | `title` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-button-checked | edge [wrong-value] | `checked` (button) | The values `null`, `'x'`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-button-checked-live | edge [live-change, rapid] | `checked` (button) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-button-disabled | edge [disabled-mix] | `disabled` (button) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-button-disabled-live | edge [live-change, rapid] | `disabled` (button) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-button-children | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `children` (button) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | the text wraps or is cut in its place | ok |
| v-button-children-live | edge [live-change, long-item] | `children` (button) | A picture of 100 px; a text that goes | no error | ok |
| v-button-title | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `title` (button) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-button-title-live | edge [live-change, rapid] | `title` (button) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ label: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-button-classnames | edge [empty, wrong-value] | `classNames` (button) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-button-classnames-live | edge [live-change, rapid] | `classNames` (button) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-button-styles | edge [large-font, wrong-value] | `styles` (button) | The values `{ label: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-button-styles-live | edge [live-change, rapid] | `styles` (button) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-button-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (button) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-button-style-live | edge [live-change, rapid] | `style` (button) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-classnames | edge [empty, wrong-value] | `classNames` (group) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-classnames-live | edge [live-change, rapid] | `classNames` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-styles | edge [large-font, wrong-value] | `styles` (group) | The values `{ itemLabel: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-styles-live | edge [live-change, rapid] | `styles` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (group) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-style-live | edge [live-change, rapid] | `style` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-value | edge [wrong-value] | `value` (group) | The values `'nope'`, `null`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-value-live | edge [live-change, rapid] | `value` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-options | edge [no-items, one-item, many-items, long-text, no-spaces, empty, only-spaces, rtl] | `options` (group) | None, one, forty, long, a word of 90 letters, an empty one, spaces, Hebrew | they wrap | ok |
| v-group-options-buttons | edge [many-items, long-text, no-spaces] | `options` (group) | The same as buttons, at rest, vertical and in the full width | they wrap, a long text is cut or wraps | ok |
| v-group-options-live | edge [live-change, rapid] | `options` (group) | A chosen option goes and comes back | no error | ok |
| v-group-optiontype | edge [wrong-value, empty] | `optionType` (group) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-optiontype-live | edge [live-change, rapid] | `optionType` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-buttonstyle | edge [wrong-value, empty] | `buttonStyle` (group) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-buttonstyle-live | edge [live-change, rapid] | `buttonStyle` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-size | edge [wrong-value, empty] | `size` (group) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-size-live | edge [live-change, rapid] | `size` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-orientation | edge [wrong-value] | `orientation` (group) | The values `'x'`, `'vertical'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-orientation-live | edge [live-change, rapid] | `orientation` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-vertical | edge [long-text] | `vertical` (group) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-vertical-live | edge [live-change, rapid] | `vertical` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-block | edge [long-text] | `block` (group) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-block-live | edge [live-change, rapid] | `block` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-disabled | edge [disabled-mix] | `disabled` (group) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-disabled-live | edge [live-change, rapid] | `disabled` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-children | edge [long-item, long-text] | `children` (group) | Choices of the app in a flex row that does not wrap | their texts wrap | ok |
| v-group-children-live | edge [live-change, no-items] | `children` (group) | The chosen one goes | no error | ok |
| v-option-label | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `label` (option) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-option-label-live | edge [live-change, rapid] | `label` (option) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-option-value | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, zero, negative, huge] | `value` (option) | Every text and number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-option-value-live | edge [live-change, rapid] | `value` (option) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-option-disabled | edge [disabled-mix] | `disabled` (option) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-option-disabled-live | edge [live-change, rapid] | `disabled` (option) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-option-title | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `title` (option) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-option-title-live | edge [live-change, rapid] | `title` (option) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-option-id | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `id` (option) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-option-id-live | edge [live-change, rapid] | `id` (option) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-option-required | edge [disabled-mix] | `required` (option) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-option-required-live | edge [live-change, rapid] | `required` (option) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-option-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (option) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-option-style-live | edge [live-change, rapid] | `style` (option) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-button-title-usual | typical | `title` (button) | A button with a `title` | the usual look | ok |
| v-group-value-texts | edge [empty, only-spaces, long-text, rtl] | `value` (group) | Texts that no option has | none is chosen | ok |
| v-group-value-numbers | edge [zero, negative, huge] | `value` (group) | 0, -5 and 1000000 | none is chosen | ok |
| group-early | edge [rapid] | `group`, `value` (group), `onchange` (group) | Press Pear before the scripts of the page have come | Pear stays chosen, alone, and the lines under the group name it | ok | A8 (H1 F2 S1 R2) |
| button-early | edge [rapid] | `button`, `value` (group) | Press the second button before the scripts of the page have come | it stays chosen and is drawn as chosen, the first one is not | ok | A8 (H1 F2 S1 R2) |

<!-- three-views runs: basic-1=fe0664d7dcac basic-2=66e7775311a9 basic-3=b0b4eca03ab9 basic-4=8cbb57abc60a basic-5=e510f9104c9b basic-6=20614da0d331 basic-7=137f72282433 disabled-1=b2af7681b102 disabled-2=c83ca6657ef5 disabled-3=ee77576954b7 disabled-4=0dc106ee0f49 disabled-5=66cba5948bd0 disabled-6=e6793ad4a3c0 disabled-7=639379b96f17 group-1=8344ab523b76 group-2=1423641e8ac5 group-3=d91ec9df2d5c group-4=8eb6e71a608b group-5=28a91cb55bb0 group-6=53cfb4d1ca2e group-7=ba5615109ecf options-1=3654ef0c5529 options-2=e899e2b9ece8 options-3=a1425dc924e7 options-4=93e0dba66f38 options-5=0ce13c336d20 options-6=8bb55a9b421e options-7=1569b3953cb2 button-1=5794aef55e4d button-2=a1c9ed918e95 button-3=f8b52a972119 button-4=8f25eca0bdb0 button-5=e6b874c3f992 button-6=238e4102b0d7 button-7=36102d013790 size-1=16d6c511c58e size-2=e4dcc83043b2 size-3=1961e2f62bd4 size-4=ece5da6cd0d1 size-5=4a22a66da53b size-6=5886df4a5c72 size-7=9a54c65a50ac layout-1=6be7479fcbf8 layout-2=1bb12aa37426 layout-3=0f3bdc19deb3 layout-4=548f36577bf5 layout-5=07940faa1d9c layout-6=d89e12a489a7 layout-7=eaac4b37603e controlled-1=fdbbb86c22fd controlled-2=ac7aeba20a1c controlled-3=ce6c22b8a9de controlled-4=8c4e5db6ced1 controlled-5=7d7ef03981ca controlled-6=193defb6a336 controlled-7=efb07a89ac68 semantic-1=abca821847d7 semantic-2=9c68133836b4 semantic-3=3ae70528cc4a semantic-4=f93205bf4650 semantic-5=ac2f47d906a8 semantic-6=d5f98a322789 semantic-7=a0086ead574b labels-1=72d6a04485af labels-2=81a52c739c71 labels-3=4732ee328d74 labels-4=df410eeb67ff labels-5=9533d2fc2131 labels-6=ebb789980d29 labels-7=0c403277f8f8 native-1=5ce736d2af31 native-2=a5282adfc7c0 native-3=6b1aa0522542 native-4=f022078b1c74 native-5=a9ebedee12b5 native-6=d1a5d28bb703 native-7=3480af7dba48 keyboard-1=a511b973f0c5 keyboard-2=bd7537d40246 keyboard-3=cccfaff3f901 keyboard-4=74e3a3c69487 keyboard-5=8064558950f9 keyboard-6=3c47e7c61635 keyboard-7=ece253840b06 places=d043bd61bf52 places-buttons=c3c45d37830b m-typical=30dd1b5f724a m-focus-disabled=54deb9627ced m-focus-rapid=e3b5e47a290b m-blur-disabled=6fae6bfc8bbb m-blur-rapid=96d28c137eaf v-checked=66dfc5ea472c v-checked-live=0a176b7dbb77 v-disabled=8af7da6225e9 v-disabled-live=8b010cb2f66d v-api-children=553150b9bb37 v-api-children-live=afc3e62dd921 v-title=53dbb8201f8b v-title-live=6b42b9d2083f v-button-checked=9ba4b6d1b734 v-button-checked-live=0f550c728e72 v-button-disabled=b8506a19beda v-button-disabled-live=2ead9ddf6f14 v-button-children=406270805b3f v-button-children-live=598a318d0752 v-button-title=fe6151676abc v-button-title-live=d403cd3ada5d v-classnames=c2892632e0df v-classnames-live=b4bf88be25f2 v-styles=a1e8645a5692 v-styles-live=5f1e5fff4c0b v-style=fb79d3a9a8a7 v-style-live=eebed759f31f v-button-classnames=135130dd11ec v-button-classnames-live=50a2d3097a01 v-button-styles=cdf65bd1d61a v-button-styles-live=5d46112f37c9 v-button-style=d6210bfb0774 v-button-style-live=8913f3e2b44f v-group-classnames=d2e5008dc818 v-group-classnames-live=26c576ff39a0 v-group-styles=3e446037bef7 v-group-styles-live=e167391ae97a v-group-style=facf35ee6fe8 v-group-style-live=99ca9e967911 v-group-value=c72d51935ed2 v-group-value-live=e4d3edfd0520 v-group-options=3dfd50f0bf0d v-group-options-buttons=18a6b880ce00 v-group-options-live=757e8531ff6a v-group-optiontype=9e89c6c6f8a1 v-group-optiontype-live=4647dcfb9a5b v-group-buttonstyle=ca0664f27ada v-group-buttonstyle-live=2d00046dd27f v-group-size=c56653e79164 v-group-size-live=9865ff1d8383 v-group-orientation=b58bc4cf6dc7 v-group-orientation-live=4b1e8da7858b v-group-vertical=b9bd659ca8be v-group-vertical-live=fbbe74f64cff v-group-block=664ed3ee1ffb v-group-block-live=d7b4d3ffe466 v-group-disabled=4a7b0d6398a1 v-group-disabled-live=bba8e1391c12 v-group-children=972923747e8b v-group-children-live=e6b4f8e5e0cf v-option-label=7c09a702f72d v-option-label-live=a8436ed09311 v-option-value=f88730d3027e v-option-value-live=6a53a4154629 v-option-disabled=f03c03930f93 v-option-disabled-live=49a1e3df69d8 v-option-title=d720a4a4f598 v-option-title-live=062028d903e3 v-option-id=cbb034b0138b v-option-id-live=91fa8d39946b v-option-required=43e9e2ca7e81 v-option-required-live=69e37de6ad5a v-option-style=6167a0531baa v-option-style-live=44484cbfe9d3 v-button-title-usual=2e17f165dda9 v-group-value-texts=885cedf77d9d v-group-value-numbers=ab2c2c7c1459 group-early=4e8bd30b54f0 button-early=bd0d7eb75f1e -->
