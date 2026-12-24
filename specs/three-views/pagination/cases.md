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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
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

<!-- three-views runs: basic-1=e9022c9dce7c basic-2=bccd67982d35 basic-3=9a1cd6fb94c6 basic-4=a4e4b08ff436 basic-5=ffb1d859321b basic-6=e2906941a05c basic-7=5977278c64af align-1=460d639fbe07 align-2=f9080c3fe26e align-3=8eb08bacec4a align-4=dd54ebb98b3d align-5=d046e3bb724b align-6=6ab1d9b5e3d1 align-7=72d1eba46d0d more-1=cfdaba787cb3 more-2=7dac6d8a6c81 more-3=da4d7d0fa736 more-4=b256623dc76d more-5=32a5fa3a8336 more-6=28af8693b505 more-7=0f9e6d0076b8 changer-1=e9a499564ac5 changer-2=c5f29a049283 changer-3=7826121f55ea changer-4=3dc4207703e8 changer-5=9a69cbef891d changer-6=1196e07e45d2 changer-7=a26b16e80e0e jumper-1=5ec94ee29b15 jumper-2=5dbd79bfdf1f jumper-3=21ae3d7f7b76 jumper-4=1e4abaed25fc jumper-5=dc07c49dc359 jumper-6=b54597442bba jumper-7=a3dbe6601cd4 size-1=7ac950e934d8 size-2=0ce8a3085886 size-3=50d6b6156f0d size-4=d4ad4420ae23 size-5=5d7c8a431c20 size-6=690d41d3c0f2 size-7=b05d3fd69158 responsive-1=4516c750766d responsive-2=b8db643d916c responsive-3=73d3abcb9ec7 responsive-4=b93fbc371544 responsive-5=fa14af876797 responsive-6=2c64384b85ed responsive-7=02cc258b03ca simple-1=3b30c0cf4857 simple-2=e6b0e166598d simple-3=38274a298d8d simple-4=558501c2bef8 simple-5=99eee4c5cdae simple-6=815f7a236ffb simple-7=8388994c1cfd controlled-1=ce1b2d002477 controlled-2=0e5af0dbb28c controlled-3=7d969946193e controlled-4=f8237eae2fc4 controlled-5=dfa40676f124 controlled-6=028dfc9941ea controlled-7=a4586d915c0c total-1=dc56789fbc76 total-2=f71ec07a49e0 total-3=7587d3086081 total-4=63ad7de2656a total-5=b516188746ae total-6=8af02522b69d total-7=55c76e0d1f88 single-page-1=0dbfa7abdc36 single-page-2=2794e1b2b604 single-page-3=d34bd7e4294e single-page-4=63b95c0ea6f5 single-page-5=7121fe2e5769 single-page-6=abed84777dea single-page-7=5e12654ee747 item-render-1=c84d1e1ec5fc item-render-2=075d5d80cc4d item-render-3=d4ad5e863c26 item-render-4=254a06c3f582 item-render-5=cdae56789476 item-render-6=fcdc4cf95418 item-render-7=7f147d26ff2e locale-1=f4546566871b locale-2=df104e25389e locale-3=a06122251afc locale-4=2ba775f0dc8e locale-5=d47a77e5ec0d locale-6=ff05ad3fa621 locale-7=291a239cbcb8 styling-1=04155154d972 styling-2=fea34bfd8493 styling-3=bcb3de5d5208 styling-4=e381c0904eca styling-5=602861be33c4 styling-6=ecb1a34af718 styling-7=7e432c59c15c places=60b4cab9bed1 v-current=0ddc71fff0a5 v-current-live=155e97944c71 v-pagesize=98362af8ed32 v-pagesize-live=70c004f38016 v-total=24f771e442d8 v-total-live=8e36a5268f37 v-disabled=768a994cf4af v-disabled-live=22aa37cdc104 v-size=93ca3cd0b552 v-size-live=bde862bdc7ac v-responsive=136eadd199f3 v-responsive-live=aa5ec5674eaf v-align=2c5ee08b0cda v-align-live=6d533f11b5b3 v-hideonsinglepage=96477b0ef538 v-hideonsinglepage-live=75ab1a079bec v-showlessitems=86b0d58bd857 v-showlessitems-live=e0a4d2c9f693 v-showsizechanger=6721e0ce6fa4 v-showsizechanger-live=7fb504ffd681 v-totalboundaryshowsizechanger=a4f65bc05089 v-totalboundaryshowsizechanger-live=f59663eea36e v-pagesizeoptions=cb99afef1046 v-pagesizeoptions-live=58748d8da8ca v-showquickjumper=c3eed79635f3 v-showquickjumper-live=417ff3cb80a3 v-jumper-typed=b640d11efe5a v-simple=56e873146aa8 v-simple-live=4d330cc2457f v-simple-typed=fc842f458491 v-showtitle=3e71348d3535 v-showtitle-live=3bc10646191d v-showtotal=02ec7f779e7f v-showtotal-live=ad3be668b717 v-itemrender=7683acb1500b v-itemrender-live=8602cf7bdf8a v-locale=e2759acc7109 v-locale-live=d117e53f6b44 v-classnames=be7f6506c101 v-classnames-live=400beb081640 v-styles=19d391f5538b v-styles-live=3ed30c719378 v-style=aa8bf3663c5f v-style-live=adf41ed8b7d9 -->
