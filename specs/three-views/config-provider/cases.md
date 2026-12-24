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

<!-- three-views runs: locale-1=8f149d83ba11 locale-2=3288c05922cc locale-3=8e2a964ac99f locale-4=34f6ad15edae locale-5=1dc7a8b7e2c0 locale-6=37aeb5dce44f direction-1=0692c58ac766 direction-2=3966f0ee4f62 direction-3=329da106ceaa direction-4=fd4872f4a50c direction-5=c4463ed20f38 direction-6=fc34eb425ce5 size-1=f411048edf27 size-2=168691e0a89f size-3=faa6a94761a6 size-4=5f6f474752ca size-5=74f8c2efdfc8 size-6=34473375406c disabled-1=e6df9d573db7 disabled-2=30b5bb09b2e9 disabled-3=681b2239e1eb disabled-4=5dc17e7d268b disabled-5=575b0010a50a disabled-6=07c34d019668 theme-1=8e46ab1db00e theme-2=4ab7a28dfc1e theme-3=30370b1e6f0d theme-4=304ef22e834c theme-5=6898ba9cab42 theme-6=e2ab2388452c nested-1=943ca2482b30 nested-2=d25acc72cc2c nested-3=cb04414a2328 nested-4=6376841ccec9 nested-5=ac2a546bb204 nested-6=63ed5ea3f4ce render-empty-1=4a1153ed6da8 render-empty-2=355bb0c2f129 render-empty-3=960a3e5a111b render-empty-4=0a69f689ed28 render-empty-5=911e31db6339 render-empty-6=5c70a6e0fd4b container-1=086c58713f31 container-2=d55b6255b9cd container-3=de685697ccf3 container-4=3d3335755125 container-5=6d6ca2b5e992 container-6=41d966d589cb container-7=d21de8f097ba keys-1=8a0e89ba8f32 keys-2=ddfe098f358b keys-3=003bf5922335 keys-4=72e75be246d1 keys-5=19bb3c71b186 keys-6=32fb75708796 get-config-1=c40e33313410 get-config-2=96dd415b62ad get-config-3=a23cd2a4424b get-config-4=9d9af0d7890b get-config-5=e16f5a2c40ce get-config-6=052f7be5456d static-1=0324e888d3aa static-2=9193b35f0c0a static-3=7c5ae92cb5fd static-4=f369938e543c static-5=98df8e51b6f3 static-6=c644805c1c4b fields-1=f77e832bbd64 fields-2=089fdea73d7b fields-3=c9701b5cb770 fields-4=6287bc50c251 fields-5=3fa9ad4149c2 fields-6=401ec15f0882 p-locale-1=d271bc2060fe p-locale-2=d27a5a836a74 p-locale-3=3249040369da p-direction-1=a35e74d6e71f p-direction-2=c9226cd7d4bb p-direction-3=fc9b87907aac p-componentSize-1=3c46bf7febed p-componentSize-2=aea24cddaa5a p-componentSize-3=e30115ab43c8 p-componentDisabled-1=c75d78aede04 p-componentDisabled-2=1a4f03b89c87 p-componentDisabled-3=d04729d4adbc p-theme-1=76a650b4227d p-theme-2=72c45453c067 p-theme-3=04ea180a10b8 p-container-1=2294b4886d40 p-container-2=271174e30eb1 p-container-3=febc382d9407 p-renderEmpty-1=24a9347a0e16 p-renderEmpty-2=e12c52492751 p-renderEmpty-3=c011d2e5dae3 p-virtual-1=4a4d10cd3356 p-virtual-2=05cbc27a14e9 p-virtual-3=a949b0205dfe p-popupMatchSelectWidth-1=cb0d59f5991c p-popupMatchSelectWidth-2=a8fc80b8c5c1 p-popupMatchSelectWidth-3=9dc4c293c1b3 p-variant-1=2353335f0ad0 p-variant-2=43bebdeef767 p-variant-3=aa7a57599dbb m-getConfig-1=8d75ab76ec58 m-getConfig-2=737d11688d70 m-getConfig-3=ba0d7bb89936 -->
