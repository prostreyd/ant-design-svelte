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

<!-- three-views runs: locale-1=7ed03b7b71e3 locale-2=4a82af447b06 locale-3=2eb902a3a499 locale-4=6564bdeec693 locale-5=1105982a62c4 locale-6=fac9f31efb86 direction-1=8ec00fbd17b5 direction-2=aa311be66a74 direction-3=3d40422f510e direction-4=23d19925f4f3 direction-5=3c095b018dc8 direction-6=b8435dffb520 size-1=83d10e6b021d size-2=9a8aeaab1da7 size-3=11af366bc7cc size-4=b8df67120bcf size-5=406094e85ca6 size-6=4860602ce633 disabled-1=91a3d0d6c650 disabled-2=556f801edd6b disabled-3=f22d33899290 disabled-4=1aadd4b99580 disabled-5=37128edaa0ff disabled-6=368cda78beae theme-1=b51139a397c3 theme-2=e12361b79cef theme-3=6241f9f20b96 theme-4=139ca8f50c7c theme-5=5fe8d418f24f theme-6=109d03209f15 nested-1=c7319ae567b2 nested-2=b1bde9050429 nested-3=a27f41a67ef9 nested-4=830e68212ba2 nested-5=6a9ec665877c nested-6=513d422c4e32 render-empty-1=eaf9572638b6 render-empty-2=5da84adfaef9 render-empty-3=306959107917 render-empty-4=d965dceef8be render-empty-5=04f9a894198f render-empty-6=86d25746a618 container-1=1e8f51b822fc container-2=f995fad272b2 container-3=d0dd3e51e402 container-4=6a12e1f86f7c container-5=646fda46e422 container-6=7b8178062451 keys-1=e708e80323de keys-2=3013cab66307 keys-3=1a3140e5fca6 keys-4=d115d80ce09d keys-5=d538216b943c keys-6=75a63993eb84 get-config-1=45337a80d8e6 get-config-2=9af7de11654f get-config-3=f947204144d2 get-config-4=ccd98e4e0f27 get-config-5=1ce9b4c2051b get-config-6=3065f68c7465 static-1=b7b61b4f77d3 static-2=a824aad65f24 static-3=e048b637e5c4 static-4=5833ed1cecb9 static-5=b1f98245e5c0 static-6=346b85d1e602 fields-1=25a8238406e0 fields-2=917b0a1cf72f fields-3=c1e5df433a29 fields-4=3f4d58c1d8db fields-5=df1c62bf79e4 fields-6=8cc1e010445c p-locale-1=4a151aaec8dc p-locale-2=f416be0d8d48 p-locale-3=6e79c05d32cd p-direction-1=f6ed67b9d8bf p-direction-2=b8545b686fce p-direction-3=32d0a9e8b82c p-componentSize-1=83e7aff742e8 p-componentSize-2=2ee335115283 p-componentSize-3=68e6ff368a0a p-componentDisabled-1=b6f8bfdb4715 p-componentDisabled-2=10a64b8bcdf4 p-componentDisabled-3=0c1e63ec5119 p-theme-1=479eeb482f7b p-theme-2=ce7010b233c7 p-theme-3=e25e55729817 p-container-1=f65b21a7ea10 p-container-2=501477e76913 p-container-3=e9b9b21c9573 p-renderEmpty-1=d79cbe34480b p-renderEmpty-2=d0c8d1b8554b p-renderEmpty-3=1dbd2ebe0720 p-virtual-1=5f6e50499931 p-virtual-2=9b3da848c749 p-virtual-3=37019bd0c107 p-popupMatchSelectWidth-1=809705336ff7 p-popupMatchSelectWidth-2=752500372a3e p-popupMatchSelectWidth-3=7480d05bafda p-variant-1=525e29b18e51 p-variant-2=c00568d2037a p-variant-3=259b41954df0 m-getConfig-1=e1f34f2b4959 m-getConfig-2=c42ee4c90dbc m-getConfig-3=06dabb41f904 -->
