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
| colors-1 | typical | `colors`, `color` (api), `variant` (api) | Look at the example | every part in its place, nothing cut | ok |
| colors-2 | typical | `colors`, `color` (api), `variant` (api) | Use the example as it is meant | it does what it says | ok |
| colors-3 | middle | `colors` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| colors-4 | edge [rtl] | `colors`, `color` (api), `variant` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| colors-5 | edge [forced-colors, keyboard-only, tab-back] | `colors` | Tab through the example in forced colors and back | every stop has an outline | ok |
| colors-6 | edge [zoom-200, large-font] | `colors` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| colors-7 | edge [double-click, rapid] | `colors` | Every button pressed twice at once | no error | ok |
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
| loading-2 | typical | `loading`, `loading` (api) | Use the example as it is meant | the first two load; the one with an icon keeps its size | ok |
| loading-3 | middle | `loading` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| loading-4 | edge [rtl] | `loading`, `loading` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| loading-5 | edge [forced-colors, keyboard-only, tab-back] | `loading` | Tab through the example in forced colors and back | every stop has an outline | ok |
| loading-6 | edge [zoom-200, large-font] | `loading` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| loading-7 | edge [double-click, rapid] | `loading` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| text-color-1 | typical | `text-color`, `style` (api) | Look at the example | every part in its place, nothing cut | ok |
| text-color-2 | typical | `text-color`, `style` (api) | Use the example as it is meant | it does what it says | ok |
| text-color-3 | middle | `text-color` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| text-color-4 | edge [rtl] | `text-color`, `style` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| text-color-5 | edge [forced-colors, keyboard-only, tab-back] | `text-color` | Tab through the example in forced colors and back | every stop has an outline | ok |
| text-color-6 | edge [zoom-200, large-font] | `text-color` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| text-color-7 | edge [double-click, rapid] | `text-color` | Every button pressed twice at once | no error | ok |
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
| m-typical | typical | `focus` (method), `blur` (method) | Focus by the method, then blur, for the button and the link | the outline comes and goes | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | Called for a disabled button | nothing is focused, no error | ok |
| m-focus-rapid | edge [rapid] | `focus` (method) | Ten calls in a row | the last call holds, no error | ok |
| m-blur-disabled | edge [disabled-mix] | `blur` (method) | Called for a disabled button | nothing is focused, no error | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | Ten calls in a row | the last call holds, no error | ok |
| places | edge [long-item, long-text] | `types` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| v-type | edge [wrong-value, empty] | `type` (api) | The values `'x'`, `''`, `undefined`, `'primary'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-type-live | edge [live-change, rapid] | `type` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-color | edge [wrong-value, empty] | `color` (api) | The values `'x'`, `''`, `undefined`, `'yellow'`, `'default'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-color-live | edge [live-change, rapid] | `color` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-variant | edge [wrong-value, empty, disabled-mix] | `variant` (api) | The values `'x'`, `''`, `undefined`, `'solid'`, `'filled'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-variant-live | edge [live-change, rapid] | `variant` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size | edge [wrong-value, empty] | `size` (api) | The values `'x'`, `''`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-live | edge [live-change, rapid] | `size` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-shape | edge [wrong-value, long-text] | `shape` (api) | The values `'x'`, `'round'`, `'circle'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-shape-live | edge [live-change, rapid] | `shape` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-loading | edge [zero, negative, huge, wrong-value, no-items] | `loading` (api) | A delay of 0, -5, 1000000 and not a number; an empty icon and a big one | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-loading-live | edge [live-change, rapid] | `loading` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-loading-icons | edge [live-change, long-item] | `loading` (api) | Every size with an icon, starting to load | no width changes | ok |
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
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ content: { 'font-size': '28px' } }`, `{ root: { height: 'auto', 'white-space': 'normal' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, wrong-value] | `style` (api) | An empty style, a style that says nothing, a color | the usual look, then the color | ok |
| v-class | edge [empty, only-spaces] | `class` (api) | An empty class, spaces | the usual look | ok |

<!-- three-views runs: types-1=739cf23a6a2e types-2=24bf5a0e9823 types-3=be3536ded4dc types-4=e36f11d069ec types-5=534e5d80e40c types-6=fe66b4059eba types-7=0c6e06d74a1a colors-1=b2d5c00959c6 colors-2=4185a2914f5c colors-3=6d887031956c colors-4=7a151710d476 colors-5=51922ed677cb colors-6=f6caad2504d4 colors-7=cfb70ec6f785 sizes-1=7df1896ee93a sizes-2=7a15e574c99f sizes-3=ad7214d1e7b8 sizes-4=903d621a2477 sizes-5=e32109ea8aae sizes-6=e9eaa6f9ab9b sizes-7=71108af0ccbe shape-1=af57834d90e4 shape-2=b88d609f17c5 shape-3=720c6b001eab shape-4=8aa1d5b377f4 shape-5=9f74f4fbc444 shape-6=e342b3349463 shape-7=b6fb13435484 icons-1=b4976fb2be2f icons-2=610e20a7f167 icons-3=4e8e4ba1f8d6 icons-4=5cbd4de00f4c icons-5=ab895f33baf7 icons-6=d3effe23213e icons-7=7e158a96154f danger-1=d49d22058f31 danger-2=0a25dbb2079b danger-3=001709c6e7e5 danger-4=9f8bd6c787cf danger-5=2957f47163d1 danger-6=934616c65238 danger-7=71d9e686d7b2 ghost-1=0c31038a6258 ghost-2=46f0a52ae524 ghost-3=3e3c8fd4c801 ghost-4=ab5afc6c6ac0 ghost-5=736d82d75bbf ghost-6=effd92a560a2 ghost-7=482c5459eeaf loading-1=8da5033afe0a loading-2=8dd85f1d51db loading-3=c32ec55d84ba loading-4=9a4e09cd4573 loading-5=1aee39804189 loading-6=16be6a08387a loading-7=b52ffcf08471 semantic-1=8bdbe6054c0c semantic-2=f4c0e3fce534 semantic-3=441758ad669a semantic-4=618de7568dd9 semantic-5=56295962f99d semantic-6=6a77ee08264f semantic-7=7bd8c98765cd text-color-1=1bc7be3825e4 text-color-2=d5bba8f9e29e text-color-3=44df72953ad9 text-color-4=7301ccb0cbc0 text-color-5=354c194d05be text-color-6=5aabf9a96a0e text-color-7=cf4279763e7b disabled-1=e8bd40d13934 disabled-2=b57d06ad5fe4 disabled-3=1efc954edff3 disabled-4=99f9014b8efa disabled-5=f370dbd16dc0 disabled-6=077c662c1098 disabled-7=255bb2597680 link-1=b7faef7607d0 link-2=43d56e732365 link-3=091f8875ee80 link-4=05d9686d0e89 link-5=4c21bb02d99a link-6=4f3ee9a0e04e link-7=4320bd37a0a1 block-1=31abd3cbc846 block-2=99d75f3174fe block-3=44d1a74a0983 block-4=6a653d7caa65 block-5=0a1bc8be30b4 block-6=fe5a9e338a4e block-7=e55edde8879e native-1=fe81a088a98b native-2=ad81961dd35b native-3=1419840c981f native-4=6dc2edb5298d native-5=78cdc9403629 native-6=97b9d5400b0b native-7=b6dc23d8b7ca m-typical=31aaaa4f34d2 m-focus-disabled=c11c97220ca6 m-focus-rapid=3bd184806839 m-blur-disabled=bd88c27f92a9 m-blur-rapid=2051f1d39b21 places=0664ac93dfc6 v-type=d737dce6d422 v-type-live=4a2860d75f2a v-color=f6d109a31d8f v-color-live=6a6387a9168f v-variant=0dc3a9bdbbcc v-variant-live=c1dc7d533930 v-size=16b928439de8 v-size-live=a5fa49fd606d v-shape=5232468923e5 v-shape-live=c253fe2d755f v-disabled=9f7aa04e72ce v-disabled-live=4a2be7c32300 v-loading=455ce35d175e v-loading-live=8745fbd5a376 v-loading-icons=4a1700d866e0 v-danger=d6c994284b67 v-danger-live=d05bdafa600e v-ghost=7c0e6697be14 v-ghost-live=3d9ea2c628e1 v-block=f40a3001f54b v-block-live=75162e50e8fc v-href=5b476fe0ed5e v-href-live=5bd9a515e543 v-htmltype=5ec1e47cd47a v-htmltype-live=aad0fed3d952 v-icon=ba05a9bd56fa v-icon-live=e66f4d7bcbe9 v-iconplacement=6a8c2f083fb2 v-iconplacement-live=7a42b4652bb2 v-children=09fa6ecbe4bd v-children-many=1a2f7bfaeb10 v-children-live=12aabe718a27 v-classnames=acd860ae2644 v-classnames-live=a3177b745bac v-styles=bbd0c8338557 v-styles-live=f26398db9eb3 v-style=22a1d0cb7098 v-class=539bb9968542 -->
