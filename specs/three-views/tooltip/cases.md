# Three views: Tooltip, scenarios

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
| basic-1 | typical | `basic`, `title` (api), `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `title` (api), `children` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `title` (api), `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| placement-1 | typical | `placement`, `placement` (api) | Look at the example | every part in its place, nothing cut | ok |
| placement-2 | typical | `placement`, `placement` (api) | Use the example as it is meant | it does what it says | ok |
| placement-3 | middle | `placement` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement`, `placement` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| placement-5 | edge [forced-colors, keyboard-only, tab-back] | `placement` | Tab through the example in forced colors and back | every stop has an outline | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| placement-7 | edge [double-click, rapid] | `placement` | Every button pressed twice at once | no error | ok |
| arrow-1 | typical | `arrow`, `arrow` (api) | Look at the example | every part in its place, nothing cut | ok |
| arrow-2 | typical | `arrow`, `arrow` (api) | Use the example as it is meant | it does what it says | ok |
| arrow-3 | middle | `arrow` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| arrow-4 | edge [rtl] | `arrow`, `arrow` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| arrow-5 | edge [forced-colors, keyboard-only, tab-back] | `arrow` | Tab through the example in forced colors and back | every stop has an outline | ok |
| arrow-6 | edge [zoom-200, large-font] | `arrow` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| arrow-7 | edge [double-click, rapid] | `arrow` | Every button pressed twice at once | no error | ok |
| trigger-1 | typical | `trigger`, `trigger` (api) | Look at the example | every part in its place, nothing cut | ok |
| trigger-2 | typical | `trigger`, `trigger` (api) | Use the example as it is meant | it does what it says | ok |
| trigger-3 | middle | `trigger` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| trigger-4 | edge [rtl] | `trigger`, `trigger` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| trigger-5 | edge [forced-colors, keyboard-only, tab-back] | `trigger` | Tab through the example in forced colors and back | every stop has an outline | ok |
| trigger-6 | edge [zoom-200, large-font] | `trigger` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| trigger-7 | edge [double-click, rapid] | `trigger` | Every button pressed twice at once | no error | ok |
| delay-1 | typical | `delay`, `mouseEnterDelay` (api), `mouseLeaveDelay` (api) | Look at the example | every part in its place, nothing cut | ok |
| delay-2 | typical | `delay`, `mouseEnterDelay` (api), `mouseLeaveDelay` (api) | Use the example as it is meant | it does what it says | ok |
| delay-3 | middle | `delay` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| delay-4 | edge [rtl] | `delay`, `mouseEnterDelay` (api), `mouseLeaveDelay` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| delay-5 | edge [forced-colors, keyboard-only, tab-back] | `delay` | Tab through the example in forced colors and back | every stop has an outline | ok |
| delay-6 | edge [zoom-200, large-font] | `delay` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| delay-7 | edge [double-click, rapid] | `delay` | Every button pressed twice at once | no error | ok |
| control-1 | typical | `control`, `open` (api), `container` (api) | Look at the example | every part in its place, nothing cut | ok |
| control-2 | typical | `control`, `open` (api), `container` (api) | Use the example as it is meant | it does what it says | ok |
| control-3 | middle | `control` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| control-4 | edge [rtl] | `control`, `open` (api), `container` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| control-5 | edge [forced-colors, keyboard-only, tab-back] | `control` | Tab through the example in forced colors and back | every stop has an outline | ok |
| control-6 | edge [zoom-200, large-font] | `control` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| control-7 | edge [double-click, rapid] | `control` | Every button pressed twice at once | no error | ok |
| color-1 | typical | `color`, `color` (api) | Look at the example | every part in its place, nothing cut | ok |
| color-2 | typical | `color`, `color` (api) | Use the example as it is meant | it does what it says | ok |
| color-3 | middle | `color` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| color-4 | edge [rtl] | `color`, `color` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| color-5 | edge [forced-colors, keyboard-only, tab-back] | `color` | Tab through the example in forced colors and back | every stop has an outline | ok |
| color-6 | edge [zoom-200, large-font] | `color` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| color-7 | edge [double-click, rapid] | `color` | Every button pressed twice at once | no error | ok |
| content-1 | typical | `content`, `title` (api) | Look at the example | every part in its place, nothing cut | ok |
| content-2 | typical | `content`, `title` (api) | Use the example as it is meant | it does what it says | ok |
| content-3 | middle | `content` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| content-4 | edge [rtl] | `content`, `title` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| content-5 | edge [forced-colors, keyboard-only, tab-back] | `content` | Tab through the example in forced colors and back | every stop has an outline | ok |
| content-6 | edge [zoom-200, large-font] | `content` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| content-7 | edge [double-click, rapid] | `content` | Every button pressed twice at once | no error | ok |
| disabled-1 | typical | `disabled`, `title` (api) | Look at the example | every part in its place, nothing cut | ok |
| disabled-2 | typical | `disabled`, `title` (api) | Use the example as it is meant | it does what it says | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `title` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-7 | edge [double-click, rapid] | `disabled` | Every button pressed twice at once | no error | ok |
| behavior-1 | typical | `behavior`, `autoAdjustOverflow` (api), `zIndex` (api), `container` (api), `destroyOnHidden` (api) | Look at the example | every part in its place, nothing cut | ok |
| behavior-2 | typical | `behavior`, `autoAdjustOverflow` (api), `zIndex` (api), `container` (api), `destroyOnHidden` (api) | Use the example as it is meant | it does what it says | ok |
| behavior-3 | middle | `behavior` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| behavior-4 | edge [rtl] | `behavior`, `autoAdjustOverflow` (api), `zIndex` (api), `container` (api), `destroyOnHidden` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| behavior-5 | edge [forced-colors, keyboard-only, tab-back] | `behavior` | Tab through the example in forced colors and back | every stop has an outline | ok |
| behavior-6 | edge [zoom-200, large-font] | `behavior` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| behavior-7 | edge [double-click, rapid] | `behavior` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| components-1 | typical | `components`, `anchor` (api), `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| components-2 | typical | `components`, `anchor` (api), `children` (api) | Use the example as it is meant | it does what it says | ok |
| components-3 | middle | `components` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| components-4 | edge [rtl] | `components`, `anchor` (api), `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| components-5 | edge [forced-colors, keyboard-only, tab-back] | `components` | Tab through the example in forced colors and back | every stop has an outline | ok |
| components-6 | edge [zoom-200, large-font] | `components` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| components-7 | edge [double-click, rapid] | `components` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | On a button in a flex row, in a line of text, in a narrow column, open | the tip is at its button | ok |
| v-title | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, zero, negative, huge, long-item, no-items] | `title` (api) | Every text, a snippet, an empty one, a picture, numbers, nothing | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-title-live | edge [live-change, rapid] | `title` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [no-items, long-item, long-text] | `children` (api) | No child, a long button, a picture | no error | ok |
| v-children-live | edge [live-change, rapid] | `children` (api) | The button gets wider while the tip is open | the tip follows | ok |
| v-open | edge [wrong-value] | `open` (api) | The values `undefined`, `null`, `'x'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-open-live | edge [live-change, rapid] | `open` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-placement | edge [wrong-value, long-text] | `placement` (api) | The values `'x'`, `'bottom'`, `'topLeft'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-placement-live | edge [live-change, rapid] | `placement` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-placement-sides | edge [rtl] | `placement` (api) | Beside a button in the middle, with a Hebrew text | it is on the screen on a phone | ok |
| v-trigger | edge [no-items, wrong-value] | `trigger` (api) | The values `[]`, `['x']`, `'x'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-trigger-live | edge [live-change, rapid] | `trigger` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-mouseenterdelay | edge [zero, negative, huge, wrong-value] | `mouseEnterDelay` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-mouseenterdelay-live | edge [live-change, rapid] | `mouseEnterDelay` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-mouseleavedelay | edge [zero, negative, huge, wrong-value] | `mouseLeaveDelay` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-mouseleavedelay-live | edge [live-change, rapid] | `mouseLeaveDelay` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-arrow | edge [wrong-value] | `arrow` (api) | The values `{}`, `null`, `{ pointAtCenter: true }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-arrow-live | edge [live-change, rapid] | `arrow` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-autoadjustoverflow | edge [long-text] | `autoAdjustOverflow` (api) | The values `true` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-autoadjustoverflow-live | edge [live-change, rapid] | `autoAdjustOverflow` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-color | edge [wrong-value, empty, transparent, current-color] | `color` (api) | A word that is no color, an empty text, transparent, currentColor, white, black, yellow | every tip can be read | ok |
| v-color-live | edge [live-change, rapid] | `color` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-zindex | edge [zero, negative, huge, wrong-value] | `zIndex` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-zindex-live | edge [live-change, rapid] | `zIndex` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-container | edge [wrong-value] | `container` (api) | The values `undefined`, `null`, `() => null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-container-live | edge [live-change, rapid] | `container` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-destroyonhidden | edge [mid-animation] | `destroyOnHidden` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-destroyonhidden-live | edge [live-change, rapid] | `destroyOnHidden` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ container: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-anchor | edge [wrong-value] | `anchor` (api) | The values `null`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-anchor-live | edge [live-change, rapid] | `anchor` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=a3dc2e1b776e basic-2=c70dd1d81ea0 basic-3=2299be90a077 basic-4=527a8cd64c9d basic-5=ff9e00f8380f basic-6=23d135d77dfc basic-7=83961958a5f7 placement-1=6e2ce4a9e817 placement-2=c611c5d1b929 placement-3=b0588e8de0bb placement-4=617835fa2514 placement-5=4e4e0a051d0c placement-6=ab482e98caea placement-7=7220c2557315 arrow-1=e40c6926b077 arrow-2=25455cdf1987 arrow-3=62935b62fc03 arrow-4=e65d8d5f785d arrow-5=137a350fb457 arrow-6=67d0ccc40e44 arrow-7=96414fec6006 trigger-1=c6694c7d448a trigger-2=94068a9ee095 trigger-3=92d185c4a204 trigger-4=7d58cc696bd3 trigger-5=a1adca294201 trigger-6=8d8be0660356 trigger-7=becb1c57116d delay-1=7120f1443ecb delay-2=5e5cee259ab1 delay-3=ea0d0f0e23e5 delay-4=e0f9f1697c4f delay-5=3dd6b014e895 delay-6=f5c2fd614b47 delay-7=7f1f1098257d control-1=1130f998634d control-2=0626f43508e7 control-3=7282494038eb control-4=c70b4e55a724 control-5=f038b6e506d7 control-6=2ae60d9ef1ba control-7=0ad565cabcf1 color-1=257e14167712 color-2=561997e78af9 color-3=40864401059e color-4=288d01719c83 color-5=c502424a3834 color-6=9c79acb576b7 color-7=8220264e77a8 content-1=9d6a3b6dd976 content-2=3261326680a6 content-3=ccfa5481957a content-4=fb749d3f1599 content-5=f61335beba16 content-6=8d6a7c6c5297 content-7=4b1239f1a7f3 disabled-1=4204145a994f disabled-2=1d0a15801971 disabled-3=f253eff0c59f disabled-4=b07d95471e81 disabled-5=bce96cc52d62 disabled-6=1899ca01fbae disabled-7=4c2d722595a5 behavior-1=5136b8c5bbc6 behavior-2=dcd3478d96b8 behavior-3=02a70dae91ce behavior-4=6afa61c4910a behavior-5=1b1f5c08c8b7 behavior-6=8b4c6e84997b behavior-7=deb5560ce3e0 semantic-1=102dc863a00e semantic-2=4bfd5af90563 semantic-3=63c7a7542da1 semantic-4=69173a67dbc2 semantic-5=e5ef2bc35c43 semantic-6=874292089a9d semantic-7=26d316f8cc43 components-1=d7d1d828166a components-2=c28339219d69 components-3=8c29acba9086 components-4=f046f7cac4f2 components-5=e4d6e6a5a820 components-6=f33d6cb571b2 components-7=c09d09aaab97 places=d3f7d8f2b7fc v-title=f5739f04ded1 v-title-live=c99976fc8622 v-children=7e6737c6af1b v-children-live=f605eb103bd1 v-open=b5c82fbaf2c6 v-open-live=348328d3c05b v-placement=acb365868f00 v-placement-live=cbbaada4112c v-placement-sides=f3f9b944bf6e v-trigger=72494cc74e80 v-trigger-live=32ad49e33be8 v-mouseenterdelay=8e9c0e9a05d2 v-mouseenterdelay-live=35e297831ce3 v-mouseleavedelay=6bb5820dbb55 v-mouseleavedelay-live=22c391afb9e4 v-arrow=e851f7f33781 v-arrow-live=d908f103858d v-autoadjustoverflow=88effe1c863a v-autoadjustoverflow-live=75083f13514c v-color=d5e0b4d798a7 v-color-live=ee91de8fd419 v-zindex=5af1de5cc088 v-zindex-live=0d3ee6b03271 v-container=e35df7439db9 v-container-live=9b24e279034d v-destroyonhidden=8dee7cc61e68 v-destroyonhidden-live=ae46cfcfd79d v-classnames=648deb46930e v-classnames-live=55e77bbda5fb v-styles=d76ad0d0c86c v-styles-live=7bba3de60f59 v-anchor=870742cdc6b3 v-anchor-live=a73fd693a6c2 -->
