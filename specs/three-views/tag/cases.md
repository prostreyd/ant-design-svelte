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

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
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
| f-required | typical | `options` (group), `native attributes` (group) | A required group in a form: Send, then one is chosen | the description says "required" and then the message; the word is not seen, the message goes | ok | A22 (H2 F2 S1 R1) |

<!-- three-views runs: basic-1=b51292dd41e0 basic-2=f37362a54b2c basic-3=5e2ab4cbf53f basic-4=437324f099dc basic-5=65c1688ecc03 basic-6=d283786fe519 basic-7=2d3b32f254e1 colorful-1=3abc782b3393 colorful-2=40cd149497dc colorful-3=838e4d6301a1 colorful-4=6804b16d36ff colorful-5=d9b7dfe7e4f0 colorful-6=88f7c6d87d2c colorful-7=97227caf96f6 status-1=27ad219cd8fd status-2=1c19070cb77d status-3=9204138ac72d status-4=844451dd8df6 status-5=f40f74273f61 status-6=627dba84801a status-7=f60edf99f51f add-remove-1=6508a80f6fbf add-remove-2=6c3bb4a7971c add-remove-3=b6e0ef61af9e add-remove-4=adb7a58e73e3 add-remove-5=fe3a44df7199 add-remove-6=1dd28641c2ce add-remove-7=a1b9ad48a714 checkable-1=c7fcf5e3f5af checkable-2=5198eac8d784 checkable-3=5d9803297be7 checkable-4=cadd317fa33e checkable-5=9849310155d3 checkable-6=3c082437a8af checkable-7=c3fa78946682 group-1=a60c298f7dfa group-2=faf02b4af33f group-3=e565d55fb0dc group-4=0ee02713ce1d group-5=e80e83155d80 group-6=aa42d8f2729a group-7=bfc4cab6b47d icon-1=46c8eb7b3067 icon-2=9550e385ac66 icon-3=b16380ef0296 icon-4=77cdc9d0c149 icon-5=ada542c7c36a icon-6=9fe23d53d891 icon-7=5fa5e45f99db disabled-1=2a86173480c5 disabled-2=1d1ea91965a7 disabled-3=49eca75380f8 disabled-4=8f73c4f6eff3 disabled-5=ef2a2f7efc5a disabled-6=78e0605c5fd6 disabled-7=0042b638a16c long-1=920239df6320 long-2=7617aaaec93d long-3=c676c693fc1e long-4=7f9779a1c252 long-5=029a985a2ee3 long-6=64fc35b633e8 long-7=4978823a7b5b semantic-1=753362f0ffb2 semantic-2=4c73212ae851 semantic-3=66be426fd3ec semantic-4=e7c2d0ac51ab semantic-5=980b4b067571 semantic-6=de3c316897a7 semantic-7=55ec80ec67e1 places=f456202e84cb places-checkable=037871a4f46f rest=78ac8ae9e940 v-color=8ead785f3af8 v-color-live=049112a0250a v-variant=e7dae44b2e19 v-variant-live=7d67759c2fc7 v-icon=1380f811e0c6 v-icon-live=84f498bcbf31 v-closable=ea5ac2c906aa v-closable-live=feccd09c791a v-closeicon=59e6d81c31d8 v-closeicon-live=5d55777be69d v-disabled=f3bf6c0eaf46 v-disabled-live=6fbe59311bf7 v-href=69533b5a3520 v-href-live=3e0cdfb997e9 v-target=392bdc94bf71 v-target-live=0de0e466f68d v-children=34072a2d3953 v-children-live=240ad8f3945e v-checkable-checked=079d5ca69bc7 v-checkable-checked-live=ab67a773e662 v-checkable-icon=2bf951e917b7 v-checkable-icon-live=ed9e6f02a731 v-checkable-disabled=451d249782e1 v-checkable-disabled-live=bd697954011c v-checkable-children=40997429ef25 v-checkable-children-live=c102da7c2df2 v-group-options=43f614b9b2d8 v-group-options-live=8e2746ce5792 v-group-value=ecdecbeb8b50 v-group-value-live=af52c61645ab v-group-multiple=30c153bb90a6 v-group-multiple-live=f587ac25408f v-group-disabled=0aef26c31cee v-group-disabled-live=c374f396cbcd v-classnames=da3762ce4424 v-classnames-live=a43e44dc6b73 v-styles=c5ef7efec9e9 v-styles-live=437c1f71e1c2 v-group-classnames=0e18ac41765f v-group-classnames-live=1a223e75e4a3 v-group-styles=63a5462a96c3 v-group-styles-live=ac14f77d2185 v-style=81308e1f35c2 v-style-live=4daa1cb80f98 v-checkable-style=5d68cdf6422e v-checkable-style-live=8be02453e2ee v-group-style=3d06d491c750 v-group-style-live=373d3852dc00 f-required=e7983e0dc778 -->
