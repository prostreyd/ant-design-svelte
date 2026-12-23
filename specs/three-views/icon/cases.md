# Three views: Icon, scenarios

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
| basic-1 | typical | `basic`, `native attributes` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `native attributes` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `native attributes` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| themes-1 | typical | `themes`, `icon` (api) | Look at the example | every part in its place, nothing cut | ok |
| themes-2 | typical | `themes`, `icon` (api) | Use the example as it is meant | it does what it says | ok |
| themes-3 | middle | `themes` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| themes-4 | edge [rtl] | `themes`, `icon` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| themes-5 | edge [forced-colors, keyboard-only, tab-back] | `themes` | Tab through the example in forced colors and back | every stop has an outline | ok |
| themes-6 | edge [zoom-200, large-font] | `themes` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| themes-7 | edge [double-click, rapid] | `themes` | Every button pressed twice at once | no error | ok |
| spin-rotate-1 | typical | `spin-rotate`, `spin` (api), `rotate` (api) | Look at the example | every part in its place, nothing cut | ok |
| spin-rotate-2 | typical | `spin-rotate`, `spin` (api), `rotate` (api) | Use the example as it is meant | it does what it says | ok |
| spin-rotate-3 | middle | `spin-rotate` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| spin-rotate-4 | edge [rtl] | `spin-rotate`, `spin` (api), `rotate` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| spin-rotate-5 | edge [forced-colors, keyboard-only, tab-back] | `spin-rotate` | Tab through the example in forced colors and back | every stop has an outline | ok |
| spin-rotate-6 | edge [zoom-200, large-font] | `spin-rotate` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| spin-rotate-7 | edge [double-click, rapid] | `spin-rotate` | Every button pressed twice at once | no error | ok |
| two-tone-1 | typical | `two-tone`, `twoToneColor` (api) | Look at the example | every part in its place, nothing cut | ok |
| two-tone-2 | typical | `two-tone`, `twoToneColor` (api) | Use the example as it is meant | it does what it says | ok |
| two-tone-3 | middle | `two-tone` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| two-tone-4 | edge [rtl] | `two-tone`, `twoToneColor` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| two-tone-5 | edge [forced-colors, keyboard-only, tab-back] | `two-tone` | Tab through the example in forced colors and back | every stop has an outline | ok |
| two-tone-6 | edge [zoom-200, large-font] | `two-tone` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| two-tone-7 | edge [double-click, rapid] | `two-tone` | Every button pressed twice at once | no error | ok |
| label-1 | typical | `label`, `label` (api) | Look at the example | every part in its place, nothing cut | ok |
| label-2 | typical | `label`, `label` (api) | Use the example as it is meant | it does what it says | ok |
| label-3 | middle | `label` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| label-4 | edge [rtl] | `label`, `label` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| label-5 | edge [forced-colors, keyboard-only, tab-back] | `label` | Tab through the example in forced colors and back | every stop has an outline | ok |
| label-6 | edge [zoom-200, large-font] | `label` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| label-7 | edge [double-click, rapid] | `label` | Every button pressed twice at once | no error | ok |
| clickable-1 | typical | `clickable`, `label` (api), `style` (api) | Look at the example | every part in its place, nothing cut | ok |
| clickable-2 | typical | `clickable`, `label` (api), `style` (api) | Use the example as it is meant | it does what it says | ok |
| clickable-3 | middle | `clickable` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| clickable-4 | edge [rtl] | `clickable`, `label` (api), `style` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| clickable-5 | edge [forced-colors, keyboard-only, tab-back] | `clickable` | Tab through the example in forced colors and back | every stop has an outline | ok |
| clickable-6 | edge [zoom-200, large-font] | `clickable` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| clickable-7 | edge [double-click, rapid] | `clickable` | Every button pressed twice at once | no error | ok |
| custom-1 | typical | `custom`, `icon` (api), `children` (api), `rotate` (api) | Look at the example | every part in its place, nothing cut | ok |
| custom-2 | typical | `custom`, `icon` (api), `children` (api), `rotate` (api) | Use the example as it is meant | it does what it says | ok |
| custom-3 | middle | `custom` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| custom-4 | edge [rtl] | `custom`, `icon` (api), `children` (api), `rotate` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| custom-5 | edge [forced-colors, keyboard-only, tab-back] | `custom` | Tab through the example in forced colors and back | every stop has an outline | ok |
| custom-6 | edge [zoom-200, large-font] | `custom` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| custom-7 | edge [double-click, rapid] | `custom` | Every button pressed twice at once | no error | ok |
| component-1 | typical | `component`, `component` (api), `style` (api) | Look at the example | every part in its place, nothing cut | ok |
| component-2 | typical | `component`, `component` (api), `style` (api) | Use the example as it is meant | it does what it says | ok |
| component-3 | middle | `component` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| component-4 | edge [rtl] | `component`, `component` (api), `style` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| component-5 | edge [forced-colors, keyboard-only, tab-back] | `component` | Tab through the example in forced colors and back | every stop has an outline | ok |
| component-6 | edge [zoom-200, large-font] | `component` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| component-7 | edge [double-click, rapid] | `component` | Every button pressed twice at once | no error | ok |
| iconfont-1 | typical | `iconfont`, `style` (api) | Look at the example | every part in its place, nothing cut | ok |
| iconfont-2 | typical | `iconfont`, `style` (api) | Use the example as it is meant | it does what it says | ok |
| iconfont-3 | middle | `iconfont` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| iconfont-4 | edge [rtl] | `iconfont`, `style` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| iconfont-5 | edge [forced-colors, keyboard-only, tab-back] | `iconfont` | Tab through the example in forced colors and back | every stop has an outline | ok |
| iconfont-6 | edge [zoom-200, large-font] | `iconfont` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| iconfont-7 | edge [double-click, rapid] | `iconfont` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a line of text, in a column of 20 px | it keeps its size | ok |
| v-icon | edge [wrong-value, no-items] | `icon` (api) | The values `undefined`, `null`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-icon-live | edge [live-change, rapid] | `icon` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-component | edge [wrong-value] | `component` (api) | None | nothing is drawn, no error | ok |
| v-component-live | edge [live-change] | `component` (api) | A component of the library in its place, then none | no error | ok |
| v-children | edge [no-items, long-item, long-text] | `children` (api) | Nothing, a picture of 100 px, a sentence | it keeps to its place | ok |
| v-children-live | edge [live-change, rapid] | `children` (api) | Two drawings | the last one | ok |
| v-spin | edge [rapid] | `spin` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-spin-live | edge [live-change, rapid] | `spin` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-rotate | edge [zero, negative, huge, wrong-value] | `rotate` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-rotate-live | edge [live-change, rapid] | `rotate` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-twotonecolor | edge [wrong-value, empty, transparent, current-color] | `twoToneColor` (api) | The values `'x'`, `''`, `'transparent'`, `'currentColor'`, `['red']`, `[]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-twotonecolor-live | edge [live-change, rapid] | `twoToneColor` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-label | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `label` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-label-live | edge [live-change, rapid] | `label` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| m-set-usual | typical | `setTwoToneColor` (fn), `getTwoToneColor` (fn) | A color set and read again | the color that was set | ok |
| m-set-wrong | edge [wrong-value, empty] | `setTwoToneColor` (fn) | An unknown color and an empty one | a drawing, no error | ok |
| m-set-many | edge [rapid, live-change] | `setTwoToneColor` (fn) | Set twenty times, and again while it is shown | the last color | ok |
| m-font-wrong | edge [wrong-value, no-items] | `createFromIconfontCN` (fn) | No options, a name that is not there | an empty icon of the usual size, no error | ok |
| m-font-large | edge [large-font] | `createFromIconfontCN` (fn) | Letters of 40 px around it | no error | ok |
| m-font-usual | typical | `createFromIconfontCN` (fn) | A symbol that stands on the page | it is drawn | ok |

<!-- three-views runs: basic-1=0c74bc1ddc7a basic-2=b28104938bbb basic-3=a77132e83ded basic-4=caed4e9e32a9 basic-5=ab8689258ad8 basic-6=0637f41414ce basic-7=2c642222d632 themes-1=0266f5a1a078 themes-2=e957b59fda90 themes-3=1ac72b540cf6 themes-4=e5fe99b650f0 themes-5=ac4eb8b13533 themes-6=8ea2efd8bff2 themes-7=9ed40cb8a05e spin-rotate-1=1d8f33742279 spin-rotate-2=a383f177645b spin-rotate-3=828baf195a4c spin-rotate-4=c01dc8f5bb01 spin-rotate-5=d2ad7c145f80 spin-rotate-6=04bc810bfccd spin-rotate-7=2cd93f30235a two-tone-1=7c3be93453c4 two-tone-2=ced847368f42 two-tone-3=69ec8e3e9926 two-tone-4=30ce7c2abf93 two-tone-5=a29097df170e two-tone-6=fe896818fd98 two-tone-7=6b6fe813377d label-1=949aee04a99e label-2=594fbb8fbe65 label-3=dec73ec1e84f label-4=804374c68461 label-5=d8c46fd8b4d8 label-6=22be6b05308e label-7=fd145370e5c4 clickable-1=81fb1ac02f91 clickable-2=6dff169c4fca clickable-3=81a190bd49a0 clickable-4=5dde54ca5df5 clickable-5=eb5079c77231 clickable-6=e9b9005703be clickable-7=3b4e6e495c41 custom-1=c0e28c97a7a2 custom-2=4d0176317ef2 custom-3=a3ff46116298 custom-4=b760842d4fc3 custom-5=8ceead16d32a custom-6=c8884ff0023a custom-7=ee7565f0c36c component-1=dae0bcd6b45b component-2=2ac0103df3ae component-3=96a5a116469d component-4=4e0203003a32 component-5=f71306a9b1bd component-6=32b2f28e970a component-7=39e2e88c8a6c iconfont-1=df62eae4aff4 iconfont-2=a0ae068eda64 iconfont-3=d2a7d874667c iconfont-4=df9126505bf9 iconfont-5=ea2bc8f48758 iconfont-6=4ba63dfbc81e iconfont-7=f9922ef10e53 places=30a0d56dabab v-icon=f0c569c614ef v-icon-live=fc087cf5a98f v-component=b41d15ac06b0 v-component-live=39933343567c v-children=f12c6f1b064e v-children-live=6f358176a618 v-spin=7b4a796f179e v-spin-live=ca164fae472c v-rotate=8cd8c2ede7eb v-rotate-live=8f9a1df5194e v-twotonecolor=503e35502ed3 v-twotonecolor-live=ae24be74a951 v-label=b27ffd0cc659 v-label-live=ecde00a941ba v-style=138d160d43fa v-style-live=2e069a078b06 m-set-usual=f9bbb822e548 m-set-wrong=f5e8017bb4bb m-set-many=38a7a8acd0a1 m-font-wrong=61c0f1186c2a m-font-large=94829ef61003 m-font-usual=7f84c99962a5 -->
