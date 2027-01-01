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

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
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
| f-required | typical | `options` (group), `native attributes` (group) | A required group in a form: Send, then one is chosen | the description says "required" and then the message; the word is not seen, the message goes | ok | A22 (H2 F2 S1 R1) |

<!-- three-views runs: basic-1=7fa205ae570e basic-2=fbf5122bb473 basic-3=d9e3078ac226 basic-4=b09ed27d350b basic-5=84562dc25466 basic-6=0b70c1e544f6 basic-7=4129842123ae disabled-1=f00da623a3f9 disabled-2=ee372b108920 disabled-3=4758f86d8fd0 disabled-4=686351a0e61a disabled-5=f975c7cbb11e disabled-6=50fdf73aa846 disabled-7=7b1fbe059417 controlled-1=666ca7a967db controlled-2=e77b3885c7d9 controlled-3=167b71ecdc3f controlled-4=cd4881ae9755 controlled-5=4d42ba7d28cd controlled-6=7b7b3e4a6cea controlled-7=21f798c58282 check-all-1=d826f99e9f38 check-all-2=6fc5f7a0c14e check-all-3=a42c69faae0a check-all-4=0d4b51a9345c check-all-5=a185c52cf5df check-all-6=af700f7c28fb check-all-7=475d3bd27599 group-1=87a8da063f24 group-2=c2f7650e0a76 group-3=0142ada4a229 group-4=f9f2cc33d2ab group-5=edb80c947709 group-6=ba474cd51243 group-7=2b9ccd5ac3a9 layout-1=50548d4f6fe1 layout-2=615bcfd8951e layout-3=29559d821866 layout-4=eab9f2bd6802 layout-5=013c8cb1f6bc layout-6=f7aa38ac0b97 layout-7=3b09b7908a8b semantic-1=b574b0a7b174 semantic-2=7a4fb4964264 semantic-3=efca9af345dc semantic-4=ce1bbc587661 semantic-5=e99269fc3fc8 semantic-6=c457f09280eb semantic-7=a7eec4987c39 labels-1=637ce7c9aa8a labels-2=bc3a4a3d04d2 labels-3=552bbebb356b labels-4=b18520faa089 labels-5=43caaf7ff155 labels-6=2a78160af829 labels-7=60d3354eeea2 native-1=dd00da8cffc7 native-2=2816552ead17 native-3=b03cb83f9295 native-4=4a7660e249c3 native-5=0e7829a9a2e6 native-6=19bb056c807f native-7=e3e7ffc17ad8 places=fa77042ce0ff m-typical=ffbc792639ba m-focus-disabled=8c49febcaca6 m-focus-rapid=fedaec7129df m-blur-disabled=5d6d5eb04ea2 m-blur-rapid=0a9f29de3d6f v-checked=8df89bdc9aca v-checked-live=6f92faba8424 v-indeterminate=47cd52f25198 v-indeterminate-live=639ea0d0154b v-disabled=3de63a787eba v-disabled-live=43ab7829bcef v-children=75e7e4767828 v-children-parts=3e8c5d4b0ea1 v-title=c2a570143e8e v-title-live=3f33b92e49e4 v-classnames=ae2d5217271b v-classnames-live=a1c1c2400a35 v-styles=9b7bd11ebffa v-styles-live=d9c5998c3a41 v-style=15857b5d080a v-style-live=fdde11c22d78 v-group-classnames=4e4a48b34c91 v-group-classnames-live=b25b4ef28d56 v-group-styles=981fd18525bd v-group-styles-live=a9fe611a4fea v-group-style=a8571d694d4f v-group-style-live=01ae2573cd80 v-group-value=39d7e2447d42 v-group-value-live=f275f2d2868c v-group-options=7b3b81f209eb v-group-options-live=60b3b0f88662 v-group-children=da4bc237f40f v-group-children-live=52bbadc7bcd1 v-group-disabled=d550dac60014 v-group-disabled-live=49f6b00b76f8 f-required=fe9c2942bed1 -->
