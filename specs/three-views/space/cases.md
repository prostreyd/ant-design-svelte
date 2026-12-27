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

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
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
| s-content | middle | `compact`, `children` (compact), `block` (compact) | A Select beside a TimePicker and beside a DatePicker, without `block` and with it | without it the row is as wide as its content and nothing in it is cut, with it the row fills its place | ok | B4 (H2 F2 S2 R1) |

<!-- three-views runs: basic-1=a2cde2c2ecc7 basic-2=eeb4a04c8a4d basic-3=4ce7b24eff35 basic-4=6cc52b1e5c22 basic-5=4f2320d62763 basic-6=e41a342ac881 basic-7=df86cc8fbe49 vertical-1=39b964165f6d vertical-2=fc63b872f527 vertical-3=d066ba25315d vertical-4=f2b93ac620c2 vertical-5=0f66826052ba vertical-6=96df6523b4ed vertical-7=5ee0cfce5466 size-1=f3883099338d size-2=9b44d1c1cd23 size-3=fd97f7e6d314 size-4=3980ff0a78e4 size-5=f7cc0bcc9eba size-6=d2b0c9cc5ab3 size-7=bb79c8a1d076 align-1=51974afeeeda align-2=1cb7c1911b6c align-3=21fed6f1e1c8 align-4=c9b21b9a2a76 align-5=57aeee933f34 align-6=400ca7f9fcd5 align-7=f0e0b57ecae4 separator-1=936c3d18974c separator-2=2f4c06e9974d separator-3=fddba058cb08 separator-4=4f843e40210d separator-5=287f7e3cd43b separator-6=f9d0f38b2bfe separator-7=3bc4ba9fdfb2 wrap-1=fb66aaf47322 wrap-2=4d5361a64acc wrap-3=49ca9b3c87f8 wrap-4=f358b6de4a2b wrap-5=618ffad93262 wrap-6=13186ef39e80 wrap-7=b17472264eb6 compact-1=70c3fa1a7c00 compact-2=d5f749517ea5 compact-3=a2cd9d894ce9 compact-4=540b313491c3 compact-5=b17ae8fdd3a4 compact-6=5faa16e89816 compact-7=8cfe8e5428e0 compact-size-1=af9ecb7e9200 compact-size-2=44d50e9459d0 compact-size-3=b82730071271 compact-size-4=ac72ccad4daf compact-size-5=5e2d7815a53d compact-size-6=67e633b26c70 compact-size-7=434acf0c102b compact-vertical-1=d11dfd9ac024 compact-vertical-2=8a1fc31f831b compact-vertical-3=68516c280176 compact-vertical-4=d2f77502b11f compact-vertical-5=5fe3c57d9ac9 compact-vertical-6=274f83acbc9b compact-vertical-7=c9374dd0143d addon-1=ec69094146b3 addon-2=c92c9e86dfa4 addon-3=00d7958eeb32 addon-4=99943f621e55 addon-5=48c5b254d3fb addon-6=d6a7ad4c073b addon-7=320f197b272c nested-1=062aa8cc8fa1 nested-2=46f1d128974f nested-3=36b89515cc50 nested-4=8d8dfa9e171e nested-5=cb695737dc48 nested-6=1b6b467ba8a6 nested-7=d575c446da9f semantic-1=4018e6ddedb2 semantic-2=5e0db3c705aa semantic-3=cb28aeec0ed4 semantic-4=051ff347ffb8 semantic-5=c645d1b569d3 semantic-6=9208c0ce527f semantic-7=75bc4539087b places=aff289046f2d places-compact=d849b7d9870e rest=507b1c9a20e6 v-orientation=d273a8c24d92 v-orientation-live=1637fbdc1d76 v-vertical=79668ab81e3b v-vertical-live=22ed1d6bf063 v-size=1791dd1e2bc1 v-size-live=ad27f48db5cb v-align=31fa5802e516 v-align-live=e9fa6bac1eb7 v-wrap=040fd0303cec v-wrap-live=000e72a47ec7 v-separator=2651d7afca60 v-separator-live=b37a96cc9ee8 v-classnames=7307e61ef154 v-classnames-live=910cb3922f12 v-styles=c97ec7a0a5d6 v-styles-live=3c2b4bbeca6d v-children=8a7b72506ec4 v-children-live=8984401ca2dc v-item=8f27d716e582 v-item-live=045253d9e302 v-addon=5c833963811f v-addon-live=b68314ed99be v-compact-block=dce9d5bf6a8d v-compact-block-live=bda555be4f8f v-compact-orientation=c8b19c3420de v-compact-orientation-live=2cb01daa2347 v-compact-vertical=15c60b01db76 v-compact-vertical-live=feccc33cbb74 v-compact-size=834186668905 v-compact-size-live=1b2d1863de8c v-compact-children=ce373aeafee1 v-compact-children-live=b251a364421b v-class-style=7de75545d56d v-class-style-live=30b94245049b v-compact-class-style=e568160b53d5 v-compact-class-style-live=cfb4d2bfe40c v-item-class-style=d09325248bc0 v-item-class-style-live=2562bc80d424 v-addon-class-style=45f3afd48f39 v-addon-class-style-live=2ec6d31fcc38 v-size-huge=875e1c933391 s-content=5d979a05877d -->
