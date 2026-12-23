# Three views: Checkbox, scenarios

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
| disabled-1 | typical | `disabled`, `disabled` (api), `indeterminate` (api), `disabled` (group) | Look at the example | every part in its place, nothing cut | ok |
| disabled-2 | typical | `disabled`, `disabled` (api), `indeterminate` (api), `disabled` (group) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api), `indeterminate` (api), `disabled` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-7 | edge [double-click, rapid] | `disabled` | Every button pressed twice at once | no error | ok |
| controlled-1 | typical | `controlled`, `checked` (api) | Look at the example | every part in its place, nothing cut | ok |
| controlled-2 | typical | `controlled`, `checked` (api) | Use the example as it is meant | it does what it says | ok |
| controlled-3 | middle | `controlled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| controlled-4 | edge [rtl] | `controlled`, `checked` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| controlled-5 | edge [forced-colors, keyboard-only, tab-back] | `controlled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| controlled-6 | edge [zoom-200, large-font] | `controlled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| controlled-7 | edge [double-click, rapid] | `controlled` | Every button pressed twice at once | no error | ok |
| check-all-1 | typical | `check-all`, `indeterminate` (api), `value` (group) | Look at the example | every part in its place, nothing cut | ok |
| check-all-2 | typical | `check-all`, `indeterminate` (api), `value` (group) | Use the example as it is meant | it does what it says | ok |
| check-all-3 | middle | `check-all` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| check-all-4 | edge [rtl] | `check-all`, `indeterminate` (api), `value` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| check-all-5 | edge [forced-colors, keyboard-only, tab-back] | `check-all` | Tab through the example in forced colors and back | every stop has an outline | ok |
| check-all-6 | edge [zoom-200, large-font] | `check-all` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| check-all-7 | edge [double-click, rapid] | `check-all` | Every button pressed twice at once | no error | ok |
| group-1 | typical | `group`, `value` (group), `options` (group), `disabled` (group), `name` (group), `name` (api) | Look at the example | every part in its place, nothing cut | ok |
| group-2 | typical | `group`, `value` (group), `options` (group), `disabled` (group), `name` (group), `name` (api) | Use the example as it is meant | it does what it says | ok |
| group-3 | middle | `group` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| group-4 | edge [rtl] | `group`, `value` (group), `options` (group), `disabled` (group), `name` (group), `name` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| group-5 | edge [forced-colors, keyboard-only, tab-back] | `group` | Tab through the example in forced colors and back | every stop has an outline | ok |
| group-6 | edge [zoom-200, large-font] | `group` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| group-7 | edge [double-click, rapid] | `group` | Every button pressed twice at once | no error | ok |
| layout-1 | typical | `layout`, `children` (group), `style` (group), `value` (api) | Look at the example | every part in its place, nothing cut | ok |
| layout-2 | typical | `layout`, `children` (group), `style` (group), `value` (api) | Use the example as it is meant | it does what it says | ok |
| layout-3 | middle | `layout` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| layout-4 | edge [rtl] | `layout`, `children` (group), `style` (group), `value` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| layout-5 | edge [forced-colors, keyboard-only, tab-back] | `layout` | Tab through the example in forced colors and back | every stop has an outline | ok |
| layout-6 | edge [zoom-200, large-font] | `layout` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| layout-7 | edge [double-click, rapid] | `layout` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api), `classNames` (group), `styles` (group), `class` (group), `style` (group) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api), `classNames` (group), `styles` (group), `class` (group), `style` (group) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api), `classNames` (group), `styles` (group), `class` (group), `style` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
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
| native-1 | typical | `native`, `name` (api), `value` (api), `name` (group) | Look at the example | every part in its place, nothing cut | ok |
| native-2 | typical | `native`, `name` (api), `value` (api), `name` (group) | Use the example as it is meant | it does what it says | ok |
| native-3 | middle | `native` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| native-4 | edge [rtl] | `native`, `name` (api), `value` (api), `name` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| native-5 | edge [forced-colors, keyboard-only, tab-back] | `native` | Tab through the example in forced colors and back | every stop has an outline | ok |
| native-6 | edge [zoom-200, large-font] | `native` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| native-7 | edge [double-click, rapid] | `native` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| m-typical | typical | `focus` (method), `blur` (method) | Focus by the method, then blur | the outline comes and goes | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | On a disabled box | no error | ok |
| m-focus-rapid | edge [rapid] | `focus` (method) | Called ten times at once | no error | ok |
| m-blur-disabled | edge [disabled-mix] | `blur` (method) | On a disabled box | no error | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | Called ten times at once | no error | ok |
| v-checked | edge [wrong-value] | `checked` (api) | The values `null`, `'x'`, `undefined`, `1` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checked-live | edge [live-change, rapid] | `checked` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-indeterminate | edge [disabled-mix] | `indeterminate` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-indeterminate-live | edge [live-change, rapid] | `indeterminate` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `children` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | the text wraps beside the box | ok |
| v-children-parts | edge [long-item, live-change] | `children` (api) | A picture of 100 px and a text of several lines, then nothing | the box stays at the first line | ok |
| v-title | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `title` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-title-live | edge [live-change, rapid] | `title` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ label: { 'font-size': '28px' } }`, `{}`, `{ nope: { color: "red" } }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-classnames | edge [empty, wrong-value] | `classNames` (group) | The values `{ root: "", nope: "x" }`, `undefined`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-classnames-live | edge [live-change, rapid] | `classNames` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-styles | edge [large-font, wrong-value] | `styles` (group) | The values `{ itemLabel: { 'font-size': '28px' } }`, `{}`, `{ nope: { color: "red" } }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-styles-live | edge [live-change, rapid] | `styles` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (group) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-style-live | edge [live-change, rapid] | `style` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-value | edge [wrong-value, no-items] | `value` (group) | The values `['nope']`, `[]`, `undefined`, `['Apple', 'Apple']` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-value-live | edge [live-change, rapid] | `value` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-options | edge [no-items, one-item, many-items, long-text, no-spaces, empty, only-spaces, rtl] | `options` (group) | None, one, sixty, long, a word of 90 letters, an empty one, spaces, Hebrew | they wrap | ok |
| v-group-options-live | edge [live-change, rapid] | `options` (group) | A chosen option goes and comes back | no error | ok |
| v-group-children | edge [many-items, long-item] | `children` (group) | Boxes of the app in a flex row that does not wrap | their texts wrap | ok |
| v-group-children-live | edge [live-change, no-items] | `children` (group) | A box that goes | no gap is left | ok |
| v-group-disabled | edge [disabled-mix] | `disabled` (group) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-disabled-live | edge [live-change, rapid] | `disabled` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=76cf022887db basic-2=9143fc91c1ec basic-3=862247d10cb6 basic-4=448c74eedfa7 basic-5=bd7d009e0406 basic-6=b3f4a8bb1ddf basic-7=6f7b04fa2e24 disabled-1=98ee2ce08dc0 disabled-2=e3682ce3c967 disabled-3=41c2d0b63988 disabled-4=5b9276d2896e disabled-5=8825bda8dd7e disabled-6=064dfe9bf35f disabled-7=ddbef19ca1b7 controlled-1=053fa02f6fc3 controlled-2=74e517e07ca8 controlled-3=71d2ef9e53b5 controlled-4=a3eb0195d288 controlled-5=2e9828435cef controlled-6=52db98ecd3cf controlled-7=dae1a5e37e08 check-all-1=8aee8f7c30d9 check-all-2=278613e1f797 check-all-3=2b35142621f9 check-all-4=a0a3f252bc88 check-all-5=69433fa37896 check-all-6=bfa2aea6044c check-all-7=74eb6773867f group-1=766f2cfc03fd group-2=34dd2d4826b8 group-3=2a77949cad98 group-4=d372ce15afeb group-5=5fdecd06bdf2 group-6=0b7ee0285ea3 group-7=26e2ae65bfd2 layout-1=caa640f3199a layout-2=d3deb3cf6cd6 layout-3=e64d59661533 layout-4=7fafa50419a8 layout-5=a9f91531963b layout-6=df832456d8e2 layout-7=83622c00d3bf semantic-1=46572aeac588 semantic-2=6b7b51678c81 semantic-3=0db9a7d53441 semantic-4=bb5b20bb8f7d semantic-5=7e4690846da6 semantic-6=7650409ad9d6 semantic-7=cdda67e84f1d labels-1=568a66bde7d5 labels-2=58d08de6b9e1 labels-3=07770da7fecc labels-4=7f93592e0a6d labels-5=ac0776303993 labels-6=02a2801da853 labels-7=ea0c7ef770dc native-1=a11e59167f33 native-2=b2041d4cf5b1 native-3=6470b8eaf6b5 native-4=b352bcbc5a56 native-5=02bdf4d40951 native-6=21ce781b7651 native-7=9ba6042b0b24 places=f1bcef7f7d0a m-typical=c20f262bb20e m-focus-disabled=16d5d8552a0a m-focus-rapid=c7da0341f0e7 m-blur-disabled=0f88876da23e m-blur-rapid=3e842c64d9f8 v-checked=d7a759aeded5 v-checked-live=2c28e7777298 v-indeterminate=dde01884d8fe v-indeterminate-live=2e6d27104642 v-disabled=8001401658b2 v-disabled-live=bafdf34aa88d v-children=5c87764ee471 v-children-parts=7a9fd9e142ff v-title=28aa20ed6c8a v-title-live=fca400369106 v-classnames=753c9a27182c v-classnames-live=f99cea1a1806 v-styles=550d4f632f82 v-styles-live=3dd78fbc5eeb v-style=c2c6e925d8fc v-style-live=1ba079dd9dff v-group-classnames=e51c4e8893bd v-group-classnames-live=c16350ab6b1d v-group-styles=5f586c8e8bb8 v-group-styles-live=4478d6ccde17 v-group-style=086638c4e97e v-group-style-live=c16da2b96152 v-group-value=637522dffa91 v-group-value-live=b831f699091a v-group-options=8a50eab58ae4 v-group-options-live=d2ddb4eb4be5 v-group-children=cb49d5713836 v-group-children-live=7a682214e236 v-group-disabled=d288fedf1e89 v-group-disabled-live=24eb71f9b2be -->
