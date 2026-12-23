# Three views: Dropdown, scenarios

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
| basic-1 | typical | `basic`, `menu` (api), `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `menu` (api), `children` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `menu` (api), `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| items-1 | typical | `items`, `menu` (api) | Look at the example | every part in its place, nothing cut | ok |
| items-2 | typical | `items`, `menu` (api) | Use the example as it is meant | it does what it says | ok |
| items-3 | middle | `items` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| items-4 | edge [rtl] | `items`, `menu` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| items-5 | edge [forced-colors, keyboard-only, tab-back] | `items` | Tab through the example in forced colors and back | every stop has an outline | ok |
| items-6 | edge [zoom-200, large-font] | `items` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| items-7 | edge [double-click, rapid] | `items` | Every button pressed twice at once | no error | ok |
| trigger-1 | typical | `trigger`, `trigger` (api), `mouseEnterDelay` (api), `mouseLeaveDelay` (api) | Look at the example | every part in its place, nothing cut | ok |
| trigger-2 | typical | `trigger`, `trigger` (api), `mouseEnterDelay` (api), `mouseLeaveDelay` (api) | Use the example as it is meant | it does what it says | ok |
| trigger-3 | middle | `trigger` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| trigger-4 | edge [rtl] | `trigger`, `trigger` (api), `mouseEnterDelay` (api), `mouseLeaveDelay` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| trigger-5 | edge [forced-colors, keyboard-only, tab-back] | `trigger` | Tab through the example in forced colors and back | every stop has an outline | ok |
| trigger-6 | edge [zoom-200, large-font] | `trigger` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| trigger-7 | edge [double-click, rapid] | `trigger` | Every button pressed twice at once | no error | ok |
| placement-1 | typical | `placement`, `placement` (api), `autoAdjustOverflow` (api) | Look at the example | every part in its place, nothing cut | ok |
| placement-2 | typical | `placement`, `placement` (api), `autoAdjustOverflow` (api) | Use the example as it is meant | it does what it says | ok |
| placement-3 | middle | `placement` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement`, `placement` (api), `autoAdjustOverflow` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| placement-5 | edge [forced-colors, keyboard-only, tab-back] | `placement` | Tab through the example in forced colors and back | every stop has an outline | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| placement-7 | edge [double-click, rapid] | `placement` | Every button pressed twice at once | no error | ok |
| arrow-1 | typical | `arrow`, `arrow` (api) | Look at the example | every part in its place, nothing cut | ok |
| arrow-2 | typical | `arrow`, `arrow` (api) | Use the example as it is meant | it does what it says | ok |
| arrow-3 | middle | `arrow` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| arrow-4 | edge [rtl] | `arrow`, `arrow` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| arrow-5 | edge [forced-colors, keyboard-only, tab-back] | `arrow` | Tab through the example in forced colors and back | every stop has an outline | ok |
| arrow-6 | edge [zoom-200, large-font] | `arrow` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| arrow-7 | edge [double-click, rapid] | `arrow` | Every button pressed twice at once | no error | ok |
| context-1 | typical | `context`, `trigger` (api) | Look at the example | every part in its place, nothing cut | ok |
| context-2 | typical | `context`, `trigger` (api) | Use the example as it is meant | it does what it says | ok |
| context-3 | middle | `context` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| context-4 | edge [rtl] | `context`, `trigger` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| context-5 | edge [forced-colors, keyboard-only, tab-back] | `context` | Tab through the example in forced colors and back | every stop has an outline | ok |
| context-6 | edge [zoom-200, large-font] | `context` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| context-7 | edge [double-click, rapid] | `context` | Every button pressed twice at once | no error | ok |
| submenu-1 | typical | `submenu`, `menu` (api) | Look at the example | every part in its place, nothing cut | ok |
| submenu-2 | typical | `submenu`, `menu` (api) | Use the example as it is meant | it does what it says | ok |
| submenu-3 | middle | `submenu` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| submenu-4 | edge [rtl] | `submenu`, `menu` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| submenu-5 | edge [forced-colors, keyboard-only, tab-back] | `submenu` | Tab through the example in forced colors and back | every stop has an outline | ok |
| submenu-6 | edge [zoom-200, large-font] | `submenu` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| submenu-7 | edge [double-click, rapid] | `submenu` | Every button pressed twice at once | no error | ok |
| events-1 | typical | `events`, `menu` (api) | Look at the example | every part in its place, nothing cut | ok |
| events-2 | typical | `events`, `menu` (api) | Use the example as it is meant | it does what it says | ok |
| events-3 | middle | `events` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| events-4 | edge [rtl] | `events`, `menu` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| events-5 | edge [forced-colors, keyboard-only, tab-back] | `events` | Tab through the example in forced colors and back | every stop has an outline | ok |
| events-6 | edge [zoom-200, large-font] | `events` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| events-7 | edge [double-click, rapid] | `events` | Every button pressed twice at once | no error | ok |
| selectable-1 | typical | `selectable`, `menu` (api) | Look at the example | every part in its place, nothing cut | ok |
| selectable-2 | typical | `selectable`, `menu` (api) | Use the example as it is meant | it does what it says | ok |
| selectable-3 | middle | `selectable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| selectable-4 | edge [rtl] | `selectable`, `menu` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| selectable-5 | edge [forced-colors, keyboard-only, tab-back] | `selectable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| selectable-6 | edge [zoom-200, large-font] | `selectable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| selectable-7 | edge [double-click, rapid] | `selectable` | Every button pressed twice at once | no error | ok |
| control-1 | typical | `control`, `open` (api) | Look at the example | every part in its place, nothing cut | ok |
| control-2 | typical | `control`, `open` (api) | Use the example as it is meant | it does what it says | ok |
| control-3 | middle | `control` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| control-4 | edge [rtl] | `control`, `open` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| control-5 | edge [forced-colors, keyboard-only, tab-back] | `control` | Tab through the example in forced colors and back | every stop has an outline | ok |
| control-6 | edge [zoom-200, large-font] | `control` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| control-7 | edge [double-click, rapid] | `control` | Every button pressed twice at once | no error | ok |
| custom-1 | typical | `custom`, `popupRender` (api) | Look at the example | every part in its place, nothing cut | ok |
| custom-2 | typical | `custom`, `popupRender` (api) | Use the example as it is meant | it does what it says | ok |
| custom-3 | middle | `custom` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| custom-4 | edge [rtl] | `custom`, `popupRender` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| custom-5 | edge [forced-colors, keyboard-only, tab-back] | `custom` | Tab through the example in forced colors and back | every stop has an outline | ok |
| custom-6 | edge [zoom-200, large-font] | `custom` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| custom-7 | edge [double-click, rapid] | `custom` | Every button pressed twice at once | no error | ok |
| disabled-1 | typical | `disabled`, `disabled` (api) | Look at the example | every part in its place, nothing cut | ok |
| disabled-2 | typical | `disabled`, `disabled` (api) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-7 | edge [double-click, rapid] | `disabled` | Every button pressed twice at once | no error | ok |
| panel-1 | typical | `panel`, `container` (api), `destroyOnHidden` (api) | Look at the example | every part in its place, nothing cut | ok |
| panel-2 | typical | `panel`, `container` (api), `destroyOnHidden` (api) | Use the example as it is meant | it does what it says | ok |
| panel-3 | middle | `panel` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| panel-4 | edge [rtl] | `panel`, `container` (api), `destroyOnHidden` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| panel-5 | edge [forced-colors, keyboard-only, tab-back] | `panel` | Tab through the example in forced colors and back | every stop has an outline | ok |
| panel-6 | edge [zoom-200, large-font] | `panel` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| panel-7 | edge [double-click, rapid] | `panel` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| split-1 | typical | `split`, `placement` (api) | Look at the example | every part in its place, nothing cut | ok |
| split-2 | typical | `split`, `placement` (api) | Use the example as it is meant | it does what it says | ok |
| split-3 | middle | `split` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| split-4 | edge [rtl] | `split`, `placement` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| split-5 | edge [forced-colors, keyboard-only, tab-back] | `split` | Tab through the example in forced colors and back | every stop has an outline | ok |
| split-6 | edge [zoom-200, large-font] | `split` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| split-7 | edge [double-click, rapid] | `split` | Every button pressed twice at once | no error | ok |
| markup-1 | typical | `markup`, `menu` (api) | Look at the example | every part in its place, nothing cut | ok |
| markup-2 | typical | `markup`, `menu` (api) | Use the example as it is meant | it does what it says | ok |
| markup-3 | middle | `markup` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| markup-4 | edge [rtl] | `markup`, `menu` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| markup-5 | edge [forced-colors, keyboard-only, tab-back] | `markup` | Tab through the example in forced colors and back | every stop has an outline | ok |
| markup-6 | edge [zoom-200, large-font] | `markup` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| markup-7 | edge [double-click, rapid] | `markup` | Every button pressed twice at once | no error | ok |
| links-1 | typical | `links`, `menu` (api) | Look at the example | every part in its place, nothing cut | ok |
| links-2 | typical | `links`, `menu` (api) | Use the example as it is meant | it does what it says | ok |
| links-3 | middle | `links` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| links-4 | edge [rtl] | `links`, `menu` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| links-5 | edge [forced-colors, keyboard-only, tab-back] | `links` | Tab through the example in forced colors and back | every stop has an outline | ok |
| links-6 | edge [zoom-200, large-font] | `links` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| links-7 | edge [double-click, rapid] | `links` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | On a button in a flex row and in a narrow column, open | the panel is at its button | ok |
| v-menu | edge [no-items, one-item, long-text, no-spaces, empty, rtl] | `menu` (api) | No entries, one, long ones, a word of 90 letters, an empty text, Hebrew | they are cut in the panel | ok |
| v-menu-many | edge [many-items] | `menu` (api) | Two hundred entries | the panel scrolls on the screen | ok |
| v-menu-live | edge [live-change, change-while-open] | `menu` (api) | Its entries change while it is open | the new ones | ok |
| v-children | edge [no-items, long-item, long-text] | `children` (api) | No child, a long button | no error | ok |
| v-children-live | edge [live-change, rapid] | `children` (api) | The button gets wider while the panel is open | it follows | ok |
| v-open | edge [wrong-value] | `open` (api) | The values `undefined`, `null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-open-live | edge [live-change, rapid] | `open` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-trigger | edge [no-items, wrong-value] | `trigger` (api) | The values `[]`, `['x']`, `'x'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-trigger-live | edge [live-change, rapid] | `trigger` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-placement | edge [wrong-value] | `placement` (api) | The values `'x'`, `'top'`, `'left'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-placement-live | edge [live-change, rapid] | `placement` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-arrow | edge [wrong-value] | `arrow` (api) | The values `{}`, `null`, `{ pointAtCenter: true }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-arrow-live | edge [live-change, rapid] | `arrow` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled-open | edge [change-while-open] | `disabled` (api) | Switched on while the panel is open | no error | ok |
| v-autoadjustoverflow | edge [wrong-value] | `autoAdjustOverflow` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-autoadjustoverflow-live | edge [live-change, rapid] | `autoAdjustOverflow` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-mouseenterdelay | edge [zero, negative, huge, wrong-value] | `mouseEnterDelay` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-mouseenterdelay-live | edge [live-change, rapid] | `mouseEnterDelay` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-mouseleavedelay | edge [zero, negative, huge, wrong-value] | `mouseLeaveDelay` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-mouseleavedelay-live | edge [live-change, rapid] | `mouseLeaveDelay` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-container | edge [wrong-value] | `container` (api) | The values `undefined`, `null`, `() => null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-container-live | edge [live-change, rapid] | `container` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-destroyonhidden | edge [mid-animation] | `destroyOnHidden` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-destroyonhidden-live | edge [live-change, rapid] | `destroyOnHidden` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-popuprender | edge [long-text, no-items, long-item] | `popupRender` (api) | The values `long`, `none`, `big` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-popuprender-live | edge [live-change, rapid] | `popupRender` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ item: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=ec7ac3483803 basic-2=b98b8d6630a7 basic-3=a4a47af0fdb8 basic-4=8a10dae15156 basic-5=38b916ea3033 basic-6=48390e202918 basic-7=2caf6ee3bf88 items-1=cd20e3bffd55 items-2=270e7b513eec items-3=630b4317cd8e items-4=4b68e3aa9dbe items-5=be904f7aa8ab items-6=c8bc9529e832 items-7=1a4d0d0cee36 trigger-1=022f8a8efc27 trigger-2=942aefaae072 trigger-3=b630c690f079 trigger-4=6cf749422eae trigger-5=40df2d5ec4b3 trigger-6=08a5a3b7f034 trigger-7=372524f399b5 placement-1=5ff792bf3a49 placement-2=ed2a7ced3e2b placement-3=988c33c5d396 placement-4=870702f71421 placement-5=8e0db86918b9 placement-6=013181f71030 placement-7=dab7be76a20b arrow-1=d5f6bb4d5edf arrow-2=cd68cb98ca52 arrow-3=5ada405e52f5 arrow-4=4e14884a89cd arrow-5=f9cdcfa88e42 arrow-6=9222dc03e10f arrow-7=fad7c905724f context-1=d0fbf3584c74 context-2=505d0ab0379e context-3=68b2318c2794 context-4=94e803cb4dbe context-5=258c8eea61a7 context-6=b747941bbd35 context-7=62c1fd1d811d submenu-1=e6c24c7e1969 submenu-2=55d661d2d9d6 submenu-3=5411f44ad8df submenu-4=d915cdb152dc submenu-5=ff46549a0519 submenu-6=fea218b57176 submenu-7=bb3d8ee83665 events-1=b457b4643987 events-2=c55334dd28d8 events-3=a7c42c5d627d events-4=d42f4dfd9e3d events-5=d7bd88489ce4 events-6=2903d5324bc3 events-7=0b33167c4250 selectable-1=8116e1ce53e3 selectable-2=b3867afe3deb selectable-3=228d6e2db5bb selectable-4=4eda7006a828 selectable-5=13543735ca9d selectable-6=af0349c36b52 selectable-7=d78db84d1f23 control-1=6379b40ffad2 control-2=fa18e1a058c3 control-3=50fe0924a23c control-4=1b4ec7e5f1f4 control-5=89deb79f9782 control-6=be25543f1e44 control-7=37dac00988de custom-1=88eeb20ee022 custom-2=84846ca42928 custom-3=ef460b11c5ea custom-4=6786d47dd164 custom-5=4580af0da301 custom-6=719b27bfe3bd custom-7=4482f7dffc77 disabled-1=39cca135ff1b disabled-2=f0c0a40855d9 disabled-3=e29b43599643 disabled-4=50aa684ca444 disabled-5=8ba87d08c690 disabled-6=6cb6b7984697 disabled-7=b0ebb6bcc84d panel-1=52cb6e33c458 panel-2=bdc51d0a4473 panel-3=56472be16e45 panel-4=2bedb094b800 panel-5=a416720882ea panel-6=e72a547a2c00 panel-7=6610cbfc2816 semantic-1=d65ed974bbb2 semantic-2=5fcb2f2cb8e5 semantic-3=30bc8e0a94c7 semantic-4=e1f72a69ddcf semantic-5=c7db47a659f9 semantic-6=903b0eeba435 semantic-7=c7ae28be3bec split-1=e65563c90b07 split-2=9d9d431b45f5 split-3=d94ea66ac2e1 split-4=a6adfdf589cb split-5=92c6c5ef0928 split-6=7fa70d62cd61 split-7=3fed9a320584 markup-1=6d7ea53287b4 markup-2=8f6f453f3d34 markup-3=8397eed93b02 markup-4=70dc4414b5dc markup-5=3a156fa1a1d3 markup-6=d62f6a00edea markup-7=d3ad98e546cc links-1=c0658780b903 links-2=ae85eb09fda6 links-3=157ceee5770e links-4=661627a3b863 links-5=9eaac7ffdcfc links-6=963658b22da1 links-7=99470259f50a places=d50fd6f4216a v-menu=9c60ab18cbfe v-menu-many=d4c2afc4082a v-menu-live=be6244029df9 v-children=cf9507f2ad3d v-children-live=41d7d1d3bd5b v-open=860b06e66944 v-open-live=f92466076dba v-trigger=cba16b9a6bff v-trigger-live=2d7c0bf8129d v-placement=0d7582457df3 v-placement-live=3da9cd3401f7 v-arrow=c9935bb8baf7 v-arrow-live=766b9886f28e v-disabled=b6cfd9996c32 v-disabled-live=72c2b302e8e6 v-disabled-open=31511e346591 v-autoadjustoverflow=8f1be4b01648 v-autoadjustoverflow-live=9f6bca127749 v-mouseenterdelay=6d1d248ff25d v-mouseenterdelay-live=2292e95c4a4a v-mouseleavedelay=b31a970932a4 v-mouseleavedelay-live=350fefcbfb2f v-container=ca95b2b624ff v-container-live=e4bff61a67c1 v-destroyonhidden=22a6ef3d6576 v-destroyonhidden-live=1e4973f7de85 v-popuprender=06adbfd5b5bc v-popuprender-live=c41f6d30bbfb v-classnames=af63c77841c6 v-classnames-live=13c0a0de7b51 v-styles=6d47531c6168 v-styles-live=f59ae9d97a3a -->
