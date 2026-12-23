# Three views: Switch, scenarios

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
| basic-1 | typical | `basic`, `checked` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `checked` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `checked` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| disabled-1 | typical | `disabled`, `disabled` (api) | Look at the example | every part in its place, nothing cut | ok |
| disabled-2 | typical | `disabled`, `disabled` (api) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-7 | edge [double-click, rapid] | `disabled` | Every button pressed twice at once | no error | ok |
| text-1 | typical | `text`, `checkedChildren` (api), `unCheckedChildren` (api) | Look at the example | every part in its place, nothing cut | ok |
| text-2 | typical | `text`, `checkedChildren` (api), `unCheckedChildren` (api) | Use the example as it is meant | it does what it says | ok |
| text-3 | middle | `text` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| text-4 | edge [rtl] | `text`, `checkedChildren` (api), `unCheckedChildren` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| text-5 | edge [forced-colors, keyboard-only, tab-back] | `text` | Tab through the example in forced colors and back | every stop has an outline | ok |
| text-6 | edge [zoom-200, large-font] | `text` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| text-7 | edge [double-click, rapid] | `text` | Every button pressed twice at once | no error | ok |
| sizes-1 | typical | `sizes`, `size` (api) | Look at the example | every part in its place, nothing cut | ok |
| sizes-2 | typical | `sizes`, `size` (api) | Use the example as it is meant | it does what it says | ok |
| sizes-3 | middle | `sizes` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sizes-4 | edge [rtl] | `sizes`, `size` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| sizes-5 | edge [forced-colors, keyboard-only, tab-back] | `sizes` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sizes-6 | edge [zoom-200, large-font] | `sizes` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sizes-7 | edge [double-click, rapid] | `sizes` | Every button pressed twice at once | no error | ok |
| loading-1 | typical | `loading`, `loading` (api) | Look at the example | every part in its place, nothing cut | ok |
| loading-2 | typical | `loading`, `loading` (api) | Use the example as it is meant | it does what it says | ok |
| loading-3 | middle | `loading` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| loading-4 | edge [rtl] | `loading`, `loading` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| loading-5 | edge [forced-colors, keyboard-only, tab-back] | `loading` | Tab through the example in forced colors and back | every stop has an outline | ok |
| loading-6 | edge [zoom-200, large-font] | `loading` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| loading-7 | edge [double-click, rapid] | `loading` | Every button pressed twice at once | no error | ok |
| control-1 | typical | `control`, `checked` (api) | Look at the example | every part in its place, nothing cut | ok |
| control-2 | typical | `control`, `checked` (api) | Use the example as it is meant | it does what it says | ok |
| control-3 | middle | `control` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| control-4 | edge [rtl] | `control`, `checked` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| control-5 | edge [forced-colors, keyboard-only, tab-back] | `control` | Tab through the example in forced colors and back | every stop has an outline | ok |
| control-6 | edge [zoom-200, large-font] | `control` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| control-7 | edge [double-click, rapid] | `control` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| labels-1 | typical | `labels`, `native attributes` (api) | Look at the example | every part in its place, nothing cut | ok |
| labels-2 | typical | `labels`, `native attributes` (api) | Use the example as it is meant | it does what it says | ok |
| labels-3 | middle | `labels` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| labels-4 | edge [rtl] | `labels`, `native attributes` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| labels-5 | edge [forced-colors, keyboard-only, tab-back] | `labels` | Tab through the example in forced colors and back | every stop has an outline | ok |
| labels-6 | edge [zoom-200, large-font] | `labels` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| labels-7 | edge [double-click, rapid] | `labels` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `text` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| m-typical | typical | `focus` (method), `blur` (method) | Focus by the method, then blur | the outline comes and goes | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | On a disabled one | no error | ok |
| m-focus-rapid | edge [rapid] | `focus` (method) | Called ten times at once | no error | ok |
| m-blur-disabled | edge [disabled-mix] | `blur` (method) | On a disabled one | no error | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | Called ten times at once | no error | ok |
| v-checked | edge [wrong-value] | `checked` (api) | The values `null`, `'x'`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checked-live | edge [live-change, rapid] | `checked` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-loading | edge [disabled-mix] | `loading` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-loading-live | edge [live-change, rapid] | `loading` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size | edge [wrong-value, empty] | `size` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-live | edge [live-change, rapid] | `size` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-checkedchildren | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, long-item, no-items] | `checkedChildren` (api) | Every text, a snippet with a sentence, a picture of 100 px, an empty snippet | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-checkedchildren-live | edge [live-change, rapid] | `checkedChildren` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-uncheckedchildren | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, long-item, no-items] | `unCheckedChildren` (api) | Every text, a snippet with a sentence, a picture of 100 px, an empty snippet | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-uncheckedchildren-live | edge [live-change, rapid] | `unCheckedChildren` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ content: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=43a6957f7e65 basic-2=ec0ad77bc3d6 basic-3=356f69594bc2 basic-4=c13d378d81ef basic-5=2b7edef66956 basic-6=7f22926bcea0 basic-7=96d0375e83e6 disabled-1=107d765462e7 disabled-2=4e389131cbe8 disabled-3=f786c584c9ea disabled-4=807ea6689017 disabled-5=bc2dd1c2471c disabled-6=2f1371c95b0a disabled-7=d8efa71bdb75 text-1=503c93fe2260 text-2=d96bc177de2b text-3=11dce04e61bb text-4=5009bb60d725 text-5=a211669e8620 text-6=08469de9c7c2 text-7=84d386182b95 sizes-1=25d8d4e2cecc sizes-2=49a7490fb7e3 sizes-3=43bd72686a15 sizes-4=3645fbfe2b97 sizes-5=2351a74a4186 sizes-6=45884a4ea3f1 sizes-7=31a2a966d378 loading-1=6bdedf9d1d80 loading-2=500b65c90b23 loading-3=a4c4fc9ef5b4 loading-4=971e599aba3c loading-5=2515b964df92 loading-6=e541caa58e2e loading-7=dd916a3b20fb control-1=69ef0806dc33 control-2=92392cb220fd control-3=e67d5f0da199 control-4=b8481a5ebd52 control-5=139ecc186350 control-6=ae6f11dc0fe1 control-7=de275bc4980e semantic-1=4a92732f0406 semantic-2=9aa29cbf124f semantic-3=b1906d385fd6 semantic-4=61d14939e7d0 semantic-5=3b0d85f9d785 semantic-6=8bc566a96046 semantic-7=084473c3a65f labels-1=5907f88f3a8a labels-2=bea0188cc457 labels-3=e453967b5be6 labels-4=bd91092abe37 labels-5=b82ae5d35546 labels-6=c0ae3fe86e37 labels-7=985356988ada places=dc18b90e9c37 m-typical=9e782957bf7d m-focus-disabled=bf7cfb216935 m-focus-rapid=bcf3a585a8c5 m-blur-disabled=ef2f65461277 m-blur-rapid=16382b9371c8 v-checked=f84112f7d7f6 v-checked-live=a62ea0b4b755 v-disabled=8c05a2cc2e62 v-disabled-live=1267735af669 v-loading=e32aa65b8fa6 v-loading-live=df316b0d0f35 v-size=26bed2ca5e5d v-size-live=182f32bfc012 v-checkedchildren=b1190389c373 v-checkedchildren-live=8ea26e802864 v-uncheckedchildren=7cf132429064 v-uncheckedchildren-live=5eea34fe52bd v-classnames=8195ad9d7b45 v-classnames-live=48b27332bc00 v-styles=601321fe4134 v-styles-live=ee862ab1b154 v-style=ac48bfd130f6 v-style-live=0cbeab4dafb1 -->
