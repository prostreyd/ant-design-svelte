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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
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

<!-- three-views runs: basic-1=69013c508bd9 basic-2=c682b636e44a basic-3=0e9486f44be4 basic-4=f2921ad96eda basic-5=614b2c4184a5 basic-6=81c210effc8f basic-7=e054e3317b13 disabled-1=b005c012ff2c disabled-2=7e937039fa23 disabled-3=9ef9efbf88e8 disabled-4=ae4355a329e6 disabled-5=ac6e382a5468 disabled-6=5b5a222ee94a disabled-7=72adab94a5ab group-1=9ba67435af86 group-2=013ecbdb50b7 group-3=0895ff7aefa1 group-4=eae6e31a6852 group-5=ca19463350dd group-6=42a32bd5cc9e group-7=b3373fbabcf9 options-1=4e3c9f958f60 options-2=0439725482ed options-3=4453e4a4d3fe options-4=627d6651e236 options-5=99a2762cd72a options-6=c62934a7ae5a options-7=3b5f5c720d65 button-1=1c3a3dfbb3b2 button-2=69c204e21556 button-3=e3b150edde5e button-4=31c7cb8d5d71 button-5=333a2ae056db button-6=46e805540f39 button-7=d427452fb8b4 size-1=7e8f17215cd4 size-2=4d5c65448e74 size-3=b2a887eb0d2b size-4=a55fee6f736d size-5=0bf0f6355efd size-6=a9a188597fff size-7=9efcf36c9472 layout-1=beef5ceb778c layout-2=190d1b4eea45 layout-3=901488ca5c8f layout-4=25039bf32a3b layout-5=a5adceff4ee5 layout-6=c183611a22ec layout-7=9ba0c4b583ee controlled-1=3f5e47ccc9de controlled-2=0bcc8c760b44 controlled-3=32f615eb20b2 controlled-4=9337a1d2dd39 controlled-5=35eda634a693 controlled-6=3d134f03c7cd controlled-7=993a85e06e34 semantic-1=5490f67e54df semantic-2=2578149ee624 semantic-3=cffa5f16c7e8 semantic-4=1fc04ea0be7d semantic-5=b601b9b56a45 semantic-6=6f05830cbfea semantic-7=d0ec7e09caca labels-1=0bf32cf5ecd3 labels-2=3c4a8077f8ed labels-3=d699ad0318b7 labels-4=0ce83a9e584f labels-5=181856453f7f labels-6=cbc673733c13 labels-7=f08f504665a8 native-1=e9f91b828afb native-2=88d36abc33ab native-3=bf59e52b5a39 native-4=590e5488bcf3 native-5=79700fae32c1 native-6=b1d04da90be4 native-7=d84608848a0f keyboard-1=ec1465fda02d keyboard-2=668aa459aad8 keyboard-3=eec718484ee2 keyboard-4=dfc7c781cf44 keyboard-5=f35d02dd7820 keyboard-6=d68d0dbd1c3b keyboard-7=647f298c6704 places=e8ff418fa7bd places-buttons=33e5bd8d1ad8 m-typical=24d2dc24a3c1 m-focus-disabled=7555fb8b5b37 m-focus-rapid=a0e0b8b59e7c m-blur-disabled=0f71044f6b2e m-blur-rapid=31affc121c5d v-checked=f9fd0cdc64c3 v-checked-live=59aa2380b341 v-disabled=b9c6cbf2d710 v-disabled-live=4d03b8879a08 v-api-children=ddb1bb1b240c v-api-children-live=7467b4634cd0 v-title=62e5e92e9dbd v-title-live=787b11c35fcb v-button-checked=9eba34d0bf61 v-button-checked-live=8b23f8805358 v-button-disabled=20fc4c065ae1 v-button-disabled-live=6838f96cb487 v-button-children=538ea6281739 v-button-children-live=e5f96bb9b7ee v-button-title=492fe35fb894 v-button-title-live=f492a0659e6b v-classnames=471e987843c2 v-classnames-live=802139d61714 v-styles=aabad350f2ff v-styles-live=b13a2c43c2d0 v-style=6d81e939bc68 v-style-live=1ee4faee1d1a v-button-classnames=3c0292bb27c4 v-button-classnames-live=1c9d6a4efdec v-button-styles=19d34441d375 v-button-styles-live=1eed45495eee v-button-style=c2fff7f7e30a v-button-style-live=58508901e1fe v-group-classnames=202fbd85e2aa v-group-classnames-live=e83eb39cd651 v-group-styles=87661ef36db9 v-group-styles-live=b7339fab03fe v-group-style=705cda5d775f v-group-style-live=c8dc862a9883 v-group-value=32240e7a8a0d v-group-value-live=3d8369a74cba v-group-options=044b67a8a369 v-group-options-buttons=7d0b3cb10c1f v-group-options-live=ece6d21f29e0 v-group-optiontype=1af30360ec97 v-group-optiontype-live=4694c690be61 v-group-buttonstyle=f2405f2a222f v-group-buttonstyle-live=5cccd4e400fc v-group-size=91d069e9ef63 v-group-size-live=f1dbd97b197c v-group-orientation=8159b2e72b00 v-group-orientation-live=1b7fe4462754 v-group-vertical=ea60f2217f31 v-group-vertical-live=e821e553585f v-group-block=c6bf9bebd24f v-group-block-live=2803ccb440ac v-group-disabled=a59caa3da041 v-group-disabled-live=bcd1b17cc7f7 v-group-children=5ab52db3d814 v-group-children-live=772a592ac7aa v-option-label=40a0eee9a2cf v-option-label-live=2be281f4c37c v-option-value=4904e7041902 v-option-value-live=2380ee94f8cc v-option-disabled=e195251ae3d2 v-option-disabled-live=ebd7048088ee v-option-title=9a8977acbf10 v-option-title-live=1320b854de80 v-option-id=092f0e98cc3d v-option-id-live=6c57bc7a5c46 v-option-required=474dfe4f5008 v-option-required-live=5059740c3dcc v-option-style=ee99cb8121a6 v-option-style-live=4ff9adfcac4b v-button-title-usual=c2fe7ca31d8e v-group-value-texts=7bc92ea2c8cd v-group-value-numbers=dfda913f6697 -->
