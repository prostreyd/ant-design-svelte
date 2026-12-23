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

<!-- three-views runs: basic-1=ae0316e46e8f basic-2=c7779c7ae3a1 basic-3=7db33c1618bb basic-4=7e0dd2595b28 basic-5=97d3a6575b5f basic-6=b1fb037b9f56 basic-7=d5f8ef6f7ec9 align-1=d7bb28cbb803 align-2=7b2f980e3852 align-3=ef6017ac1ee1 align-4=6cd24748e69f align-5=e085ea17dc51 align-6=a90ad75aeb62 align-7=f5a9adf16253 more-1=7b04bac6e244 more-2=6d8310c7fab1 more-3=dab3662a891f more-4=c5ec415d764b more-5=fafc141ca2f2 more-6=3bed49ad84d6 more-7=ee2bfe4c3f3c changer-1=39f0477e2373 changer-2=68c07797eef8 changer-3=7be68ae51335 changer-4=2153054d1306 changer-5=6da2a76cacb5 changer-6=07b3ae286ec1 changer-7=78b9ae3426a7 jumper-1=24ba2449f8c9 jumper-2=0fab8e277925 jumper-3=617bfb6e870a jumper-4=64bef6de0f68 jumper-5=cb6043f5bfd6 jumper-6=78ea88442bd1 jumper-7=363a345f77e7 size-1=662a563217e3 size-2=2cc10538513e size-3=6b51749b1dc9 size-4=30474c5e1a91 size-5=d39b2bedccc8 size-6=5991a6b206ac size-7=9aa1fd9baf89 responsive-1=17198b4c2c1c responsive-2=eb8b6bb66fa7 responsive-3=93e386eede1f responsive-4=f507a1a8630f responsive-5=4cc724454b5d responsive-6=d03e12c88643 responsive-7=dd85fd58718f simple-1=a4a56cb88b6b simple-2=e9a59ac6ce83 simple-3=40e240157bec simple-4=97849e88c3e3 simple-5=29bb10abefc3 simple-6=bb2e2e9e2526 simple-7=3284c55df22a controlled-1=dc72dd10bb58 controlled-2=4e304872ffcd controlled-3=74e25127b4d5 controlled-4=cb70ec884f60 controlled-5=b5511ae83885 controlled-6=b63285c593c5 controlled-7=a2e5c1d8fd64 total-1=a43aae46fcf6 total-2=98352038f61d total-3=b4d781931e7e total-4=8acb1507572f total-5=1ad000eb0450 total-6=6d0512c00c3c total-7=aca1fda46f7e single-page-1=aab768b831bb single-page-2=c175cd75ff03 single-page-3=47d6c4a784c1 single-page-4=518f3405d17f single-page-5=c1db67dd49e7 single-page-6=4f06491e6309 single-page-7=e563b6eca7f5 item-render-1=35ec203978c1 item-render-2=4e2ea4036435 item-render-3=7bebafd900c9 item-render-4=818cdf80b5ca item-render-5=55e2ff122ada item-render-6=fdd34baf2c65 item-render-7=7184feb547e8 locale-1=5f25baa52689 locale-2=5ab69747856d locale-3=1d1ff712790c locale-4=7431c4cb7331 locale-5=6e7add35c174 locale-6=077bb96079aa locale-7=c3ebbbfdd47f styling-1=745cf7c344a0 styling-2=03c8a5677a3c styling-3=cb41d59b918c styling-4=3a097093596f styling-5=e5a0f6d263d2 styling-6=1f8d43360a0c styling-7=9653203e901e places=eac6553e2aa5 v-current=bde27d199303 v-current-live=6a4e4be5fc72 v-pagesize=27ec9100a754 v-pagesize-live=e409b0bbab54 v-total=3efa0c8ee0d1 v-total-live=3a0364c62a6f v-disabled=4c5e85d548e7 v-disabled-live=5b23d986dfcb v-size=1d4d809838f1 v-size-live=b38083b9eb82 v-responsive=1abd9d422163 v-responsive-live=a60ef77652df v-align=f9bc6b419cbf v-align-live=94a35dd14870 v-hideonsinglepage=23bf10359e33 v-hideonsinglepage-live=d35d331e8189 v-showlessitems=9254e3670257 v-showlessitems-live=b86b9d15800f v-showsizechanger=e9f4fb72979a v-showsizechanger-live=da7b75c61e04 v-totalboundaryshowsizechanger=68e268031826 v-totalboundaryshowsizechanger-live=a2d10618c560 v-pagesizeoptions=01aeff01b722 v-pagesizeoptions-live=34bc9000c04c v-showquickjumper=9e8bfeb751d7 v-showquickjumper-live=e5b09aaa97ba v-jumper-typed=491109344e96 v-simple=88bb9d98b584 v-simple-live=5b445669508c v-simple-typed=f9e1a79e4395 v-showtitle=2aa6f38e2100 v-showtitle-live=cc21a777b0e4 v-showtotal=09f6e912e3d1 v-showtotal-live=2a5f9021645f v-itemrender=e3041e1e319e v-itemrender-live=12ac9f34f8c3 v-locale=d1bf9d7711a8 v-locale-live=c7bcc805a759 v-classnames=21c271d176db v-classnames-live=7c8ff61d8fe8 v-styles=4292b2f01fd9 v-styles-live=aae522d0444e v-style=641bc516ef96 v-style-live=e79a8c3e137e -->
