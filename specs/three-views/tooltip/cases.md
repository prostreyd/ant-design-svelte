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

<!-- three-views runs: basic-1=ddfda872076c basic-2=417f89a39c63 basic-3=1d6293a3d29d basic-4=d6ca5253b278 basic-5=4ff40b75521e basic-6=16c63be9d3a4 basic-7=20cd3659da80 placement-1=da2794555d2d placement-2=ce7aa265ebaa placement-3=f8118f783fea placement-4=89cac636a86c placement-5=a2a2704d0507 placement-6=e06818eac9fb placement-7=acc6ca460743 arrow-1=e90f3bf89dc0 arrow-2=f6531b53a326 arrow-3=8873ff17f1af arrow-4=2f72434decb8 arrow-5=4cf0c2195003 arrow-6=0952638f26f7 arrow-7=5397d49f5ca0 trigger-1=581592bd46dc trigger-2=8f36b171ac0f trigger-3=d6f0cf0e7787 trigger-4=5a7cf7aad6d9 trigger-5=b420e3a28281 trigger-6=62704301371c trigger-7=553a2c357124 delay-1=93e5d704c574 delay-2=2c1ed47cde22 delay-3=ca00078f0e3a delay-4=92b0c1f48c33 delay-5=e7304496042f delay-6=df4ac70734fe delay-7=cbd178cf265a control-1=7ca464f8c878 control-2=024e53aa5e82 control-3=58fe7e01ee18 control-4=dfbe7d383121 control-5=ac2f7d93e254 control-6=bfc06cab223d control-7=d9680452cdb0 color-1=af2c6d634625 color-2=54426f2ee939 color-3=2b6f1cdd6b3c color-4=91c26d597124 color-5=1a1169d4a96a color-6=f793d389491a color-7=2f30de01f29b content-1=1318a66ad180 content-2=e289a02df3b7 content-3=281994ec7ab6 content-4=2d17dfcdaf4d content-5=272c2964eec0 content-6=976ea1f9e776 content-7=35d8dd2e9c40 disabled-1=ed644cb90ec3 disabled-2=f233eea1f6e6 disabled-3=39abd68e0e44 disabled-4=957a9115b373 disabled-5=fa61f30c5f4c disabled-6=581326ba5aed disabled-7=2964f3d383d7 behavior-1=928626c57629 behavior-2=887bd407c0b2 behavior-3=31edea5b87cd behavior-4=8cf5662954fb behavior-5=71083e027d4c behavior-6=0132e4d1a9a1 behavior-7=51a6b5887192 semantic-1=c0ce09bd0d99 semantic-2=504ce5b9955c semantic-3=1d51a7d6fc1c semantic-4=0df24e824adc semantic-5=df782a1ceb5a semantic-6=d6e04a264cd3 semantic-7=5416e4db97b5 components-1=c01d57057264 components-2=7a95ea28ef12 components-3=6a237b7d77f3 components-4=da3baf6212c8 components-5=f4ee3dee4b63 components-6=6ca4709f32a6 components-7=6b77ab62f709 places=c810ed166ff1 v-title=a7d1cf8879c8 v-title-live=77d26f228157 v-children=55971d105c34 v-children-live=0ec6275bba0c v-open=7320096a4762 v-open-live=93d584315cea v-placement=fd23499b085e v-placement-live=02a0604773c3 v-placement-sides=b058cac02e91 v-trigger=47f49aefa1a4 v-trigger-live=34de46048090 v-mouseenterdelay=ee9b30a72cf7 v-mouseenterdelay-live=6ff628effa24 v-mouseleavedelay=3a307caebff8 v-mouseleavedelay-live=09d8ebc1ae97 v-arrow=1c6b15a7dd6a v-arrow-live=df620df23e29 v-autoadjustoverflow=b0c0260f7564 v-autoadjustoverflow-live=ef618e9fe126 v-color=14484855db3d v-color-live=72fe344c7513 v-zindex=22fe8c584be8 v-zindex-live=8c008800606f v-container=b99682b8fce1 v-container-live=79b3eeae74c6 v-destroyonhidden=bf6488b1c02f v-destroyonhidden-live=af4ee5e25a9b v-classnames=d17b8aee0294 v-classnames-live=bd2299b70169 v-styles=22f558f2c8c5 v-styles-live=4ab5d1b16826 v-anchor=02693ed44667 v-anchor-live=f4ee2504e30e -->
