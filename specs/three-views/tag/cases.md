# Three views: Tag, scenarios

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
| basic-1 | typical | `basic`, `children` (api), `closable` (api), `href` (api), `target` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `children` (api), `closable` (api), `href` (api), `target` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `children` (api), `closable` (api), `href` (api), `target` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| colorful-1 | typical | `colorful`, `color` (api), `variant` (api) | Look at the example | every part in its place, nothing cut | ok |
| colorful-2 | typical | `colorful`, `color` (api), `variant` (api) | Use the example as it is meant | it does what it says | ok |
| colorful-3 | middle | `colorful` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| colorful-4 | edge [rtl] | `colorful`, `color` (api), `variant` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| colorful-5 | edge [forced-colors, keyboard-only, tab-back] | `colorful` | Tab through the example in forced colors and back | every stop has an outline | ok |
| colorful-6 | edge [zoom-200, large-font] | `colorful` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| colorful-7 | edge [double-click, rapid] | `colorful` | Every button pressed twice at once | no error | ok |
| status-1 | typical | `status`, `color` (api), `icon` (api), `variant` (api) | Look at the example | every part in its place, nothing cut | ok |
| status-2 | typical | `status`, `color` (api), `icon` (api), `variant` (api) | Use the example as it is meant | it does what it says | ok |
| status-3 | middle | `status` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| status-4 | edge [rtl] | `status`, `color` (api), `icon` (api), `variant` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| status-5 | edge [forced-colors, keyboard-only, tab-back] | `status` | Tab through the example in forced colors and back | every stop has an outline | ok |
| status-6 | edge [zoom-200, large-font] | `status` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| status-7 | edge [double-click, rapid] | `status` | Every button pressed twice at once | no error | ok |
| add-remove-1 | typical | `add-remove`, `closable` (api) | Look at the example | every part in its place, nothing cut | ok |
| add-remove-2 | typical | `add-remove`, `closable` (api) | Use the example as it is meant | it does what it says | ok |
| add-remove-3 | middle | `add-remove` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| add-remove-4 | edge [rtl] | `add-remove`, `closable` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| add-remove-5 | edge [forced-colors, keyboard-only, tab-back] | `add-remove` | Tab through the example in forced colors and back | every stop has an outline | ok |
| add-remove-6 | edge [zoom-200, large-font] | `add-remove` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| add-remove-7 | edge [double-click, rapid] | `add-remove` | Every button pressed twice at once | no error | ok |
| checkable-1 | typical | `checkable`, `checked` (checkable), `icon` (checkable), `children` (checkable) | Look at the example | every part in its place, nothing cut | ok |
| checkable-2 | typical | `checkable`, `checked` (checkable), `icon` (checkable), `children` (checkable) | Use the example as it is meant | it does what it says | ok |
| checkable-3 | middle | `checkable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| checkable-4 | edge [rtl] | `checkable`, `checked` (checkable), `icon` (checkable), `children` (checkable) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| checkable-5 | edge [forced-colors, keyboard-only, tab-back] | `checkable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| checkable-6 | edge [zoom-200, large-font] | `checkable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| checkable-7 | edge [double-click, rapid] | `checkable` | Every button pressed twice at once | no error | ok |
| group-1 | typical | `group`, `options` (group), `value` (group), `multiple` (group), `disabled` (group) | Look at the example | every part in its place, nothing cut | ok |
| group-2 | typical | `group`, `options` (group), `value` (group), `multiple` (group), `disabled` (group) | Use the example as it is meant | it does what it says | ok |
| group-3 | middle | `group` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| group-4 | edge [rtl] | `group`, `options` (group), `value` (group), `multiple` (group), `disabled` (group) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| group-5 | edge [forced-colors, keyboard-only, tab-back] | `group` | Tab through the example in forced colors and back | every stop has an outline | ok |
| group-6 | edge [zoom-200, large-font] | `group` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| group-7 | edge [double-click, rapid] | `group` | Every button pressed twice at once | no error | ok |
| icon-1 | typical | `icon`, `icon` (api), `closeIcon` (api), `closable` (api) | Look at the example | every part in its place, nothing cut | ok |
| icon-2 | typical | `icon`, `icon` (api), `closeIcon` (api), `closable` (api) | Use the example as it is meant | it does what it says | ok |
| icon-3 | middle | `icon` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| icon-4 | edge [rtl] | `icon`, `icon` (api), `closeIcon` (api), `closable` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| icon-5 | edge [forced-colors, keyboard-only, tab-back] | `icon` | Tab through the example in forced colors and back | every stop has an outline | ok |
| icon-6 | edge [zoom-200, large-font] | `icon` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| icon-7 | edge [double-click, rapid] | `icon` | Every button pressed twice at once | no error | ok |
| disabled-1 | typical | `disabled`, `disabled` (api), `disabled` (checkable) | Look at the example | every part in its place, nothing cut | ok |
| disabled-2 | typical | `disabled`, `disabled` (api), `disabled` (checkable) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api), `disabled` (checkable) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-7 | edge [double-click, rapid] | `disabled` | Every button pressed twice at once | no error | ok |
| long-1 | typical | `long`, `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| long-2 | typical | `long`, `children` (api) | Use the example as it is meant | it does what it says | ok |
| long-3 | middle | `long` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| long-4 | edge [rtl] | `long`, `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| long-5 | edge [forced-colors, keyboard-only, tab-back] | `long` | Tab through the example in forced colors and back | every stop has an outline | ok |
| long-6 | edge [zoom-200, large-font] | `long` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| long-7 | edge [double-click, rapid] | `long` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| places-checkable | edge [long-item, long-text] | `checkable` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| rest | typical | `style` (api), `class` (api), `style` (checkable), `class` (checkable), `classNames` (group), `styles` (group), `style` (group), `class` (group) | The properties that no example shows | each does what it says | ok |
| v-color | edge [wrong-value, empty, transparent, current-color] | `color` (api) | A word that is no color, an empty text, transparent, currentColor, white, black, in every variant | every text can be read | ok |
| v-color-live | edge [live-change, rapid] | `color` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-variant | edge [wrong-value, empty] | `variant` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-variant-live | edge [live-change, rapid] | `variant` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-icon | edge [long-item, no-items] | `icon` (api) | The values `none`, `big` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-icon-live | edge [live-change, rapid] | `icon` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-closable | edge [long-text, wrong-value, disabled-mix] | `closable` (api) | The values `{}`, `{ closeIcon: none }`, `{ disabled: true }`, `{ 'aria-label': '' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-closable-live | edge [live-change, rapid] | `closable` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-closeicon | edge [long-item, no-items] | `closeIcon` (api) | The values `none`, `big`, `null`, `false`, `true` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-closeicon-live | edge [live-change, rapid] | `closeIcon` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-href | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `href` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-href-live | edge [live-change, rapid] | `href` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-target | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `target` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-target-live | edge [live-change, rapid] | `target` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `children` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | cut by an ellipsis | ok |
| v-children-live | edge [live-change, long-item] | `children` (api) | A picture of 100 px; a text that grows | no error | ok |
| v-checkable-checked | edge [wrong-value] | `checked` (checkable) | The values `null`, `'x'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checkable-checked-live | edge [live-change, rapid] | `checked` (checkable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-checkable-icon | edge [long-item, no-items] | `icon` (checkable) | The values `none`, `big` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checkable-icon-live | edge [live-change, rapid] | `icon` (checkable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-checkable-disabled | edge [disabled-mix] | `disabled` (checkable) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checkable-disabled-live | edge [live-change, rapid] | `disabled` (checkable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-checkable-children | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `children` (checkable) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | cut by an ellipsis | ok |
| v-checkable-children-live | edge [live-change, long-item] | `children` (checkable) | A picture; a text that grows | no error | ok |
| v-group-options | edge [no-items, one-item, many-items, long-text, no-spaces, empty, only-spaces, rtl] | `options` (group) | None, one, sixty, long, a word of 90 letters, an empty one, spaces, Hebrew | they wrap | ok |
| v-group-options-live | edge [live-change, rapid] | `options` (group) | A chosen option goes and comes back | no error | ok |
| v-group-value | edge [wrong-value, zero, negative, huge, empty, only-spaces, long-text, rtl] | `value` (group) | The values `'nope'`, `null`, `['Apple']`, `'Apple'`, `0`, `-1`, `1000000`, `''`, `'  '`, `LONG`, `'טקסט בעברית'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-value-live | edge [live-change, rapid] | `value` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-multiple | edge [wrong-value] | `multiple` (group) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-multiple-live | edge [live-change, rapid] | `multiple` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-disabled | edge [disabled-mix] | `disabled` (group) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-disabled-live | edge [live-change, rapid] | `disabled` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ content: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-classnames | edge [empty, wrong-value] | `classNames` (group) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-classnames-live | edge [live-change, rapid] | `classNames` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-styles | edge [large-font, wrong-value] | `styles` (group) | The values `{ item: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-styles-live | edge [live-change, rapid] | `styles` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-checkable-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (checkable) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checkable-style-live | edge [live-change, rapid] | `style` (checkable) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-group-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (group) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-group-style-live | edge [live-change, rapid] | `style` (group) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=3968d75e0839 basic-2=a18b58fdc12b basic-3=ce9661b98dd6 basic-4=07023b5c07c5 basic-5=ac83912e9e48 basic-6=77a19a81cacf basic-7=f06d2420c6b3 colorful-1=3fc51e86352d colorful-2=a76b6cc1d22c colorful-3=a380feed70d8 colorful-4=9fe7466a6d32 colorful-5=17708b8e1a28 colorful-6=4816bb72918c colorful-7=e3969bfcd372 status-1=47f6f15a50b4 status-2=4d6cab88916f status-3=8d2c2030dde5 status-4=528ed7354df3 status-5=8b0af692b96c status-6=3161012a0625 status-7=bf3ebd220343 add-remove-1=34a2404fb715 add-remove-2=c99e2499e851 add-remove-3=c4d0364a523f add-remove-4=45dc80e4978e add-remove-5=0eb974f269c5 add-remove-6=d4ec931ffacb add-remove-7=24d59dbc1239 checkable-1=b86953d6a8f4 checkable-2=616fd2e73832 checkable-3=b702afa4819a checkable-4=35757b51113a checkable-5=549a0c5ac0a8 checkable-6=ca456d3093b7 checkable-7=c41de3d5d4ca group-1=bd9ec5c954b6 group-2=6c3bfcb29aaa group-3=7b16e3b019db group-4=a4ae3cc9f684 group-5=8332429ee833 group-6=57e2922a82d6 group-7=a44321abd375 icon-1=f19ce406a786 icon-2=9b33a257aeb5 icon-3=fecc8b20000a icon-4=e35b5b37bacc icon-5=1b75aad8486d icon-6=9b3bb0e2eb97 icon-7=25ec4f0fb65a disabled-1=f35c9a0a2bf9 disabled-2=eabf9d28f916 disabled-3=3670a2418770 disabled-4=cf8a968215af disabled-5=6ed8a728c51a disabled-6=1844c6c511b5 disabled-7=9ef7e3023958 long-1=87e457ee2acf long-2=c9ab0c074209 long-3=ad02a65338ff long-4=b2ee83227eee long-5=7cc5d898404e long-6=4328285a7096 long-7=c1031f4e8247 semantic-1=5c8f232e07b2 semantic-2=6dd2014b6610 semantic-3=dc1fe5d3dad9 semantic-4=d73a98a41253 semantic-5=01151c5bf3bd semantic-6=c401d51b925f semantic-7=15f940552e9e places=7ba47e76c3cc places-checkable=a6884118875b rest=780f70fc75e4 v-color=27123145de36 v-color-live=85fd01f72186 v-variant=7cfca72612dd v-variant-live=4c4f36fff6d3 v-icon=f06f7b5a61a1 v-icon-live=44ac00cb5410 v-closable=b0e65e801731 v-closable-live=ab80c7377ba9 v-closeicon=27779e53b3aa v-closeicon-live=6ff8c3947fb9 v-disabled=6f6635671904 v-disabled-live=a8a128f7282e v-href=b3c375e3dfdc v-href-live=f1065e04702a v-target=b1394dd5507e v-target-live=8b2914ee8633 v-children=384dbe9a3968 v-children-live=c3097afbda35 v-checkable-checked=9a02f5b0d053 v-checkable-checked-live=6213efbe7307 v-checkable-icon=b5f6df8b0950 v-checkable-icon-live=45fa03c7d649 v-checkable-disabled=a797acf37cad v-checkable-disabled-live=279732b8b224 v-checkable-children=3df009d6447f v-checkable-children-live=fe22848f7eb2 v-group-options=3babef977482 v-group-options-live=ae55472f7b32 v-group-value=e4e1a3b776f7 v-group-value-live=50efc510ce56 v-group-multiple=e56b69b63b49 v-group-multiple-live=e4075910c42e v-group-disabled=e92595c7ea21 v-group-disabled-live=25000b0c6cdf v-classnames=967634920837 v-classnames-live=030904421ff2 v-styles=972b4a763454 v-styles-live=8b3e3e944ea0 v-group-classnames=9afd05d200d4 v-group-classnames-live=13834b26d31c v-group-styles=22af75a52a59 v-group-styles-live=01837dd646ae v-style=c861d8e7af40 v-style-live=4c1e88ccdfe0 v-checkable-style=4e0dbc803fbe v-checkable-style-live=d1ec20fd2410 v-group-style=038f2b340c32 v-group-style-live=7e51551fce33 -->
