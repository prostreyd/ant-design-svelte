# Three views: Space, scenarios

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
| basic-1 | typical | `basic`, `children` (api), `size` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `children` (api), `size` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `children` (api), `size` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| vertical-1 | typical | `vertical`, `vertical` (api), `orientation` (api), `children` (item) | Look at the example | every part in its place, nothing cut | ok |
| vertical-2 | typical | `vertical`, `vertical` (api), `orientation` (api), `children` (item) | Use the example as it is meant | it does what it says | ok |
| vertical-3 | middle | `vertical` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| vertical-4 | edge [rtl] | `vertical`, `vertical` (api), `orientation` (api), `children` (item) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| vertical-5 | edge [forced-colors, keyboard-only, tab-back] | `vertical` | Tab through the example in forced colors and back | every stop has an outline | ok |
| vertical-6 | edge [zoom-200, large-font] | `vertical` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| vertical-7 | edge [double-click, rapid] | `vertical` | Every button pressed twice at once | no error | ok |
| size-1 | typical | `size`, `size` (api) | Look at the example | every part in its place, nothing cut | ok |
| size-2 | typical | `size`, `size` (api) | Use the example as it is meant | it does what it says | ok |
| size-3 | middle | `size` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| size-4 | edge [rtl] | `size`, `size` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| size-5 | edge [forced-colors, keyboard-only, tab-back] | `size` | Tab through the example in forced colors and back | every stop has an outline | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| size-7 | edge [double-click, rapid] | `size` | Every button pressed twice at once | no error | ok |
| align-1 | typical | `align`, `align` (api) | Look at the example | every part in its place, nothing cut | ok |
| align-2 | typical | `align`, `align` (api) | Use the example as it is meant | it does what it says | ok |
| align-3 | middle | `align` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| align-4 | edge [rtl] | `align`, `align` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| align-5 | edge [forced-colors, keyboard-only, tab-back] | `align` | Tab through the example in forced colors and back | every stop has an outline | ok |
| align-6 | edge [zoom-200, large-font] | `align` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| align-7 | edge [double-click, rapid] | `align` | Every button pressed twice at once | no error | ok |
| separator-1 | typical | `separator`, `separator` (api), `children` (item) | Look at the example | every part in its place, nothing cut | ok |
| separator-2 | typical | `separator`, `separator` (api), `children` (item) | Use the example as it is meant | it does what it says | ok |
| separator-3 | middle | `separator` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| separator-4 | edge [rtl] | `separator`, `separator` (api), `children` (item) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| separator-5 | edge [forced-colors, keyboard-only, tab-back] | `separator` | Tab through the example in forced colors and back | every stop has an outline | ok |
| separator-6 | edge [zoom-200, large-font] | `separator` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| separator-7 | edge [double-click, rapid] | `separator` | Every button pressed twice at once | no error | ok |
| wrap-1 | typical | `wrap`, `wrap` (api), `size` (api) | Look at the example | every part in its place, nothing cut | ok |
| wrap-2 | typical | `wrap`, `wrap` (api), `size` (api) | Use the example as it is meant | it does what it says | ok |
| wrap-3 | middle | `wrap` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| wrap-4 | edge [rtl] | `wrap`, `wrap` (api), `size` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| wrap-5 | edge [forced-colors, keyboard-only, tab-back] | `wrap` | Tab through the example in forced colors and back | every stop has an outline | ok |
| wrap-6 | edge [zoom-200, large-font] | `wrap` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| wrap-7 | edge [double-click, rapid] | `wrap` | Every button pressed twice at once | no error | ok |
| compact-1 | typical | `compact`, `block` (compact), `children` (compact) | Look at the example | every part in its place, nothing cut | ok |
| compact-2 | typical | `compact`, `block` (compact), `children` (compact) | Use the example as it is meant | it does what it says | ok |
| compact-3 | middle | `compact` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| compact-4 | edge [rtl] | `compact`, `block` (compact), `children` (compact) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| compact-5 | edge [forced-colors, keyboard-only, tab-back] | `compact` | Tab through the example in forced colors and back | every stop has an outline | ok |
| compact-6 | edge [zoom-200, large-font] | `compact` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| compact-7 | edge [double-click, rapid] | `compact` | Every button pressed twice at once | no error | ok |
| compact-size-1 | typical | `compact-size`, `size` (compact) | Look at the example | every part in its place, nothing cut | ok |
| compact-size-2 | typical | `compact-size`, `size` (compact) | Use the example as it is meant | it does what it says | ok |
| compact-size-3 | middle | `compact-size` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| compact-size-4 | edge [rtl] | `compact-size`, `size` (compact) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| compact-size-5 | edge [forced-colors, keyboard-only, tab-back] | `compact-size` | Tab through the example in forced colors and back | every stop has an outline | ok |
| compact-size-6 | edge [zoom-200, large-font] | `compact-size` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| compact-size-7 | edge [double-click, rapid] | `compact-size` | Every button pressed twice at once | no error | ok |
| compact-vertical-1 | typical | `compact-vertical`, `vertical` (compact), `orientation` (compact) | Look at the example | every part in its place, nothing cut | ok |
| compact-vertical-2 | typical | `compact-vertical`, `vertical` (compact), `orientation` (compact) | Use the example as it is meant | it does what it says | ok |
| compact-vertical-3 | middle | `compact-vertical` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| compact-vertical-4 | edge [rtl] | `compact-vertical`, `vertical` (compact), `orientation` (compact) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| compact-vertical-5 | edge [forced-colors, keyboard-only, tab-back] | `compact-vertical` | Tab through the example in forced colors and back | every stop has an outline | ok |
| compact-vertical-6 | edge [zoom-200, large-font] | `compact-vertical` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| compact-vertical-7 | edge [double-click, rapid] | `compact-vertical` | Every button pressed twice at once | no error | ok |
| addon-1 | typical | `addon`, `children` (addon) | Look at the example | every part in its place, nothing cut | ok |
| addon-2 | typical | `addon`, `children` (addon) | Use the example as it is meant | it does what it says | ok |
| addon-3 | middle | `addon` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| addon-4 | edge [rtl] | `addon`, `children` (addon) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| addon-5 | edge [forced-colors, keyboard-only, tab-back] | `addon` | Tab through the example in forced colors and back | every stop has an outline | ok |
| addon-6 | edge [zoom-200, large-font] | `addon` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| addon-7 | edge [double-click, rapid] | `addon` | Every button pressed twice at once | no error | ok |
| nested-1 | typical | `nested`, `children` (compact) | Look at the example | every part in its place, nothing cut | ok |
| nested-2 | typical | `nested`, `children` (compact) | Use the example as it is meant | it does what it says | ok |
| nested-3 | middle | `nested` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| nested-4 | edge [rtl] | `nested`, `children` (compact) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| nested-5 | edge [forced-colors, keyboard-only, tab-back] | `nested` | Tab through the example in forced colors and back | every stop has an outline | ok |
| nested-6 | edge [zoom-200, large-font] | `nested` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| nested-7 | edge [double-click, rapid] | `nested` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `separator` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `separator` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `separator` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| places-compact | edge [long-item, long-text] | `compact` | In a flex row beside a long text, in a column of 120 px | it keeps to its place | ok |
| rest | typical | `class / style` (api), `class / style` (compact), `class / style` (item), `class / style` (addon) | A class and a style on each part | each does what it says | ok |
| v-orientation | edge [wrong-value, empty] | `orientation` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-orientation-live | edge [live-change, rapid] | `orientation` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-vertical | edge [long-text] | `vertical` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-vertical-live | edge [live-change, rapid] | `vertical` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size | edge [zero, negative, wrong-value] | `size` (api) | The numbers 0, -5, not a number, a word, pairs | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-live | edge [live-change, rapid] | `size` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-align | edge [wrong-value] | `align` (api) | The values `'x'`, `'stretch'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-align-live | edge [live-change, rapid] | `align` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-wrap | edge [long-text, many-items] | `wrap` (api) | The values `true` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-wrap-live | edge [live-change, rapid] | `wrap` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-separator | edge [empty, only-spaces, long-text, rtl, emoji, long-item, no-items] | `separator` (api) | Every text, a snippet with a sentence, a picture of 100 px, an empty snippet | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-separator-live | edge [live-change, rapid] | `separator` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ item: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [no-items, one-item, many-items, long-text, no-spaces] | `children` (api) | Nothing, one, twenty with `wrap`, long texts | they keep to the place | ok |
| v-children-live | edge [live-change, no-items] | `children` (api) | A child that goes | no gap is left | ok |
| v-item | edge [empty, only-spaces, long-text, rtl, emoji] | `children` (item) | An empty text, spaces, a sentence, Hebrew, an emoji | they wrap in the place | ok |
| v-item-live | edge [live-change] | `children` (item) | A text that grows | no error | ok |
| v-addon | edge [empty, only-spaces, rtl, emoji] | `children` (addon) | An empty text, spaces, Hebrew, an emoji | the field keeps room to type | ok |
| v-addon-live | edge [live-change, long-item] | `children` (addon) | A picture; a text that grows | no error | ok |
| v-compact-block | edge [one-item] | `block` (compact) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-compact-block-live | edge [live-change, rapid] | `block` (compact) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-compact-orientation | edge [wrong-value, empty] | `orientation` (compact) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-compact-orientation-live | edge [live-change, rapid] | `orientation` (compact) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-compact-vertical | edge [long-text] | `vertical` (compact) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-compact-vertical-live | edge [live-change, rapid] | `vertical` (compact) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-compact-size | edge [wrong-value, empty] | `size` (compact) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-compact-size-live | edge [live-change, rapid] | `size` (compact) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-compact-children | edge [no-items, one-item, many-items, long-text, no-spaces] | `children` (compact) | Nothing, one, twelve, long texts | they keep to the place | ok |
| v-compact-children-live | edge [live-change, one-item] | `children` (compact) | The first one goes | the corners are round again | ok |
| v-class-style | edge [empty, only-spaces, long-text, rtl, large-font] | `class / style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-class-style-live | edge [live-change, rapid] | `class / style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-compact-class-style | edge [empty, only-spaces, long-text, rtl, large-font] | `class / style` (compact) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-compact-class-style-live | edge [live-change, rapid] | `class / style` (compact) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-item-class-style | edge [empty, only-spaces, long-text, rtl, large-font] | `class / style` (item) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-item-class-style-live | edge [live-change, rapid] | `class / style` (item) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-addon-class-style | edge [empty, only-spaces, long-text, rtl, large-font] | `class / style` (addon) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-addon-class-style-live | edge [live-change, rapid] | `class / style` (addon) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size-huge | edge [huge] | `size` (api) | A gap of 1000000 px with `wrap` | each on a line of its own, the page is not wider | ok |

<!-- three-views runs: basic-1=c87983f6c7c5 basic-2=3591002af0b1 basic-3=f46a84ece119 basic-4=82c899b39154 basic-5=ec5ebee79a23 basic-6=035950bdbe61 basic-7=121096787654 vertical-1=81f6c8fc5a13 vertical-2=04a3483ad67c vertical-3=24ae8aa8d502 vertical-4=1d1e99436b43 vertical-5=e7e8353e4932 vertical-6=6897f3d9f207 vertical-7=e066dce93df5 size-1=121b85675845 size-2=3d9217faf334 size-3=b0309e1dcc82 size-4=d1d3944f4957 size-5=ef9ae2166d62 size-6=8fe5ec99ae9e size-7=9f5979e16391 align-1=4f53dae67994 align-2=e8e404050775 align-3=7354e2f7c031 align-4=f46db16f3f65 align-5=4ad6f6c311f8 align-6=2c21a140ba95 align-7=9520ba9af75b separator-1=52b54fe35b49 separator-2=78b0df93db23 separator-3=e4aa9557a4aa separator-4=3f7f701f7aa6 separator-5=565ef06094bc separator-6=cf7690dc62c3 separator-7=34ded32ab7a4 wrap-1=848dc5b94e59 wrap-2=b7d8c859498e wrap-3=4b21b1edd453 wrap-4=115f0d2aa3b4 wrap-5=c02f7c39c155 wrap-6=39f0f7e87b09 wrap-7=f1f320421933 compact-1=107f1bc8ea9e compact-2=8930e26132b0 compact-3=dff18515c3bf compact-4=51830872a783 compact-5=4213238e0568 compact-6=d4d8fe741824 compact-7=c4f841efde6a compact-size-1=aef5bfaca7a8 compact-size-2=821ce1079e1d compact-size-3=ce949edcd45e compact-size-4=f40e3a9394c6 compact-size-5=506cf0d894aa compact-size-6=5854e6cdf0ae compact-size-7=59de64d3e05f compact-vertical-1=7c30f10fd478 compact-vertical-2=824d0afdd380 compact-vertical-3=2ffc31adaaec compact-vertical-4=a5687ef60481 compact-vertical-5=8c6f941a6f3d compact-vertical-6=7af57684998e compact-vertical-7=23fa10272813 addon-1=fb35fee55d70 addon-2=100c94d36dd6 addon-3=c9b912006552 addon-4=8d8a046e2068 addon-5=d80980aa99fe addon-6=9f5096f31fe4 addon-7=f5a6bdd30bd1 nested-1=f92703089825 nested-2=ad8c8f1fe4ec nested-3=39853ece8bbe nested-4=f0c3cc237238 nested-5=76aae8d6cc4a nested-6=3be30f5afb41 nested-7=7ebe9dda0a9f semantic-1=ed293f61a0b9 semantic-2=0e7b4cd3cbd3 semantic-3=d5e8cfa3a274 semantic-4=bd6ac4cb7611 semantic-5=f6594884df69 semantic-6=259047ad41c6 semantic-7=6941b8b8eae6 places=9fdbb5673948 places-compact=16cd1cfb0936 rest=6c8dad9bc8df v-orientation=08144b950ef6 v-orientation-live=959d7d734ea4 v-vertical=69257064db5a v-vertical-live=b7639692d7da v-size=a3282bd2acb4 v-size-live=52f10af8da96 v-align=36d532e2ea4a v-align-live=f98213f9ac8f v-wrap=77ea46f257df v-wrap-live=48129f349b02 v-separator=8cc0e5398ca6 v-separator-live=09d64694d311 v-classnames=ed60001e5987 v-classnames-live=89ca45aeac05 v-styles=dd7d891f9e42 v-styles-live=abd0f10ee2cd v-children=76f5a0d46217 v-children-live=ca78916f4715 v-item=7447b57c38af v-item-live=9276758e9125 v-addon=fbd1870e3d61 v-addon-live=9d17f3f80280 v-compact-block=dcb5687e39da v-compact-block-live=ecd2e2bf8ae6 v-compact-orientation=16002ae5b5e5 v-compact-orientation-live=5830d10da11e v-compact-vertical=a27cf225bc8e v-compact-vertical-live=6477fc328bbf v-compact-size=75ba3a7db390 v-compact-size-live=33730cb4ceca v-compact-children=f3786e659193 v-compact-children-live=216757739b25 v-class-style=dac1e14f38f1 v-class-style-live=ae7c7d1143bb v-compact-class-style=89d3065d11d4 v-compact-class-style-live=ed8b2260c476 v-item-class-style=1c75f26284e4 v-item-class-style-live=c670a5b3a1d7 v-addon-class-style=749d325d7d78 v-addon-class-style-live=a4d5e979276e v-size-huge=7adfe1088fac -->
