# Three views: Pagination, scenarios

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
| basic-1 | typical | `basic`, `current` (prop), `total` (prop) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `current` (prop), `total` (prop) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `current` (prop), `total` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| align-1 | typical | `align`, `align` (prop) | Look at the example | every part in its place, nothing cut | ok |
| align-2 | typical | `align`, `align` (prop) | Use the example as it is meant | it does what it says | ok |
| align-3 | middle | `align` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| align-4 | edge [rtl] | `align`, `align` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| align-5 | edge [forced-colors, keyboard-only, tab-back] | `align` | Tab through the example in forced colors and back | every stop has an outline | ok |
| align-6 | edge [zoom-200, large-font] | `align` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| align-7 | edge [double-click, rapid] | `align` | Every button pressed twice at once | no error | ok |
| more-1 | typical | `more`, `showLessItems` (prop), `total` (prop), `current` (prop) | Look at the example | every part in its place, nothing cut | ok |
| more-2 | typical | `more`, `showLessItems` (prop), `total` (prop), `current` (prop) | Use the example as it is meant | it does what it says | ok |
| more-3 | middle | `more` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| more-4 | edge [rtl] | `more`, `showLessItems` (prop), `total` (prop), `current` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| more-5 | edge [forced-colors, keyboard-only, tab-back] | `more` | Tab through the example in forced colors and back | every stop has an outline | ok |
| more-6 | edge [zoom-200, large-font] | `more` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| more-7 | edge [double-click, rapid] | `more` | Every button pressed twice at once | no error | ok |
| changer-1 | typical | `changer`, `showSizeChanger` (prop), `pageSize` (prop), `pageSizeOptions` (prop), `totalBoundaryShowSizeChanger` (prop) | Look at the example | every part in its place, nothing cut | ok |
| changer-2 | typical | `changer`, `showSizeChanger` (prop), `pageSize` (prop), `pageSizeOptions` (prop), `totalBoundaryShowSizeChanger` (prop) | Use the example as it is meant | it does what it says | ok |
| changer-3 | middle | `changer` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| changer-4 | edge [rtl] | `changer`, `showSizeChanger` (prop), `pageSize` (prop), `pageSizeOptions` (prop), `totalBoundaryShowSizeChanger` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| changer-5 | edge [forced-colors, keyboard-only, tab-back] | `changer` | Tab through the example in forced colors and back | every stop has an outline | ok |
| changer-6 | edge [zoom-200, large-font] | `changer` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| changer-7 | edge [double-click, rapid] | `changer` | Every button pressed twice at once | no error | ok |
| jumper-1 | typical | `jumper`, `showQuickJumper` (prop) | Look at the example | every part in its place, nothing cut | ok |
| jumper-2 | typical | `jumper`, `showQuickJumper` (prop) | Use the example as it is meant | it does what it says | ok |
| jumper-3 | middle | `jumper` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| jumper-4 | edge [rtl] | `jumper`, `showQuickJumper` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| jumper-5 | edge [forced-colors, keyboard-only, tab-back] | `jumper` | Tab through the example in forced colors and back | every stop has an outline | ok |
| jumper-6 | edge [zoom-200, large-font] | `jumper` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| jumper-7 | edge [double-click, rapid] | `jumper` | Every button pressed twice at once | no error | ok |
| size-1 | typical | `size`, `size` (prop), `disabled` (prop) | Look at the example | every part in its place, nothing cut | ok |
| size-2 | typical | `size`, `size` (prop), `disabled` (prop) | Use the example as it is meant | it does what it says | ok |
| size-3 | middle | `size` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| size-4 | edge [rtl] | `size`, `size` (prop), `disabled` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| size-5 | edge [forced-colors, keyboard-only, tab-back] | `size` | Tab through the example in forced colors and back | every stop has an outline | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| size-7 | edge [double-click, rapid] | `size` | Every button pressed twice at once | no error | ok |
| responsive-1 | typical | `responsive`, `responsive` (prop) | Look at the example | every part in its place, nothing cut | ok |
| responsive-2 | typical | `responsive`, `responsive` (prop) | Use the example as it is meant | it does what it says | ok |
| responsive-3 | middle | `responsive` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| responsive-4 | edge [rtl] | `responsive`, `responsive` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| responsive-5 | edge [forced-colors, keyboard-only, tab-back] | `responsive` | Tab through the example in forced colors and back | every stop has an outline | ok |
| responsive-6 | edge [zoom-200, large-font] | `responsive` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| responsive-7 | edge [double-click, rapid] | `responsive` | Every button pressed twice at once | no error | ok |
| simple-1 | typical | `simple`, `simple` (prop) | Look at the example | every part in its place, nothing cut | ok |
| simple-2 | typical | `simple`, `simple` (prop) | Use the example as it is meant | it does what it says | ok |
| simple-3 | middle | `simple` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| simple-4 | edge [rtl] | `simple`, `simple` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| simple-5 | edge [forced-colors, keyboard-only, tab-back] | `simple` | Tab through the example in forced colors and back | every stop has an outline | ok |
| simple-6 | edge [zoom-200, large-font] | `simple` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| simple-7 | edge [double-click, rapid] | `simple` | Every button pressed twice at once | no error | ok |
| controlled-1 | typical | `controlled`, `current` (prop), `pageSize` (prop) | Look at the example | every part in its place, nothing cut | ok |
| controlled-2 | typical | `controlled`, `current` (prop), `pageSize` (prop) | Use the example as it is meant | it does what it says | ok |
| controlled-3 | middle | `controlled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| controlled-4 | edge [rtl] | `controlled`, `current` (prop), `pageSize` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| controlled-5 | edge [forced-colors, keyboard-only, tab-back] | `controlled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| controlled-6 | edge [zoom-200, large-font] | `controlled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| controlled-7 | edge [double-click, rapid] | `controlled` | Every button pressed twice at once | no error | ok |
| total-1 | typical | `total`, `showTotal` (prop) | Look at the example | every part in its place, nothing cut | ok |
| total-2 | typical | `total`, `showTotal` (prop) | Use the example as it is meant | it does what it says | ok |
| total-3 | middle | `total` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| total-4 | edge [rtl] | `total`, `showTotal` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| total-5 | edge [forced-colors, keyboard-only, tab-back] | `total` | Tab through the example in forced colors and back | every stop has an outline | ok |
| total-6 | edge [zoom-200, large-font] | `total` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| total-7 | edge [double-click, rapid] | `total` | Every button pressed twice at once | no error | ok |
| single-page-1 | typical | `single-page`, `hideOnSinglePage` (prop), `showTitle` (prop) | Look at the example | every part in its place, nothing cut | ok |
| single-page-2 | typical | `single-page`, `hideOnSinglePage` (prop), `showTitle` (prop) | Use the example as it is meant | it does what it says | ok |
| single-page-3 | middle | `single-page` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| single-page-4 | edge [rtl] | `single-page`, `hideOnSinglePage` (prop), `showTitle` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| single-page-5 | edge [forced-colors, keyboard-only, tab-back] | `single-page` | Tab through the example in forced colors and back | every stop has an outline | ok |
| single-page-6 | edge [zoom-200, large-font] | `single-page` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| single-page-7 | edge [double-click, rapid] | `single-page` | Every button pressed twice at once | no error | ok |
| item-render-1 | typical | `item-render`, `itemRender` (prop) | Look at the example | every part in its place, nothing cut | ok |
| item-render-2 | typical | `item-render`, `itemRender` (prop) | Use the example as it is meant | it does what it says | ok |
| item-render-3 | middle | `item-render` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| item-render-4 | edge [rtl] | `item-render`, `itemRender` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| item-render-5 | edge [forced-colors, keyboard-only, tab-back] | `item-render` | Tab through the example in forced colors and back | every stop has an outline | ok |
| item-render-6 | edge [zoom-200, large-font] | `item-render` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| item-render-7 | edge [double-click, rapid] | `item-render` | Every button pressed twice at once | no error | ok |
| locale-1 | typical | `locale`, `locale` (prop) | Look at the example | every part in its place, nothing cut | ok |
| locale-2 | typical | `locale`, `locale` (prop) | Use the example as it is meant | it does what it says | ok |
| locale-3 | middle | `locale` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| locale-4 | edge [rtl] | `locale`, `locale` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| locale-5 | edge [forced-colors, keyboard-only, tab-back] | `locale` | Tab through the example in forced colors and back | every stop has an outline | ok |
| locale-6 | edge [zoom-200, large-font] | `locale` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| locale-7 | edge [double-click, rapid] | `locale` | Every button pressed twice at once | no error | ok |
| styling-1 | typical | `styling`, `class` (prop), `style` (prop), `classNames` (prop), `styles` (prop) | Look at the example | every part in its place, nothing cut | ok |
| styling-2 | typical | `styling`, `class` (prop), `style` (prop), `classNames` (prop), `styles` (prop) | Use the example as it is meant | it does what it says | ok |
| styling-3 | middle | `styling` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| styling-4 | edge [rtl] | `styling`, `class` (prop), `style` (prop), `classNames` (prop), `styles` (prop) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| styling-5 | edge [forced-colors, keyboard-only, tab-back] | `styling` | Tab through the example in forced colors and back | every stop has an outline | ok |
| styling-6 | edge [zoom-200, large-font] | `styling` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| styling-7 | edge [double-click, rapid] | `styling` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row above a long text, in a column of 90 px and in a grid that scroll | nothing is over another part | ok |
| v-current | edge [zero, negative, huge, wrong-value] | `current` (prop) | 0, -5, 1000000, not a number, a fraction, one more than there are | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-current-live | edge [live-change, rapid] | `current` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-pagesize | edge [zero, negative, huge, wrong-value] | `pageSize` (prop) | 0, -5, 1000000, not a number, a fraction | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-pagesize-live | edge [live-change, rapid] | `pageSize` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-total | edge [zero, negative, huge, wrong-value] | `total` (prop) | 0, -5, 1000000, not a number, a million millions | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-total-live | edge [live-change, rapid] | `total` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (prop) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size | edge [wrong-value, empty] | `size` (prop) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-live | edge [live-change, rapid] | `size` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-responsive | edge [many-items] | `responsive` (prop) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-responsive-live | edge [live-change, rapid] | `responsive` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-align | edge [wrong-value, empty] | `align` (prop) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-align-live | edge [live-change, rapid] | `align` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-hideonsinglepage | edge [one-item] | `hideOnSinglePage` (prop) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-hideonsinglepage-live | edge [live-change, rapid] | `hideOnSinglePage` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-showlessitems | edge [many-items] | `showLessItems` (prop) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-showlessitems-live | edge [live-change, rapid] | `showLessItems` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-showsizechanger | edge [no-items, long-text, disabled-mix] | `showSizeChanger` (prop) | The values `{}`, `{ options: [] }`, `{ options: [{ value: 10, label: LONG }] }`, `{ disabled: true }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-showsizechanger-live | edge [live-change, rapid] | `showSizeChanger` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-totalboundaryshowsizechanger | edge [zero, negative, huge, wrong-value] | `totalBoundaryShowSizeChanger` (prop) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-totalboundaryshowsizechanger-live | edge [live-change, rapid] | `totalBoundaryShowSizeChanger` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-pagesizeoptions | edge [no-items, wrong-value, zero, negative, huge, many-items] | `pageSizeOptions` (prop) | The values `[]`, `['x', '', 0, -5]`, `Array.from({ length: 200 }, (_, i) => i + 1)`, `[1000000]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-pagesizeoptions-live | edge [live-change, rapid] | `pageSizeOptions` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-showquickjumper | edge [long-text, empty, no-spaces, long-item] | `showQuickJumper` (prop) | The values `{}`, `{ goButton: LONG }`, `{ goButton: "" }`, `{ goButton: word }`, `{ goButton: big }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-showquickjumper-live | edge [live-change, rapid] | `showQuickJumper` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-jumper-typed | edge [wrong-value, paste] | `showQuickJumper` (prop) | Letters, -5 and 1000000 typed in the field | the page is one there is | ok |
| v-simple | edge [readonly, wrong-value] | `simple` (prop) | The values `{}`, `true`, `{ readOnly: true }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-simple-live | edge [live-change, rapid] | `simple` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-simple-typed | edge [wrong-value, keyboard-only] | `simple` (prop) | Letters, -5 and 1000000 typed; the arrows | the page is one there is | ok |
| v-showtitle | edge [wrong-value] | `showTitle` (prop) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-showtitle-live | edge [live-change, rapid] | `showTitle` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-showtotal | edge [long-text, no-items, long-item] | `showTotal` (prop) | The values `long`, `none`, `big` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-showtotal-live | edge [live-change, rapid] | `showTotal` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-itemrender | edge [no-items, long-text] | `itemRender` (prop) | The values `none`, `long` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-itemrender-live | edge [live-change, rapid] | `itemRender` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-locale | edge [long-text, empty, rtl] | `locale` (prop) | The values `{}`, `{ jumpTo: LONG, jumpToUnit: LONG, itemsPerPage: LONG, jumpToConfirm: LONG }`, `{ jumpTo: '', jumpToUnit: '', itemsPerPage: '' }`, `{ jumpTo: 'טקסט בעברית' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-locale-live | edge [live-change, rapid] | `locale` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (prop) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (prop) | The values `{ item: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (prop) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (prop) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| simple-early | edge [rapid] | `simple`, `simple` (prop) | Type 4 into the field before the scripts of the page have come, then press Enter (H2 F2 S2 R2) | 4 stays in the field; then the page is 4 | ok | B1 |
| jumper-early | edge [rapid] | `jumper`, `showQuickJumper` (prop) | Type 3 into the field before the scripts of the page have come, then press Enter (H2 F2 S2 R2) | 3 stays in the field; then the page is 3 | ok | B1 |

<!-- three-views runs: basic-1=dfc9db51c11f basic-2=b6c37f1c2a16 basic-3=b9c4dc131f16 basic-4=3f46cfb582ce basic-5=a27f1f719f39 basic-6=fe6ff48bab63 basic-7=9a0258b6f9f3 align-1=62266be05deb align-2=0a70cb426574 align-3=b7505e6e51e3 align-4=ef91089eda2b align-5=4d4695c8dd6c align-6=5c4c06f6ddb3 align-7=36285294c106 more-1=930c48d07605 more-2=96241d878ba1 more-3=d579c20e01ac more-4=55f275d939b6 more-5=8613b8f87335 more-6=d95fb120eeb4 more-7=ee234a24b6c9 changer-1=7d051a2753ce changer-2=f9f169028478 changer-3=7fc8a66de066 changer-4=d1d751e45686 changer-5=5fe64402d9f2 changer-6=bd24e9930514 changer-7=133489471cbd jumper-1=921bbb2d6018 jumper-2=73487654c564 jumper-3=d054158ae1bc jumper-4=69da4bb02195 jumper-5=7558d572de83 jumper-6=1d83a9193327 jumper-7=955081326b8f size-1=c2d0364b885b size-2=ba463f55d0b2 size-3=25f5414f832c size-4=6059bb5cf1ca size-5=c400ab5df7d3 size-6=0ea42e44c352 size-7=46dcf06d38aa responsive-1=a0da04154a38 responsive-2=fc2f80402190 responsive-3=6296629a72ee responsive-4=07a125a14b23 responsive-5=0fd51aa3dcd3 responsive-6=7b46d6fa5959 responsive-7=5302cfc9eeaf simple-1=676ba1b6d54b simple-2=46115a01e6b7 simple-3=0d21db8292f9 simple-4=5a437d42ce5f simple-5=f15eda75820f simple-6=d2e40de405f8 simple-7=1f2402fe7b59 controlled-1=f402084d7800 controlled-2=11bc7679ee0c controlled-3=3257c8027cd7 controlled-4=b75a854305ba controlled-5=efea4b73753f controlled-6=db5ea5ba25a9 controlled-7=b643fb92cac8 total-1=3e9b62713a89 total-2=c3ec2ff75f13 total-3=636c68feccc3 total-4=e65e9f03a56f total-5=5e5c3df68698 total-6=06d45db55688 total-7=1a34186df026 single-page-1=033904005d21 single-page-2=bebf9f085f31 single-page-3=7b7379ee1a5d single-page-4=464f2d7189b8 single-page-5=ecfb0e9c45c8 single-page-6=720b3dc2fc64 single-page-7=927597feb83f item-render-1=5a4663c7c2d4 item-render-2=aae37d60006d item-render-3=0d01ad713048 item-render-4=f9c85ffed0e2 item-render-5=69a12f5c2b2a item-render-6=1f40aecd0b68 item-render-7=63bca8d4c5e6 locale-1=7b5517a719df locale-2=b2252258678d locale-3=f6fdae000588 locale-4=7edafe4685c9 locale-5=8b6c624f24ca locale-6=ef8812ca22c0 locale-7=d3917ae05c98 styling-1=0462c5369641 styling-2=93d92d36520b styling-3=293c0d55a28f styling-4=54c7f5397c82 styling-5=5e9acc96a21c styling-6=b6f7f5c95b23 styling-7=8df5c4039c7b places=156edd6f87bf v-current=3b4154e75467 v-current-live=82ea459bed70 v-pagesize=53e934c74091 v-pagesize-live=ff2844dcf884 v-total=01e231fdaf4b v-total-live=017772a11f56 v-disabled=8d0c32332e79 v-disabled-live=7b18f54f6d83 v-size=5721a3430177 v-size-live=e668df0308ef v-responsive=a23972d778bc v-responsive-live=c5c5396bae5b v-align=3d00a2bd72ab v-align-live=cdf660e7f51f v-hideonsinglepage=151c07e0cf97 v-hideonsinglepage-live=73087b23b618 v-showlessitems=e8ef964392b7 v-showlessitems-live=d48826981166 v-showsizechanger=e269d024e25b v-showsizechanger-live=fcd702b158ab v-totalboundaryshowsizechanger=23afb3eb0647 v-totalboundaryshowsizechanger-live=9cd99852d58e v-pagesizeoptions=c14e0c55350a v-pagesizeoptions-live=5808c919e6a2 v-showquickjumper=9608aef6b74e v-showquickjumper-live=76bdb01a593e v-jumper-typed=ee218c05bcb4 v-simple=5e71c1e74a9c v-simple-live=f4aad23a197c v-simple-typed=1e413a989896 v-showtitle=de2ad5acceec v-showtitle-live=377e08e00f8b v-showtotal=a1c42a807d55 v-showtotal-live=d52e19afdb14 v-itemrender=d59dcc0e463e v-itemrender-live=41d8d0c306cc v-locale=c94b1cbb6662 v-locale-live=56363db80ef0 v-classnames=ff9bdd433a41 v-classnames-live=383c76198b25 v-styles=515512b86716 v-styles-live=988ad37af6b9 v-style=698bc0a74279 v-style-live=96bae69f182f simple-early=fd31413800c4 jumper-early=64a74dc65132 -->
