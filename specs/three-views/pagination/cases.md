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
| simple-early | edge [rapid] | `simple`, `simple` (prop) | Type 4 into the field before the scripts of the page have come, then press Enter | 4 stays in the field; then the page is 4 | ok | B5 (H2 F2 S2 R2) |
| jumper-early | edge [rapid] | `jumper`, `showQuickJumper` (prop) | Type 3 into the field before the scripts of the page have come, then press Enter | 3 stays in the field; then the page is 3 | ok | B5 (H2 F2 S2 R2) |

<!-- three-views runs: basic-1=6b027837b607 basic-2=f0f204693be8 basic-3=b97c121a7efb basic-4=438479e877a5 basic-5=e4a11d57fa51 basic-6=76e26e3aa05a basic-7=ba55e48b2639 align-1=2a0f9927a356 align-2=e14cd9ef4890 align-3=0e9644316b7a align-4=d4700a5530b0 align-5=a6d9c32ed683 align-6=6eb5508fa202 align-7=ed2e971399d1 more-1=670baf9ea5d9 more-2=502245e8fde2 more-3=66bcba057296 more-4=cc6bee1f6244 more-5=8205d2fb702c more-6=63a8cf7261f4 more-7=44a42c1fb7c9 changer-1=9109750243cd changer-2=6857e0ba9468 changer-3=dcff85dff206 changer-4=2aab555ce1d0 changer-5=ce1a27d292b3 changer-6=12b1794c475b changer-7=a1845ed634fb jumper-1=8132bc154f78 jumper-2=0f286035c1af jumper-3=54c24bfe9fbc jumper-4=69e96209c154 jumper-5=db9712616919 jumper-6=de7f790add02 jumper-7=2d25f815b246 size-1=af2c768a0c55 size-2=f03040f6af92 size-3=f7d3c6e587fe size-4=02d16e69d402 size-5=fdde8792593f size-6=afb9714f7b3b size-7=b18efeb68c83 responsive-1=a5ac5fdb865f responsive-2=a1542df0db8d responsive-3=6c06e828ce70 responsive-4=80b427f73346 responsive-5=3c5c0afbc3c8 responsive-6=f52c1b0acd03 responsive-7=8bc9e561c9c2 simple-1=b49862c9eae0 simple-2=9599126545c0 simple-3=5f397eea55ca simple-4=54841e505439 simple-5=e2a507606432 simple-6=b4db4e77b07f simple-7=de3f09060d00 controlled-1=09015faacaa1 controlled-2=f514f24e9877 controlled-3=4d54e4d4a005 controlled-4=6649843c8bc1 controlled-5=365f931b3ca3 controlled-6=10e05f6ec327 controlled-7=59d5a680df6a total-1=65b0e88569f7 total-2=bc59733338f9 total-3=7280636ecde9 total-4=73b01e3f2c60 total-5=72d872fd82bb total-6=a73438693134 total-7=6df777c14cf3 single-page-1=34ee01ae5306 single-page-2=b3a8cea57cb1 single-page-3=8ed5aec6f7e1 single-page-4=8c558c2c38e7 single-page-5=e850864510f8 single-page-6=a67835b82f86 single-page-7=9911e0ad8888 item-render-1=69b09238b39c item-render-2=73230c1f59cb item-render-3=3e9608d80c74 item-render-4=235edbc92d00 item-render-5=f51c024a4318 item-render-6=0d5478a15c2c item-render-7=422cdcb4ee8d locale-1=eda70a7a2c07 locale-2=21d5504935e1 locale-3=1973b733a45f locale-4=5827c8c88d74 locale-5=47d62e99108f locale-6=b165f141112e locale-7=662120f72490 styling-1=f64f41c6f58f styling-2=e370bc095ae8 styling-3=ea9443d60952 styling-4=ea7c43e1bab0 styling-5=9b589718b4aa styling-6=9517ad974efb styling-7=6a1f1892c6d3 places=c2704ba95128 v-current=5bfbe9470c33 v-current-live=19a9bc640afe v-pagesize=50eb5ae16b4a v-pagesize-live=617cfdb98077 v-total=fdceb0b1799f v-total-live=b3bbe675ac39 v-disabled=6f59b0a5a459 v-disabled-live=4f483e169744 v-size=6ddf537b5f42 v-size-live=3a663ebddb25 v-responsive=dc300ec710ae v-responsive-live=5061ad81b667 v-align=03f9affa10ff v-align-live=1c9c7a2f8be9 v-hideonsinglepage=68b0e88aef76 v-hideonsinglepage-live=7df695bf35f3 v-showlessitems=b57a278ddced v-showlessitems-live=ab8dc88f16b9 v-showsizechanger=c78201abd673 v-showsizechanger-live=3b5e1fb19594 v-totalboundaryshowsizechanger=3140ae33cb84 v-totalboundaryshowsizechanger-live=5072a843bd63 v-pagesizeoptions=c3ae8c421049 v-pagesizeoptions-live=e3908f170fb2 v-showquickjumper=dfad5401c557 v-showquickjumper-live=e9366f9e11be v-jumper-typed=d84f60799bc7 v-simple=42ec4c449728 v-simple-live=f88884822579 v-simple-typed=5e9b4ee547e8 v-showtitle=9544f40058fd v-showtitle-live=55ef8debe851 v-showtotal=afe08a65586c v-showtotal-live=95fa46c7be90 v-itemrender=509602854ad8 v-itemrender-live=d6ece7f1dbbe v-locale=2561f0b383a8 v-locale-live=78df4f05cbcb v-classnames=33cc62bafd42 v-classnames-live=35512078f930 v-styles=d88321408659 v-styles-live=12289e557021 v-style=835434287b28 v-style-live=2af78c28b713 simple-early=5f6913846ecb jumper-early=9d1957724d4a -->
