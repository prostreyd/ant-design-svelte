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
| simple-early | edge [rapid] | `simple`, `simple` (prop) | Type 4 into the field before the scripts of the page have come, then press Enter | 4 stays in the field; then the page is 4 | ok | B8 (H2 F2 S2 R2) |
| jumper-early | edge [rapid] | `jumper`, `showQuickJumper` (prop) | Type 3 into the field before the scripts of the page have come, then press Enter | 3 stays in the field; then the page is 3 | ok | B8 (H2 F2 S2 R2) |

<!-- three-views runs: basic-1=8e57da094ac7 basic-2=bba6f2ac4736 basic-3=564cba584d0a basic-4=3f989b59a075 basic-5=7c34656dcf26 basic-6=1552c0144776 basic-7=0da20d1c47fd align-1=97e1ff5eda21 align-2=0dc10cdaa60e align-3=d9f8c7c08d20 align-4=533cbca9a15c align-5=91a45ee8698d align-6=e1fa486988bd align-7=839153977420 more-1=69d1aee09455 more-2=eda4e20e8905 more-3=d0a94a706356 more-4=7034dbeeac0f more-5=ea3c821e2d61 more-6=0247342e2e98 more-7=446b5191cbaf changer-1=937ccf13ef51 changer-2=a0af6849c2f1 changer-3=dca122075c24 changer-4=05b34ce440a5 changer-5=41ace6a1a3eb changer-6=4880bbe3ae33 changer-7=efbcbaf263cc jumper-1=16cfb56ffb76 jumper-2=be9c136e2b98 jumper-3=fb2c34bf911c jumper-4=e0f64ac6ea0a jumper-5=be8722828bb2 jumper-6=6ef0cc756d57 jumper-7=5c480c64987b size-1=7743d68c6a6e size-2=3f5ee0ac8c9d size-3=03f1c9b8f242 size-4=65cdc043f305 size-5=89b9b1c59703 size-6=a45de2311ab6 size-7=6d8aad119c07 responsive-1=82c1adb47321 responsive-2=6befd4cb73d4 responsive-3=d9322fa251b3 responsive-4=e04be0dee3c1 responsive-5=1682c9d234b5 responsive-6=4073544c700c responsive-7=589a310cdc59 simple-1=8baab6408922 simple-2=efa4a6dc8d6d simple-3=b61e9cd3afcc simple-4=2ea3cd84de3a simple-5=bfe8738a066b simple-6=f806b9c32e79 simple-7=67217dc36310 controlled-1=c19d17d0f43a controlled-2=af8b20d03d1f controlled-3=d6c4cfc6fb5c controlled-4=520980a464ac controlled-5=44163baa8e8f controlled-6=c49bdc6abe35 controlled-7=10a88a71b7d4 total-1=ae966471b7e3 total-2=7272d5c482b5 total-3=5f6ca89282ad total-4=5cc481c0953b total-5=a1c9083ab709 total-6=8cc257e748cc total-7=4aabba4d2394 single-page-1=db816a7b972d single-page-2=ecc7df475c54 single-page-3=9445b071a831 single-page-4=0c5cd281a33f single-page-5=d390eb2466b2 single-page-6=597f41ad1ca1 single-page-7=6e2902862f8e item-render-1=3cc3c25ea61b item-render-2=cc78ce57ceed item-render-3=eae17338a503 item-render-4=cc17661ee278 item-render-5=aa81491e11e2 item-render-6=f887eea3e9d7 item-render-7=3b61b833c7cf locale-1=46fe89b2f1be locale-2=0c4853b80f18 locale-3=ad0646720743 locale-4=05bb95e4bc6f locale-5=b0fe6205468e locale-6=01e85b6d0113 locale-7=92a58bcb4868 styling-1=6eb17cce3a19 styling-2=054f3c21a1e5 styling-3=a50a2fdda571 styling-4=e4e39f7d4288 styling-5=ef3cffef4968 styling-6=88d3a4d4d30f styling-7=35d91c210bc3 places=79de0f03cf78 v-current=7da6b5fa54b1 v-current-live=f16b230e407e v-pagesize=3270040956de v-pagesize-live=dc8955a60997 v-total=204340ac2332 v-total-live=d9718d83b12f v-disabled=dd491ab8cacb v-disabled-live=dd5a67f864b6 v-size=0a9b16f6c64e v-size-live=0d2d8acff7e6 v-responsive=6c0b79ecc238 v-responsive-live=56b99effe7e3 v-align=9b7af2a21e30 v-align-live=74e5e063eb50 v-hideonsinglepage=7b745a75fe71 v-hideonsinglepage-live=d40473a84610 v-showlessitems=d8bc2a732c06 v-showlessitems-live=94a222e4fe84 v-showsizechanger=d2fa9f997a02 v-showsizechanger-live=e7e2556b9822 v-totalboundaryshowsizechanger=aa3cac5f961f v-totalboundaryshowsizechanger-live=69fe03899b50 v-pagesizeoptions=3a20680b72b5 v-pagesizeoptions-live=093aeecc4dbf v-showquickjumper=929b6aa109db v-showquickjumper-live=98a9bd0f1679 v-jumper-typed=7ec3625e4f56 v-simple=57f27ec68dd0 v-simple-live=5024c4129270 v-simple-typed=fd65a9c16d54 v-showtitle=dc4440f8f942 v-showtitle-live=221277a451ab v-showtotal=facff069faa3 v-showtotal-live=e21452a39ea3 v-itemrender=02473d58881f v-itemrender-live=fc6eeba4d01f v-locale=c677eb228733 v-locale-live=2f93dd38e41e v-classnames=28f6967d2682 v-classnames-live=5e9d93cf75c9 v-styles=217d1c723ac1 v-styles-live=c105a2b70bae v-style=c0b720e51752 v-style-live=e755652ad3b9 simple-early=0524cb22161a jumper-early=cca2a599bdff -->
