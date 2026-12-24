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

<!-- three-views runs: basic-1=86e323593585 basic-2=74caa63bb36b basic-3=69e8142c0678 basic-4=173ff6ee39f3 basic-5=65100347010b basic-6=abb4dd14dd7f basic-7=081a949a4fcd disabled-1=f2b2b5a69246 disabled-2=c4e5d8799e78 disabled-3=5972df1060f5 disabled-4=baa653613fc7 disabled-5=1a6c2395288d disabled-6=ebbcafbcdbfd disabled-7=7f6bb18d5b8f controlled-1=5bf0384af1cc controlled-2=7ef4ad9594fb controlled-3=6818021307a9 controlled-4=0cac7582197f controlled-5=1f1bc705d3a8 controlled-6=c2ed8bd21adc controlled-7=ebddfe36f99a check-all-1=05b334cb6cc9 check-all-2=6ecaf0bcfc8d check-all-3=1dd2db2e1b53 check-all-4=c0b37876a308 check-all-5=c27f6ec5d453 check-all-6=1024e23d4ee3 check-all-7=133e015e457b group-1=646cf68f31e0 group-2=1c4640762b4a group-3=be9208762f92 group-4=f0364b309746 group-5=7bdacbe21018 group-6=f6e13ecfa0ba group-7=ea82ea73ba88 layout-1=da34dd985a8a layout-2=ae192af8d59d layout-3=ef36aff5d6a0 layout-4=9c0bb913a1eb layout-5=e2594582ecaa layout-6=03f94eef465a layout-7=0331565e2393 semantic-1=c51b0471d19b semantic-2=f3ed31b8b048 semantic-3=89d156c04e1e semantic-4=9aed7dbeee6f semantic-5=cc91742cdec7 semantic-6=9656984d372c semantic-7=82dc1599ba1d labels-1=a53f3413a8df labels-2=5e5b13142c99 labels-3=3c89f89fab46 labels-4=e2c672a33152 labels-5=66a5f821507c labels-6=2f60f281ca0a labels-7=7fe3ae550a47 native-1=98f3c85cf8b1 native-2=5e0c5494081e native-3=4aca6522d164 native-4=dde062607b1b native-5=09e3c4ddca00 native-6=abf7d7022890 native-7=dc806027b01e places=2ee3ee77d05a m-typical=f99aee603fe8 m-focus-disabled=996d66c849b3 m-focus-rapid=de0d46fba203 m-blur-disabled=a64d4d69ad01 m-blur-rapid=89be80c502a2 v-checked=d4d6f93c7719 v-checked-live=e5c389fcdbf2 v-indeterminate=2df1b48fbcbc v-indeterminate-live=c32fcebdae15 v-disabled=1b9eea5425dd v-disabled-live=29c0698d7569 v-children=129a5beabd1d v-children-parts=ddc188e21231 v-title=fce7083fccde v-title-live=5b7fa2d54d2a v-classnames=ff975392f6e4 v-classnames-live=d4d9cd0f6c3b v-styles=a4e8baa6c705 v-styles-live=929da0a4dc66 v-style=4b9a1673c6a3 v-style-live=37d15fe70569 v-group-classnames=cc8edfefc8ae v-group-classnames-live=f4b6ea596ab5 v-group-styles=f3656496dea7 v-group-styles-live=759f492ce40b v-group-style=ecda84496a07 v-group-style-live=0a7c7b07ddf1 v-group-value=01c16390f95b v-group-value-live=0d2c4b74f051 v-group-options=b21e63a88d4c v-group-options-live=2bfc5d38a44a v-group-children=9597aabd4db0 v-group-children-live=e494589c3e2c v-group-disabled=5fb17d0127fd v-group-disabled-live=2f69300e6a18 -->
