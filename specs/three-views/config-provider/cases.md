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

<!-- three-views runs: locale-1=3d9fc9f2cd1b locale-2=0d810c2f0b6d locale-3=b65498b1f87b locale-4=9b7d40fafeab locale-5=11664b1b3763 locale-6=0b3749124a31 direction-1=e2f093967e6c direction-2=482352a69ed7 direction-3=27e71ebcdad2 direction-4=7a8889ecd4eb direction-5=617a645f0ab2 direction-6=d3a6a0c3dc77 size-1=7e0f194d55df size-2=aa0c58f11630 size-3=2760e4f5a61e size-4=fa7fd5b06605 size-5=5b27f86c4c3c size-6=9a60ce147f24 disabled-1=b3bbb06e868f disabled-2=5ca79940f9b6 disabled-3=de57cb70e261 disabled-4=a52783f44e2b disabled-5=bf5ed421cdc3 disabled-6=9d772a84a914 theme-1=7a4627b5ca21 theme-2=05041df3a227 theme-3=c4534e070597 theme-4=6cc1fd433182 theme-5=1b31a7befd75 theme-6=952d33324794 nested-1=3db551dee0e7 nested-2=5552ab17111b nested-3=0db191161540 nested-4=95a02200cd8b nested-5=0bcccf462097 nested-6=78ac8c5e8e6f render-empty-1=b97cee34ba45 render-empty-2=6f60c52f3dc2 render-empty-3=e5f4a465a3c5 render-empty-4=be3cac04ee84 render-empty-5=20d91549d4d5 render-empty-6=eb6b057eafee container-1=8599c43ea162 container-2=33885073f389 container-3=86cdab406552 container-4=6bac06beb2d7 container-5=3230f8090777 container-6=be0e4a65eb15 container-7=7152471203db keys-1=cd19874a63eb keys-2=7bd85a51e0f8 keys-3=d9b9fd2f4bfe keys-4=9325ddf6abd6 keys-5=8b3b02640bbd keys-6=6e711823dccc get-config-1=0b8a9b326f25 get-config-2=53698136dc0a get-config-3=a4d39491a175 get-config-4=17202b4ef988 get-config-5=1d194ecb90d0 get-config-6=7fcb31bcefac static-1=3e5bf89a0741 static-2=9e51e8f6374e static-3=9547db8561f2 static-4=f3d2e7c7bd67 static-5=39c171295c4f static-6=1df641e74b5e fields-1=9c3f7c09f16a fields-2=2303a9a9b2d0 fields-3=e219d3f6aee2 fields-4=9ffbc0702e2b fields-5=2d10181c20ea fields-6=9f46101e044e p-locale-1=b8f0da05d560 p-locale-2=be7cad60a2d6 p-locale-3=7e709436f626 p-direction-1=e79f807c9436 p-direction-2=c08634950631 p-direction-3=002321cd950e p-componentSize-1=71fa3d0336d1 p-componentSize-2=34e36981711d p-componentSize-3=97b21fc5b359 p-componentDisabled-1=99984bc61cbf p-componentDisabled-2=386cfd61896c p-componentDisabled-3=133c34f2b404 p-theme-1=797e3e62a7c8 p-theme-2=c60c7a4a98c6 p-theme-3=75f6201a1226 p-container-1=aab2a0a31fef p-container-2=22c196dcd8ab p-container-3=f5551f2c6f39 p-renderEmpty-1=1df6427575ec p-renderEmpty-2=936471d29fd8 p-renderEmpty-3=e02d31a14738 p-virtual-1=1950b71834b4 p-virtual-2=af1d57cedd43 p-virtual-3=dcbd8b929554 p-popupMatchSelectWidth-1=7c11d97e1167 p-popupMatchSelectWidth-2=cdb568e37377 p-popupMatchSelectWidth-3=1ebe8110d391 p-variant-1=46a0cf24d5d0 p-variant-2=fe5e55b8d4f3 p-variant-3=1cb05f572216 m-getConfig-1=cef826138b30 m-getConfig-2=9cf639f903b2 m-getConfig-3=c2a05cc38e64 -->
