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
| group-early | edge [rapid] | `group`, `value` (group), `onchange` (group) | Press Pear before the scripts of the page have come (H1 F2 S1 R2) | Pear stays chosen, alone, and the lines under the group name it | ok | A1 |
| button-early | edge [rapid] | `button`, `value` (group) | Press the second button before the scripts of the page have come (H1 F2 S1 R2) | it stays chosen and is drawn as chosen, the first one is not | ok | A1 |

<!-- three-views runs: basic-1=e43a28e432d1 basic-2=dc867b3f0f58 basic-3=374328aac3ce basic-4=125a2ccdcf03 basic-5=e0b54e007498 basic-6=fd3fb58d9ed2 basic-7=d9644a607b95 disabled-1=1ded3a121551 disabled-2=29031acd7843 disabled-3=4e190a4733a1 disabled-4=c89052c9cd08 disabled-5=cbfeaa8864b7 disabled-6=593151ad113d disabled-7=130d902a762d group-1=9ad2881c3232 group-2=4329ec861b47 group-3=9a315510829b group-4=3694bafe2c98 group-5=2e575886cc62 group-6=2ca9b2c114f2 group-7=ac97417ab48d options-1=e70322759737 options-2=0760a9e14c6f options-3=6571e6e81457 options-4=2f8b727cbfd0 options-5=7c89bcea5af6 options-6=b0f7c7a12c60 options-7=2283dc6f7f3c button-1=a3ab593de22f button-2=09917609247c button-3=4fc380144226 button-4=a214bdbf8550 button-5=825bf894c4d0 button-6=36852fbf1b2c button-7=db6a3235d195 size-1=268ccf3bf668 size-2=6e6f481ddf5c size-3=48bd0484ac12 size-4=24d171619e57 size-5=af13b106766e size-6=7d612eac0eda size-7=1cd8d2cbe5b7 layout-1=17545ab62006 layout-2=2fc151892049 layout-3=bc7002794831 layout-4=c84a0b3991cf layout-5=122d5e7e6471 layout-6=8d0d51631da5 layout-7=0d691934d629 controlled-1=2c80a39d9412 controlled-2=77389d3ef228 controlled-3=be6efcc0cda5 controlled-4=d354638f89be controlled-5=29e980e3f83f controlled-6=22085183305e controlled-7=73174f36a447 semantic-1=e9382d129de2 semantic-2=77a4e9b262a4 semantic-3=75685bdb3e4c semantic-4=23d08082defd semantic-5=6b96eb04d78f semantic-6=099386e82352 semantic-7=893e7433df54 labels-1=e49e3366bf65 labels-2=8f7d09185166 labels-3=5892c1b632da labels-4=02c8c2422261 labels-5=689703c108da labels-6=ee072184825c labels-7=9f4da9d882df native-1=c7dec3ca0380 native-2=9160a9288a87 native-3=f3a9bd077fb6 native-4=37d92d62fce3 native-5=d44e14f6775d native-6=cd31bb6f2b18 native-7=744556f878aa keyboard-1=35a5d9d10c10 keyboard-2=3e7dca0fda54 keyboard-3=469cfbfc9c5c keyboard-4=26c90f3719aa keyboard-5=1720cc0e2192 keyboard-6=94208921b275 keyboard-7=1cbda7ee1acc places=7c0603e8ff28 places-buttons=173181b00f80 m-typical=e335ce681caf m-focus-disabled=f0838e4e7ab1 m-focus-rapid=e29f2beac45b m-blur-disabled=3a0aa28542cc m-blur-rapid=bfd8b05adc0c v-checked=e9d6b8fd8c47 v-checked-live=d4763b5149a3 v-disabled=c448dcd3eb45 v-disabled-live=223351beff31 v-api-children=8044fdb9a82f v-api-children-live=958ee8af4bf8 v-title=2af2a877e62e v-title-live=c68aa5266fac v-button-checked=cae2c07fd821 v-button-checked-live=141997203736 v-button-disabled=2c9edbbc2c75 v-button-disabled-live=a181ac693c83 v-button-children=5c702e980fdf v-button-children-live=df39503e32f4 v-button-title=77c066e37890 v-button-title-live=fda19ec794ee v-classnames=0760c2592621 v-classnames-live=161d5a25a196 v-styles=99b202d5c378 v-styles-live=7aefc1448d87 v-style=4249c6f9264d v-style-live=ca575e27c0a2 v-button-classnames=f7d01a9cae3d v-button-classnames-live=d9b7c3a89bc9 v-button-styles=93e9fd4be918 v-button-styles-live=986d62b4ff9f v-button-style=68767ffd61a5 v-button-style-live=90a64d86c6e4 v-group-classnames=25f4437332f7 v-group-classnames-live=8cb655109bb5 v-group-styles=f933e9f1122a v-group-styles-live=4e92c4f06bc0 v-group-style=1ef74537590a v-group-style-live=596aa75e7a3a v-group-value=1fda527383b4 v-group-value-live=b5d0312517fd v-group-options=269a6401a228 v-group-options-buttons=cd55fd476843 v-group-options-live=fd63c1e96a4c v-group-optiontype=29265ccbbe5f v-group-optiontype-live=73476157493e v-group-buttonstyle=2ff864d0603d v-group-buttonstyle-live=f4f83f6d4ed4 v-group-size=6992fbec5164 v-group-size-live=b27229de96ef v-group-orientation=194cf612560b v-group-orientation-live=95a4e4f12944 v-group-vertical=3b309622f07f v-group-vertical-live=6c255ee4e41e v-group-block=66fb0b39c8fe v-group-block-live=acaaa109e1c6 v-group-disabled=788541760f74 v-group-disabled-live=35a04f6b1667 v-group-children=e75bbb06ba0b v-group-children-live=8dce0535f425 v-option-label=67a705ea485b v-option-label-live=84d78c2f610d v-option-value=ca852bd950c7 v-option-value-live=e82313dca064 v-option-disabled=c1d5a757d067 v-option-disabled-live=e92c0a3d3425 v-option-title=d03c7f817191 v-option-title-live=390891e66b52 v-option-id=7ca86ec6eddb v-option-id-live=a94b2d453d51 v-option-required=3161711319c9 v-option-required-live=bc4f457be79d v-option-style=3fb7a67f0369 v-option-style-live=de9224d049c8 v-button-title-usual=2274d38c9837 v-group-value-texts=13c0a0cb2547 v-group-value-numbers=4db4721d53a2 group-early=89fa3c3cb4f3 button-early=6cc48d892e87 -->
