# Three views: ConfigProvider, scenarios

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
| locale-1 | typical | `locale` | Look at the example | nothing past the frame of the example | ok |
| locale-2 | typical | `locale` | Choose Chinese, then English | Empty says 暂无数据, then No data | ok |
| locale-3 | middle | `locale` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| locale-4 | edge [rtl] | `locale` | The example in `dir="rtl"` | nothing past the frame | ok |
| locale-5 | edge [forced-colors] | `locale` | The example in forced colors | nothing past the frame | ok |
| locale-6 | edge [zoom-200, large-font] | `locale` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| direction-1 | typical | `direction` | Look at the example | nothing past the frame of the example | ok |
| direction-2 | typical | `direction` | Open the list of the Select, then turn to left to right | the list is right to left; the wrapper turns | ok |
| direction-3 | middle | `direction` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| direction-4 | edge [rtl] | `direction` | The example in `dir="rtl"` | nothing past the frame | ok |
| direction-5 | edge [forced-colors] | `direction` | The example in forced colors | nothing past the frame | ok |
| direction-6 | edge [zoom-200, large-font] | `direction` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| size-1 | typical | `size` | Look at the example | nothing past the frame of the example | ok |
| size-2 | typical | `size` | Choose large | the button grows | ok |
| size-3 | middle | `size` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| size-4 | edge [rtl] | `size` | The example in `dir="rtl"` | nothing past the frame | ok |
| size-5 | edge [forced-colors] | `size` | The example in forced colors | nothing past the frame | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| disabled-1 | typical | `disabled` | Look at the example | nothing past the frame of the example | ok |
| disabled-2 | typical | `disabled` | Read the fields, then switch off | the field is disabled, Help is not; switched off, the field is enabled | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| disabled-4 | edge [rtl] | `disabled` | The example in `dir="rtl"` | nothing past the frame | ok |
| disabled-5 | edge [forced-colors] | `disabled` | The example in forced colors | nothing past the frame | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| theme-1 | typical | `theme` | Look at the example | nothing past the frame of the example | ok |
| theme-2 | typical | `theme` | Choose purple, then dark | the primary button is purple; the part is dark | ok |
| theme-3 | middle | `theme` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| theme-4 | edge [rtl] | `theme` | The example in `dir="rtl"` | nothing past the frame | ok |
| theme-5 | edge [forced-colors] | `theme` | The example in forced colors | nothing past the frame | ok |
| theme-6 | edge [zoom-200, large-font] | `theme` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| nested-1 | typical | `nested` | Look at the example | nothing past the frame of the example | ok |
| nested-2 | typical | `nested` | Measure the two primary buttons | the inner button is smaller and uses the dark shade of the outer purple | ok |
| nested-3 | middle | `nested` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| nested-4 | edge [rtl] | `nested` | The example in `dir="rtl"` | nothing past the frame | ok |
| nested-5 | edge [forced-colors] | `nested` | The example in forced colors | nothing past the frame | ok |
| nested-6 | edge [zoom-200, large-font] | `nested` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| render-empty-1 | typical | `render-empty` | Look at the example | nothing past the frame of the example | ok |
| render-empty-2 | typical | `render-empty` | Open the Select, read the table | both show the snippet | ok |
| render-empty-3 | middle | `render-empty` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| render-empty-4 | edge [rtl] | `render-empty` | The example in `dir="rtl"` | nothing past the frame | ok |
| render-empty-5 | edge [forced-colors] | `render-empty` | The example in forced colors | nothing past the frame | ok |
| render-empty-6 | edge [zoom-200, large-font] | `render-empty` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| container-1 | typical | `container` | Look at the example | nothing past the frame of the example | ok |
| container-2 | typical | `container` | Open the list of the Select | both options fit inside the box | B2 |
| container-3 | middle | `container` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| container-4 | edge [rtl] | `container` | The example in `dir="rtl"` | nothing past the frame | ok |
| container-5 | edge [forced-colors] | `container` | The example in forced colors | nothing past the frame | ok |
| container-6 | edge [zoom-200, large-font] | `container` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| keys-1 | typical | `keys` | Look at the example | nothing past the frame of the example | ok |
| keys-2 | typical | `keys` | Read the buttons, the tags and the dividers | round buttons, tags with the class, a dashed and a solid divider | ok |
| keys-3 | middle | `keys` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| keys-4 | edge [rtl] | `keys` | The example in `dir="rtl"` | nothing past the frame | ok |
| keys-5 | edge [forced-colors] | `keys` | The example in forced colors | nothing past the frame | ok |
| keys-6 | edge [zoom-200, large-font] | `keys` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| get-config-1 | typical | `get-config` | Look at the example | nothing past the frame of the example | ok |
| get-config-2 | typical | `get-config` | Choose small | the inner note says small, the outer says not set | ok |
| get-config-3 | middle | `get-config` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| get-config-4 | edge [rtl] | `get-config` | The example in `dir="rtl"` | nothing past the frame | ok |
| get-config-5 | edge [forced-colors] | `get-config` | The example in forced colors | nothing past the frame | ok |
| get-config-6 | edge [zoom-200, large-font] | `get-config` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| static-1 | typical | `static` | Look at the example | nothing past the frame of the example | ok |
| static-2 | typical | `static` | Press Delete the draft, then Отмена | the dialog says Отмена; the answer is Cancel | ok |
| static-3 | middle | `static` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| static-4 | edge [rtl] | `static` | The example in `dir="rtl"` | nothing past the frame | ok |
| static-5 | edge [forced-colors] | `static` | The example in forced colors | nothing past the frame | ok |
| static-6 | edge [zoom-200, large-font] | `static` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| fields-1 | typical | `fields` | Look at the example | nothing past the frame of the example | ok |
| fields-2 | typical | `fields` | Read the fields and the tree, open the Select | a filled field, all 500 tree rows, a list sized to its options independently of the field | ok |
| fields-3 | middle | `fields` | Change the theme of the site while the example is shown | the example follows, nothing past the frame | ok |
| fields-4 | edge [rtl] | `fields` | The example in `dir="rtl"` | nothing past the frame | ok |
| fields-5 | edge [forced-colors] | `fields` | The example in forced colors | nothing past the frame | ok |
| fields-6 | edge [zoom-200, large-font] | `fields` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| p-locale-1 | typical | `locale` (api) | A Pagination in a Russian provider | the landmark is named Страницы | ok |
| p-locale-2 | edge [empty, long-text] | `locale` (api) | An empty Empty description and a long name of a Pagination button | nothing past the frame; the long name is the name of the button | ok |
| p-locale-3 | edge [live-change, rapid] | `locale` (api) | Switch the language five times | Empty says Нет данных | ok |
| p-direction-1 | typical | `direction` (api) | An Input in an rtl provider | the field is right to left | ok |
| p-direction-2 | edge [rtl, long-text] | `direction` (api) | A long tooltip opened in an rtl provider | the tip is right to left, nothing past the frame | ok |
| p-direction-3 | edge [change-while-open, rtl] | `direction` (api) | Turn the direction while the list of a Select is open | the open list turns right to left | ok |
| p-componentSize-1 | typical | `componentSize` (api) | A Button in a large provider | the button is large | ok |
| p-componentSize-2 | edge [wrong-value] | `componentSize` (api) | A Switch and a Card in a large provider, which they do not have | the switch keeps its size, nothing past the frame | ok |
| p-componentSize-3 | edge [one-item] | `componentSize` (api) | A Button joined in a large SpaceCompact in a small provider | the block wins: the button is large | ok |
| p-componentDisabled-1 | typical | `componentDisabled` (api) | An Input in a disabled provider | the field is disabled | ok |
| p-componentDisabled-2 | edge [keyboard-only, disabled-mix] | `componentDisabled` (api) | Two fields, one with disabled={false}; press Tab | Tab skips the disabled field and focuses the one with its own false | ok |
| p-componentDisabled-3 | edge [rapid, live-change] | `componentDisabled` (api) | Toggle the provider three times | the checkbox ends disabled | ok |
| p-theme-1 | typical | `theme` (api) | A primary Button under colorPrimary #00b96b | the button is green | ok |
| p-theme-2 | edge [zero, long-text] | `theme` (api) | borderRadius 0 and fontSize 30 on a long wrapping button | square corners, 30px text and no overflow | ok |
| p-theme-3 | edge [change-while-open, live-change] | `theme` (api) | Make the part dark while the list of a Select is open | the open list turns dark | ok |
| p-container-1 | typical | `container` (api) | A Select open in a provider that names a box | the list is inside the box | ok |
| p-container-2 | edge [wrong-value] | `container` (api) | A container function that has no box at first | the tip ends inside the box | ok |
| p-container-3 | edge [one-item] | `container` (api) | A Select with a container of its own | the own container wins | ok |
| p-renderEmpty-1 | typical | `renderEmpty` (api) | A Table with no row | the snippet says Table | ok |
| p-renderEmpty-2 | edge [no-items] | `renderEmpty` (api) | A Table with no row and its own empty text | the own text wins | ok |
| p-renderEmpty-3 | edge [wrong-value] | `renderEmpty` (api) | A Select with no option, open | the snippet says Select | ok |
| p-virtual-1 | typical | `virtual` (api) | A Tree of 200 nodes with a height in a provider with virtual false | every row is in the page | ok |
| p-virtual-2 | edge [many-items] | `virtual` (api) | The same Tree with virtual of its own | the own value wins: a virtual list | ok |
| p-virtual-3 | edge [wrong-value] | `virtual` (api) | A provider with virtual true | true changes nothing: a virtual list | ok |
| p-popupMatchSelectWidth-1 | typical | `popupMatchSelectWidth` (api) | A narrow Select with a long option, false | the list is wider than the field | ok |
| p-popupMatchSelectWidth-2 | edge [zero, negative] | `popupMatchSelectWidth` (api) | Open the lists with 0 and -40 in turn | both lists have a width, nothing past the frame | ok |
| p-popupMatchSelectWidth-3 | edge [huge] | `popupMatchSelectWidth` (api) | 1000000 | the list stays in the window | ok |
| p-variant-1 | typical | `variant` (api) | An Input in an underlined provider | the field is underlined | ok |
| p-variant-2 | edge [wrong-value] | `variant` (api) | An Input with its own variant and a Select in a borderless provider | the own variant wins; the Select is borderless | ok |
| p-variant-3 | edge [disabled-mix] | `variant` (api) | A filled and disabled provider | the field is filled and disabled | ok |
| m-getConfig-1 | typical | `getConfig` (fn) | Read the note of the example | it says large and ltr | ok |
| m-getConfig-2 | edge [rapid, live-change] | `getConfig` (fn) | Change the size four times quickly | the note says small | ok |
| m-getConfig-3 | edge [keyboard-only] | `getConfig` (fn) | Move the size with the arrow keys | the selection and note change from large to medium and back | ok |

<!-- three-views runs: locale-1=4fc38467f4a5 locale-2=5356a385cd26 locale-3=78c906085751 locale-4=cf7cba0f0fcb locale-5=3a1744cf343a locale-6=2c8d9055516b direction-1=4e35944ead73 direction-2=24593493f3f0 direction-3=b182a8cac10b direction-4=0128e593c3f5 direction-5=741842003f0e direction-6=6481978c65ad size-1=19300850da29 size-2=6e281cfc12fd size-3=78fc31926949 size-4=a0d152901561 size-5=2e1ffd124fd3 size-6=93bf1f22eafc disabled-1=40b7c2c33124 disabled-2=9352171bb0cf disabled-3=1384fae8e0e8 disabled-4=d49c52005a5c disabled-5=9dc6958bcec7 disabled-6=88c94dfeb752 theme-1=7a5b60511bfa theme-2=5254422e846c theme-3=1f67b2a22a5e theme-4=7fd7cff08250 theme-5=7e1901fca3a9 theme-6=aa5eb6f59fb7 nested-1=b60cb12b8d54 nested-2=2f714b0b1234 nested-3=1f9b36a7e7ef nested-4=0a643d3865eb nested-5=3d2df605fb93 nested-6=0d8060772377 render-empty-1=ad136b5880b0 render-empty-2=19d6f4e2d2e9 render-empty-3=2f1651e1bc05 render-empty-4=cecf055d81d9 render-empty-5=c53bc7505568 render-empty-6=c9b48e148a42 container-1=08bd07259c88 container-2=cdad27a7ecd2 container-3=f0fada1190fa container-4=ab8d84efa5e2 container-5=d9fd7de6b244 container-6=d0bf123101db keys-1=f32e2e9b5df0 keys-2=fc8fb7438a18 keys-3=eb586402d0ea keys-4=ad7221414638 keys-5=24ac26727764 keys-6=ef29ce159e13 get-config-1=9bfaa5f831a5 get-config-2=43e0ff9ba777 get-config-3=7a9a9b00bba2 get-config-4=c421de9a67fb get-config-5=93a3bd9ae270 get-config-6=8c62a9dc7b92 static-1=b9669500c565 static-2=5af26fad7e1b static-3=5cd99bb10b83 static-4=568012afb158 static-5=f135bf98b4a7 static-6=dc9942b0e9b7 fields-1=6d3ca5aaae3b fields-2=8483b86814a4 fields-3=0be31935a2c6 fields-4=d3afa5ea002b fields-5=641bfcbf560e fields-6=56b9290f5d2f p-locale-1=2a1902513f5c p-locale-2=013d8f8317a4 p-locale-3=b99c0ddb900b p-direction-1=0f00829bd311 p-direction-2=f2b5acc84020 p-direction-3=46d9fe1b3fe4 p-componentSize-1=0803c808b9d9 p-componentSize-2=eeac2c0271a7 p-componentSize-3=45981abc6faf p-componentDisabled-1=0c99f8bb0e68 p-componentDisabled-2=a9746e8d27aa p-componentDisabled-3=2adbc9a5992a p-theme-1=d8bf40dd2833 p-theme-2=f6af4985a1e8 p-theme-3=cd39f5857786 p-container-1=eff653dc5bb0 p-container-2=fe1d55377684 p-container-3=49ab407ed2b8 p-renderEmpty-1=76c0852c45e6 p-renderEmpty-2=2c2e4df51847 p-renderEmpty-3=22eab4e949b0 p-virtual-1=0c837711aed9 p-virtual-2=ec8cc55981d1 p-virtual-3=02e0fbf7bb08 p-popupMatchSelectWidth-1=157b892e0b64 p-popupMatchSelectWidth-2=9caaa386f4c3 p-popupMatchSelectWidth-3=cac8c0d2ec24 p-variant-1=ce1843135632 p-variant-2=cb3b94824da3 p-variant-3=ffe5d7208a34 m-getConfig-1=08276fefeed3 m-getConfig-2=fb0212c658ec m-getConfig-3=96bf20d35c97 -->
