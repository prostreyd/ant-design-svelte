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
| v-color | edge [wrong-value, empty, transparent, current-color] | `color` (api) | A word that is no color, an empty text, transparent, currentColor, a see-through white, white, black, in every variant | the first four keep the default look; the solid text is black or white, chosen as if the color had no transparency; on a light fill the text has the color that was given | ok |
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
| f-group-refuse | typical | `value` (group), `multiple` (group) | The application refuses a press: "at least one" in the first group, "two at most" in the second; then a press that it takes | first: Apple stays checked after its second press, then Pear alone; second: Orange stays unchecked beside Apple and Pear, then Pear and Orange after Apple is taken off; the screen and the application agree | ok | A7 (H1 F2 S1 R1) |
| f-group-hidden | typical | `options` (group), `value` (group), `multiple` (group) | News is checked, a search leaves Sport alone, Sport is checked, the search is cleared | the application holds Sport and News while News is hidden; then News and Sport are checked | ok | A7 (H1 F2 S1 R1) |
| f-group-repeat | edge [wrong-value] | `options` (group) | Apple stands in the options twice; the second one is pressed, then Pear | three tags: Apple, Pear, Apple; both Apples are checked together, the application holds Apple once, then Apple and Pear | ok | A16 (H1 F3 S2 R1) |
| f-list | typical | `closable` (api) | A, B, C in a list with a key, and in a list that calls `preventDefault()`; the first tag of each is closed | B and C are left in both, on the screen and in the application | ok | A7 (H1 F2 S1 R1) |
| f-ring | edge [keyboard-only] | `closable` (api) | The cross of a solid tag gets the focus from the keyboard, in seven colors | the ring is solid and has a contrast of 3:1 at least with the fill of the tag | ok | B4 (H2 F2 S2 R1) |
| f-forced-disabled | edge [forced-colors, disabled-mix] | `disabled` (checkable) | A disabled checked tag beside a disabled unchecked one, in forced colors | the checked one is filled with `GrayText` and its text is `Canvas`, the unchecked one is not filled | ok | B7 (H2 F3 S1 R1) |
| f-color-forms | typical | `color` (api), `variant` (api) | `oklch()`, `color-mix()`, `var()` and a color on the edge between black and white, solid and filled | on the solid fill the text is black or white with 4.5:1 at least; the filled one has the color at a tenth | ok | B4 (H2 F2 S2 R1) |
| f-color-theme | edge [live-change] | `color` (api) | A `var()` color, and the theme of the block around the tags changes there and back | the fill is #ffe58f with black text, then #1a1a6e with white text; the filled one has the same color at a tenth | ok | B4 (H2 F2 S2 R1) |
| f-fade | edge [live-change, mid-animation] | `color` (api) | The color of a solid tag changes, looked at in the middle of the change | the fill is between the two colors and the border is exactly the fill; at the end both are #ffe58f | ok | B10 (H3 F1 S1 R1) |
| f-color-words | edge [wrong-value] | `color` (api) | The words `inherit`, `initial`, `unset`, `revert`, `revert-layer`, in every variant | the same colors as a tag without `color` | ok | C1 (H2 F3 S2 R1) |
| f-ime | middle | `add-remove` | A word typed with an input method: Enter confirms it, the next Enter adds it | after the first Enter the tags are Unremovable, Tag 2, Tag 3; after the second one 你 is added and the field is empty | ok | B4 (H2 F2 S2 R1) |
| f-row | typical | `long`, `style` (api), `children` (api) | The tag with `min-width: 0` beside a word in a row that does not wrap | the word is whole, the text of the tag is cut, the cross of 10 px is inside the box, nothing is past its place | ok | B4 (H2 F2 S2 R1) |

<!-- three-views runs: basic-1=ce4c5f4ec7f6 basic-2=c7eb33f5f36f basic-3=58c9810f1230 basic-4=4f02f0baa1bc basic-5=8652482e1bd0 basic-6=d9a3e88eeff4 basic-7=410becd55e3c colorful-1=9ab7d1dae3ab colorful-2=f1bd04cc7b39 colorful-3=17046ea274d4 colorful-4=52fde4255081 colorful-5=749c6049abb6 colorful-6=3046a0385d5a colorful-7=510b9f2bb1c9 status-1=25004ea78a17 status-2=f64fb4285b93 status-3=c3191911ed0e status-4=545a86f697bc status-5=5b62a5bf483e status-6=547e2bad7356 status-7=6ba7202bb84a add-remove-1=d3ceb0f319e2 add-remove-2=1a02585a4b5a add-remove-3=b87137090a9a add-remove-4=a8e01e603588 add-remove-5=554e3113fb51 add-remove-6=e3916711dd89 add-remove-7=b67e51bce3a5 checkable-1=b61e61b9e645 checkable-2=229b2f2f3cf7 checkable-3=c116404147f2 checkable-4=2207ba848e20 checkable-5=ab0fd34ab068 checkable-6=0b64933674b9 checkable-7=53d31c3c673e group-1=5c03c250bd87 group-2=2343e8d2ec2d group-3=744b1882b411 group-4=88ab7a4a68ec group-5=54d304727e79 group-6=d409828d565e group-7=100be7ce687b icon-1=7fa7ecd752bd icon-2=4a3f44d5e1fe icon-3=1c5576c99436 icon-4=dc0ef7c93ab3 icon-5=f2456a66878c icon-6=e971b9e704c1 icon-7=0622035b4852 disabled-1=b19b0c129dc1 disabled-2=6be59ea039b9 disabled-3=0722e3627bd3 disabled-4=2f9562a0933f disabled-5=87709628c7bf disabled-6=bb7e08bc8189 disabled-7=1d03e62c37fc long-1=d7ead3faca2d long-2=d651a0cea2b7 long-3=565ce8c90e82 long-4=e77997c4d33e long-5=b8061befc6cf long-6=125cb7b71909 long-7=b525910d5fa5 semantic-1=32ba17290a62 semantic-2=4c36ec0cba1f semantic-3=9fdee96fde16 semantic-4=47e6938e53c9 semantic-5=6783b234100d semantic-6=d15ac94688c1 semantic-7=c753234a5f48 places=55690dc52fea places-checkable=4e8bb99ededf rest=0e6556858aae v-color=4f8edeb1cb86 v-color-live=79a4ed6a8bab v-variant=e148bcae83c7 v-variant-live=c862e8170fd9 v-icon=6dac546bfee2 v-icon-live=59363edc848d v-closable=fd6b8ce8c146 v-closable-live=fc57abb494dd v-closeicon=83def955f895 v-closeicon-live=e582f0970d65 v-disabled=1b26c5fa50f1 v-disabled-live=044ca33eab22 v-href=c98affcf763d v-href-live=7068783a8347 v-target=4db3224071cc v-target-live=3e895fa85251 v-children=839e667c7a1a v-children-live=b14b8b1037ee v-checkable-checked=958828bf36a1 v-checkable-checked-live=84a5e6ea7edd v-checkable-icon=e1a7612254ab v-checkable-icon-live=dc8e0110f276 v-checkable-disabled=beec3019f143 v-checkable-disabled-live=a09e3d2f959b v-checkable-children=78d02c994f82 v-checkable-children-live=a6eb5feb6ca3 v-group-options=43f063e81de8 v-group-options-live=e41446064cea v-group-value=f20d994402ea v-group-value-live=4232331f6b7e v-group-multiple=99696e26e37f v-group-multiple-live=339703f6ccf3 v-group-disabled=163db2584e38 v-group-disabled-live=1b9f3e2ff46f v-classnames=f7c89ac140fc v-classnames-live=e21e0f002f96 v-styles=89bb6c333d73 v-styles-live=a65ce451f0eb v-group-classnames=78e75c36ec09 v-group-classnames-live=ba7846785473 v-group-styles=de8c33e0d846 v-group-styles-live=4c3211d93db1 v-style=a4394111862d v-style-live=54f04b3592f0 v-checkable-style=50eeaa6eb704 v-checkable-style-live=41dee4c0859b v-group-style=51e31c429b55 v-group-style-live=914cef14872c f-required=95c409001486 f-group-refuse=5571ba88ae6b f-group-hidden=cc6f4278bb25 f-group-repeat=3c19acd6326c f-list=38aadf9a33c8 f-ring=b6104613b515 f-forced-disabled=089dbf25db3e f-color-forms=1313caf0c57c f-color-theme=9ba045e78ca4 f-fade=3a7ce735c04a f-color-words=e7c5eac04081 f-ime=e59814ab2d9c f-row=b2fe7611417b -->
