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
| container-7 | edge [change-while-open, keyboard-only] | `container` | Scroll the box while the list is open; focus Hint when it is at the top of the box | the list and the tip stay inside what the box shows | ok |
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

<!-- three-views runs: locale-1=bf0e8fbae6ab locale-2=c127ff9eecb5 locale-3=a8f1488b917d locale-4=294e5e6c6bab locale-5=183123b23111 locale-6=910f9a78d672 direction-1=099c2eb501ed direction-2=1a8481aaabfa direction-3=bdb49a109c9a direction-4=a7d71fd71155 direction-5=333d625390b3 direction-6=bfac1f61d963 size-1=ec02c3ac96e9 size-2=b29860204a64 size-3=49ff63fb315a size-4=2c31812629b0 size-5=5f604454f68d size-6=0339760a5c40 disabled-1=c61f69972ade disabled-2=cb5b943dc1ec disabled-3=8b8d83bd8fe1 disabled-4=34654de6ace3 disabled-5=24bd6a91e5d5 disabled-6=323430307968 theme-1=7061ae52a240 theme-2=5e89ef4c3b86 theme-3=78e08ac51481 theme-4=c3601f4cd2b0 theme-5=2ddd8eb20322 theme-6=3b92be8677af nested-1=84f2862fb795 nested-2=a02272457ec7 nested-3=3e20bc789b98 nested-4=5def48514dd3 nested-5=459d26d47fad nested-6=09410319ae30 render-empty-1=c1dc8d721004 render-empty-2=a06b4b360e4e render-empty-3=a249394b5b5e render-empty-4=ab93f24ef64c render-empty-5=10176f8d25a8 render-empty-6=e8de2371d8f3 container-1=276cbb510250 container-2=e54f2a986857 container-3=5eb293173e08 container-4=5dc738aef96c container-5=c160b56f6e40 container-6=e96a9a59e0c1 container-7=02c9190ccdfa keys-1=ec8e06ef1830 keys-2=ef0a762ab740 keys-3=81544c339fc2 keys-4=140887cd6311 keys-5=fa07eb19264b keys-6=bdf2307d52cc get-config-1=87df629ba5a3 get-config-2=8441c5a96081 get-config-3=5e86b385432f get-config-4=a6ef53332646 get-config-5=0ffb78bede89 get-config-6=ed771362d019 static-1=181b92d24438 static-2=ab3b57377bc0 static-3=a977b0871d98 static-4=052597773eb3 static-5=22e2553d78ae static-6=5d0bd1271349 fields-1=5a004417c5a0 fields-2=0205679dd715 fields-3=4a5d4bed7bc8 fields-4=e3dc22f8a046 fields-5=f15384b13fa7 fields-6=40421fcd8879 p-locale-1=4528f8e2b874 p-locale-2=ecfde888cf3a p-locale-3=5c812226ff1f p-direction-1=b8a0f5268d55 p-direction-2=d2591e7707d7 p-direction-3=d53f187dcf9a p-componentSize-1=3d6579b1da39 p-componentSize-2=141ebc0ae455 p-componentSize-3=b4988683ccd4 p-componentDisabled-1=7862087ec198 p-componentDisabled-2=7a19c4d526ff p-componentDisabled-3=965f8b2b5a87 p-theme-1=02a7bf7136d6 p-theme-2=892a887950d9 p-theme-3=ea9660393e40 p-container-1=75e0a2919908 p-container-2=5f89cdd27740 p-container-3=809ae251976a p-renderEmpty-1=3af720b0de66 p-renderEmpty-2=cc8054c77e36 p-renderEmpty-3=7e382734370f p-virtual-1=3193785feae0 p-virtual-2=974be6deadc9 p-virtual-3=505965998c7f p-popupMatchSelectWidth-1=9235b66c1e3e p-popupMatchSelectWidth-2=945091a8e339 p-popupMatchSelectWidth-3=3881ce689f68 p-variant-1=678369e0325c p-variant-2=614ef5a60a45 p-variant-3=6218e76111c4 m-getConfig-1=29b351bb90ca m-getConfig-2=dfc24abc4e8e m-getConfig-3=87bf4c10efe5 -->
