# Three views: Button, scenarios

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
| types-1 | typical | `types`, `type` (api), `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| types-2 | typical | `types`, `type` (api), `children` (api) | Use the example as it is meant | it does what it says | ok |
| types-3 | middle | `types` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| types-4 | edge [rtl] | `types`, `type` (api), `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| types-5 | edge [forced-colors, keyboard-only, tab-back] | `types` | Tab through the example in forced colors and back | every stop has an outline | ok |
| types-6 | edge [zoom-200, large-font] | `types` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| types-7 | edge [double-click, rapid] | `types` | Every button pressed twice at once | no error | ok |
| sizes-1 | typical | `sizes`, `size` (api) | Look at the example | every part in its place, nothing cut | ok |
| sizes-2 | typical | `sizes`, `size` (api) | Use the example as it is meant | it does what it says | ok |
| sizes-3 | middle | `sizes` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sizes-4 | edge [rtl] | `sizes`, `size` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| sizes-5 | edge [forced-colors, keyboard-only, tab-back] | `sizes` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sizes-6 | edge [zoom-200, large-font] | `sizes` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sizes-7 | edge [double-click, rapid] | `sizes` | Every button pressed twice at once | no error | ok |
| shape-1 | typical | `shape`, `shape` (api), `icon` (api) | Look at the example | every part in its place, nothing cut | ok |
| shape-2 | typical | `shape`, `shape` (api), `icon` (api) | Use the example as it is meant | it does what it says | ok |
| shape-3 | middle | `shape` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| shape-4 | edge [rtl] | `shape`, `shape` (api), `icon` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| shape-5 | edge [forced-colors, keyboard-only, tab-back] | `shape` | Tab through the example in forced colors and back | every stop has an outline | ok |
| shape-6 | edge [zoom-200, large-font] | `shape` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| shape-7 | edge [double-click, rapid] | `shape` | Every button pressed twice at once | no error | ok |
| icons-1 | typical | `icons`, `icon` (api), `iconPlacement` (api) | Look at the example | every part in its place, nothing cut | ok |
| icons-2 | typical | `icons`, `icon` (api), `iconPlacement` (api) | Use the example as it is meant | it does what it says | ok |
| icons-3 | middle | `icons` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| icons-4 | edge [rtl] | `icons`, `icon` (api), `iconPlacement` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| icons-5 | edge [forced-colors, keyboard-only, tab-back] | `icons` | Tab through the example in forced colors and back | every stop has an outline | ok |
| icons-6 | edge [zoom-200, large-font] | `icons` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| icons-7 | edge [double-click, rapid] | `icons` | Every button pressed twice at once | no error | ok |
| danger-1 | typical | `danger`, `danger` (api) | Look at the example | every part in its place, nothing cut | ok |
| danger-2 | typical | `danger`, `danger` (api) | Use the example as it is meant | it does what it says | ok |
| danger-3 | middle | `danger` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| danger-4 | edge [rtl] | `danger`, `danger` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| danger-5 | edge [forced-colors, keyboard-only, tab-back] | `danger` | Tab through the example in forced colors and back | every stop has an outline | ok |
| danger-6 | edge [zoom-200, large-font] | `danger` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| danger-7 | edge [double-click, rapid] | `danger` | Every button pressed twice at once | no error | ok |
| ghost-1 | typical | `ghost`, `ghost` (api) | Look at the example | every part in its place, nothing cut | ok |
| ghost-2 | typical | `ghost`, `ghost` (api) | Use the example as it is meant | it does what it says | ok |
| ghost-3 | middle | `ghost` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| ghost-4 | edge [rtl] | `ghost`, `ghost` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| ghost-5 | edge [forced-colors, keyboard-only, tab-back] | `ghost` | Tab through the example in forced colors and back | every stop has an outline | ok |
| ghost-6 | edge [zoom-200, large-font] | `ghost` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| ghost-7 | edge [double-click, rapid] | `ghost` | Every button pressed twice at once | no error | ok |
| loading-1 | typical | `loading`, `loading` (api) | Look at the example | every part in its place, nothing cut | ok |
| loading-2 | typical | `loading`, `loading` (api) | Use the example as it is meant | it does what it says | ok |
| loading-3 | middle | `loading` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| loading-4 | edge [rtl] | `loading`, `loading` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| loading-5 | edge [forced-colors, keyboard-only, tab-back] | `loading` | Tab through the example in forced colors and back | every stop has an outline | ok |
| loading-6 | edge [zoom-200, large-font] | `loading` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| loading-7 | edge [double-click, rapid] | `loading` | Every button pressed twice at once | no error | ok |
| disabled-1 | typical | `disabled`, `disabled` (api), `href` (api) | Look at the example | every part in its place, nothing cut | ok |
| disabled-2 | typical | `disabled`, `disabled` (api), `href` (api) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api), `href` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-7 | edge [double-click, rapid] | `disabled` | Every button pressed twice at once | no error | ok |
| link-1 | typical | `link`, `href` (api), `target / rel / download` (api) | Look at the example | every part in its place, nothing cut | ok |
| link-2 | typical | `link`, `href` (api), `target / rel / download` (api) | Use the example as it is meant | it does what it says | ok |
| link-3 | middle | `link` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| link-4 | edge [rtl] | `link`, `href` (api), `target / rel / download` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| link-5 | edge [forced-colors, keyboard-only, tab-back] | `link` | Tab through the example in forced colors and back | every stop has an outline | ok |
| link-6 | edge [zoom-200, large-font] | `link` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| link-7 | edge [double-click, rapid] | `link` | Every button pressed twice at once | no error | ok |
| block-1 | typical | `block`, `block` (api) | Look at the example | every part in its place, nothing cut | ok |
| block-2 | typical | `block`, `block` (api) | Use the example as it is meant | it does what it says | ok |
| block-3 | middle | `block` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| block-4 | edge [rtl] | `block`, `block` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| block-5 | edge [forced-colors, keyboard-only, tab-back] | `block` | Tab through the example in forced colors and back | every stop has an outline | ok |
| block-6 | edge [zoom-200, large-font] | `block` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| block-7 | edge [double-click, rapid] | `block` | Every button pressed twice at once | no error | ok |
| native-1 | typical | `native`, `htmlType` (api), `form / name / value` (api), `target / rel / download` (api) | Look at the example | every part in its place, nothing cut | ok |
| native-2 | typical | `native`, `htmlType` (api), `form / name / value` (api), `target / rel / download` (api) | Use the example as it is meant | it does what it says | ok |
| native-3 | middle | `native` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| native-4 | edge [rtl] | `native`, `htmlType` (api), `form / name / value` (api), `target / rel / download` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| native-5 | edge [forced-colors, keyboard-only, tab-back] | `native` | Tab through the example in forced colors and back | every stop has an outline | ok |
| native-6 | edge [zoom-200, large-font] | `native` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| native-7 | edge [double-click, rapid] | `native` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `types` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| v-type | edge [wrong-value, empty] | `type` (api) | The values `'x'`, `''`, `undefined`, `'primary'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-type-live | edge [live-change, rapid] | `type` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size | edge [wrong-value, empty] | `size` (api) | The values `'x'`, `''`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-live | edge [live-change, rapid] | `size` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-shape | edge [wrong-value, long-text] | `shape` (api) | The values `'x'`, `'round'`, `'circle'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-shape-live | edge [live-change, rapid] | `shape` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-loading | edge [zero, negative, huge, wrong-value, no-items] | `loading` (api) | A delay of 0, -5, 1000000 and not a number; an empty icon | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-loading-live | edge [live-change, rapid] | `loading` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-danger | edge [disabled-mix] | `danger` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-danger-live | edge [live-change, rapid] | `danger` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-ghost | edge [wrong-value] | `ghost` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-ghost-live | edge [live-change, rapid] | `ghost` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-block | edge [long-text] | `block` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-block-live | edge [live-change, rapid] | `block` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-href | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `href` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-href-live | edge [live-change, rapid] | `href` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-htmltype | edge [wrong-value, empty] | `htmlType` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-htmltype-live | edge [live-change, rapid] | `htmlType` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-icon | edge [long-item, no-items] | `icon` (api) | The values `none`, `big`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-icon-live | edge [live-change, rapid] | `icon` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-iconplacement | edge [wrong-value, long-text] | `iconPlacement` (api) | The values `'x'`, `'end'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-iconplacement-live | edge [live-change, rapid] | `iconPlacement` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `children` (api) | No text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | cut by an ellipsis inside the place | ok |
| v-children-many | edge [many-items, long-item] | `children` (api) | Twelve buttons in a row, a picture inside | they wrap | ok |
| v-children-live | edge [live-change, rapid] | `children` (api) | From two letters to a sentence | cut by an ellipsis | ok |
| v-class | edge [empty, only-spaces] | `class` (api) | An empty class, spaces | the usual look | ok |

<!-- three-views runs: types-1=b5ffe7321373 types-2=2db7442df3c0 types-3=ecf5a7b7b22c types-4=12f9929648e1 types-5=59ab98402db3 types-6=14d8fd6c3d75 types-7=9c95dacf71e4 sizes-1=0976ee152d34 sizes-2=cf6763d205af sizes-3=14955b71229e sizes-4=005adf86af40 sizes-5=7030a7dadea7 sizes-6=59285f3a339e sizes-7=c60a15c53034 shape-1=6ad6e5e8bc95 shape-2=e0563b7fa950 shape-3=ddf9f0537623 shape-4=a09a693f73d9 shape-5=80b67698ddf2 shape-6=1a2d1c53680d shape-7=964ce7200474 icons-1=4847dcbd89bd icons-2=c6af1acafb37 icons-3=ec6732b4cb55 icons-4=fcee599d1259 icons-5=3102972989d8 icons-6=851f2865b116 icons-7=60d3d3506380 danger-1=a5a4a0875405 danger-2=99a38d101a1d danger-3=a9270bdb2f58 danger-4=8c70f10caeae danger-5=fc8dd9bdb9b4 danger-6=ba8321d8544e danger-7=50c03bfeffd7 ghost-1=faab2522a4f3 ghost-2=6cb5199a3796 ghost-3=c5208159323a ghost-4=09350c57560f ghost-5=78c1564fa93c ghost-6=570eed780348 ghost-7=b0ad59f24f95 loading-1=f453f762ab7b loading-2=552c36b47ed0 loading-3=68d4ce80f85a loading-4=bc0b7dea6773 loading-5=3069e675754c loading-6=a4e3b039508b loading-7=74e68fb0bd4f disabled-1=45697628038f disabled-2=90dac3d33a20 disabled-3=6267d20dd867 disabled-4=2b0f80e92a37 disabled-5=272daa71bb6b disabled-6=bab252327241 disabled-7=afd0a6a3771c link-1=04fd8b57124b link-2=4cc787d25c95 link-3=6724a2a8f44b link-4=e6ddba8321dc link-5=f3e2c20e63ba link-6=af31b674e03c link-7=acad4c431429 block-1=5d365d4ec057 block-2=57aafaa84940 block-3=849f705aec22 block-4=99b7334c0aaf block-5=5f77bd6aedd8 block-6=185fcfcdedd9 block-7=d3c4901efd68 native-1=c502b9e9fbec native-2=8b3c7a20ac28 native-3=077f965bb8d2 native-4=94ac0735da65 native-5=4b4945f66f88 native-6=d9f781a9172e native-7=f1948f5e1d38 places=a9df1683830f v-type=15d35cfad042 v-type-live=c44de9676f60 v-size=e4a1ac08da95 v-size-live=44b993ebb2d0 v-shape=116be8447ead v-shape-live=51c353d03a7c v-disabled=2ebfc5df3e87 v-disabled-live=365c1466597b v-loading=9dcfd39d8063 v-loading-live=2075835a2e0f v-danger=4084b91b7e49 v-danger-live=167d9059cdbf v-ghost=4a5584faacf7 v-ghost-live=861d30e0bf5e v-block=a70304c01343 v-block-live=247006669094 v-href=63b1d663661d v-href-live=a57acd4fbac3 v-htmltype=81d1da3a5735 v-htmltype-live=79d9007c6fc1 v-icon=a8760c9e88c2 v-icon-live=96603914f611 v-iconplacement=fd3074f2f816 v-iconplacement-live=4ddf5ef8eb1e v-children=da8d562808d1 v-children-many=c3685c0de1ff v-children-live=fedabcb6f16a v-class=397052c24044 -->
