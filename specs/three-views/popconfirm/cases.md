# Three views: Popconfirm, scenarios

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
| buttons-1 | typical | `buttons`, `okText` (api), `cancelText` (api), `okType` (api), `okButtonProps` (api), `cancelButtonProps` (api), `showCancel` (api) | Look at the example | every part in its place, nothing cut | ok |
| buttons-2 | typical | `buttons`, `okText` (api), `cancelText` (api), `okType` (api), `okButtonProps` (api), `cancelButtonProps` (api), `showCancel` (api) | Use the example as it is meant | it does what it says | ok |
| buttons-3 | middle | `buttons` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| buttons-4 | edge [rtl] | `buttons`, `okText` (api), `cancelText` (api), `okType` (api), `okButtonProps` (api), `cancelButtonProps` (api), `showCancel` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| buttons-5 | edge [forced-colors, keyboard-only, tab-back] | `buttons` | Tab through the example in forced colors and back | every stop has an outline | ok |
| buttons-6 | edge [zoom-200, large-font] | `buttons` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| buttons-7 | edge [double-click, rapid] | `buttons` | Every button pressed twice at once | no error | ok |
| placement-1 | typical | `placement`, `placement` (api) | Look at the example | every part in its place, nothing cut | ok |
| placement-2 | typical | `placement`, `placement` (api) | Use the example as it is meant | it does what it says | ok |
| placement-3 | middle | `placement` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement`, `placement` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| placement-5 | edge [forced-colors, keyboard-only, tab-back] | `placement` | Tab through the example in forced colors and back | every stop has an outline | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| placement-7 | edge [double-click, rapid] | `placement` | Every button pressed twice at once | no error | ok |
| conditional-1 | typical | `conditional`, `disabled` (api) | Look at the example | every part in its place, nothing cut | ok |
| conditional-2 | typical | `conditional`, `disabled` (api) | Use the example as it is meant | it does what it says | ok |
| conditional-3 | middle | `conditional` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| conditional-4 | edge [rtl] | `conditional`, `disabled` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| conditional-5 | edge [forced-colors, keyboard-only, tab-back] | `conditional` | Tab through the example in forced colors and back | every stop has an outline | ok |
| conditional-6 | edge [zoom-200, large-font] | `conditional` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| conditional-7 | edge [double-click, rapid] | `conditional` | Every button pressed twice at once | no error | ok |
| icon-1 | typical | `icon`, `icon` (api) | Look at the example | every part in its place, nothing cut | ok |
| icon-2 | typical | `icon`, `icon` (api) | Use the example as it is meant | it does what it says | ok |
| icon-3 | middle | `icon` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| icon-4 | edge [rtl] | `icon`, `icon` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| icon-5 | edge [forced-colors, keyboard-only, tab-back] | `icon` | Tab through the example in forced colors and back | every stop has an outline | ok |
| icon-6 | edge [zoom-200, large-font] | `icon` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| icon-7 | edge [double-click, rapid] | `icon` | Every button pressed twice at once | no error | ok |
| promise-1 | typical | `promise`, `closeWhilePending` (api) | Look at the example | every part in its place, nothing cut | ok |
| promise-2 | typical | `promise`, `closeWhilePending` (api) | Use the example as it is meant | it does what it says | ok |
| promise-3 | middle | `promise` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| promise-4 | edge [rtl] | `promise`, `closeWhilePending` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| promise-5 | edge [forced-colors, keyboard-only, tab-back] | `promise` | Tab through the example in forced colors and back | every stop has an outline | ok |
| promise-6 | edge [zoom-200, large-font] | `promise` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| promise-7 | edge [double-click, rapid] | `promise` | Every button pressed twice at once | no error | ok |
| popover-1 | typical | `popover`, `color` (api), `arrow` (api) | Look at the example | every part in its place, nothing cut | ok |
| popover-2 | typical | `popover`, `color` (api), `arrow` (api) | Use the example as it is meant | it does what it says | ok |
| popover-3 | middle | `popover` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| popover-4 | edge [rtl] | `popover`, `color` (api), `arrow` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| popover-5 | edge [forced-colors, keyboard-only, tab-back] | `popover` | Tab through the example in forced colors and back | every stop has an outline | ok |
| popover-6 | edge [zoom-200, large-font] | `popover` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| popover-7 | edge [double-click, rapid] | `popover` | Every button pressed twice at once | no error | ok |
| control-1 | typical | `control`, `open` (api) | Look at the example | every part in its place, nothing cut | ok |
| control-2 | typical | `control`, `open` (api) | Use the example as it is meant | it does what it says | ok |
| control-3 | middle | `control` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| control-4 | edge [rtl] | `control`, `open` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| control-5 | edge [forced-colors, keyboard-only, tab-back] | `control` | Tab through the example in forced colors and back | every stop has an outline | ok |
| control-6 | edge [zoom-200, large-font] | `control` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| control-7 | edge [double-click, rapid] | `control` | Every button pressed twice at once | no error | ok |
| behavior-1 | typical | `behavior`, `trigger` (api), `mouseEnterDelay` (api), `mouseLeaveDelay` (api), `anchor` (api), `container` (api), `zIndex` (api), `destroyOnHidden` (api), `autoAdjustOverflow` (api) | Look at the example | every part in its place, nothing cut | ok |
| behavior-2 | typical | `behavior`, `trigger` (api), `mouseEnterDelay` (api), `mouseLeaveDelay` (api), `anchor` (api), `container` (api), `zIndex` (api), `destroyOnHidden` (api), `autoAdjustOverflow` (api) | Use the example as it is meant | it does what it says | ok |
| behavior-3 | middle | `behavior` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| behavior-4 | edge [rtl] | `behavior`, `trigger` (api), `mouseEnterDelay` (api), `mouseLeaveDelay` (api), `anchor` (api), `container` (api), `zIndex` (api), `destroyOnHidden` (api), `autoAdjustOverflow` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| behavior-5 | edge [forced-colors, keyboard-only, tab-back] | `behavior` | Tab through the example in forced colors and back | every stop has an outline | ok |
| behavior-6 | edge [zoom-200, large-font] | `behavior` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| behavior-7 | edge [double-click, rapid] | `behavior` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `description` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `description` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `description` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | On a button in a flex row and in a narrow column, open | the question is at its button | ok |
| v-title | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, zero, negative, huge, long-item, no-items] | `title` (api) | Every text, a snippet, an empty one, a picture, numbers | the texts wrap in the card, the buttons stay in it | ok |
| v-title-live | edge [live-change, rapid] | `title` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-description | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, zero, negative, huge, long-item, no-items] | `description` (api) | Every text, a snippet, an empty one, a picture, numbers | the texts wrap in the card, the buttons stay in it | ok |
| v-description-live | edge [live-change, rapid] | `description` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-oktext | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, zero, negative, huge, long-item, no-items] | `okText` (api) | Every text, a snippet, an empty one, a picture, numbers | the texts wrap in the card, the buttons stay in it | ok |
| v-oktext-live | edge [live-change, rapid] | `okText` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-canceltext | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, zero, negative, huge, long-item, no-items] | `cancelText` (api) | Every text, a snippet, an empty one, a picture, numbers | the texts wrap in the card, the buttons stay in it | ok |
| v-canceltext-live | edge [live-change, rapid] | `cancelText` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-icon | edge [long-text, no-spaces, long-item, no-items] | `icon` (api) | The values `long`, `word`, `none`, `big`, `null` | the question keeps room | ok |
| v-icon-live | edge [live-change, rapid] | `icon` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-oktype | edge [wrong-value, empty] | `okType` (api) | The values `'x'`, `''`, `'dashed'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-oktype-live | edge [live-change, rapid] | `okType` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-okbuttonprops | edge [disabled-mix, wrong-value] | `okButtonProps` (api) | The values `{}`, `{ disabled: true, loading: true }`, `{ size: 'large', block: true }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-okbuttonprops-live | edge [live-change, rapid] | `okButtonProps` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-cancelbuttonprops | edge [disabled-mix, wrong-value] | `cancelButtonProps` (api) | The values `{}`, `{ disabled: true, loading: true }`, `{ size: 'large', block: true }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-cancelbuttonprops-live | edge [live-change, rapid] | `cancelButtonProps` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-showcancel | edge [long-text] | `showCancel` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-showcancel-live | edge [live-change, rapid] | `showCancel` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-closewhilepending | edge [mid-animation, escape-midway] | `closeWhilePending` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-closewhilepending-live | edge [live-change, rapid] | `closeWhilePending` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [no-items, long-item, long-text] | `children` (api) | No child, a long button | no error | ok |
| v-children-live | edge [live-change, rapid] | `children` (api) | The button gets wider while the question is open | it follows | ok |
| v-open | edge [wrong-value] | `open` (api) | The values `undefined`, `null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-open-live | edge [live-change, rapid] | `open` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-trigger | edge [no-items, wrong-value] | `trigger` (api) | The values `[]`, `['x']`, `'x'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-trigger-live | edge [live-change, rapid] | `trigger` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-placement | edge [wrong-value, long-text] | `placement` (api) | The values `'x'`, `'bottom'`, `'top'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-placement-live | edge [live-change, rapid] | `placement` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-mouseenterdelay | edge [zero, negative, huge, wrong-value] | `mouseEnterDelay` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-mouseenterdelay-live | edge [live-change, rapid] | `mouseEnterDelay` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-mouseleavedelay | edge [zero, negative, huge, wrong-value] | `mouseLeaveDelay` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-mouseleavedelay-live | edge [live-change, rapid] | `mouseLeaveDelay` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-arrow | edge [wrong-value] | `arrow` (api) | The values `{}`, `null`, `{ pointAtCenter: true }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-arrow-live | edge [live-change, rapid] | `arrow` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-autoadjustoverflow | edge [long-text] | `autoAdjustOverflow` (api) | The values `true` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-autoadjustoverflow-live | edge [live-change, rapid] | `autoAdjustOverflow` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-color | edge [wrong-value, empty, transparent, current-color] | `color` (api) | A word that is no color, an empty text, transparent, currentColor, white, black, yellow | every question can be read | ok |
| v-color-live | edge [live-change, rapid] | `color` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-zindex | edge [zero, negative, huge, wrong-value] | `zIndex` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-zindex-live | edge [live-change, rapid] | `zIndex` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-container | edge [wrong-value] | `container` (api) | The values `undefined`, `null`, `() => null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-container-live | edge [live-change, rapid] | `container` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-destroyonhidden | edge [mid-animation] | `destroyOnHidden` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-destroyonhidden-live | edge [live-change, rapid] | `destroyOnHidden` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-anchor | edge [wrong-value] | `anchor` (api) | The values `null`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-anchor-live | edge [live-change, rapid] | `anchor` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ title: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=ac1ffa6c98c9 basic-2=082ed2a9658d basic-3=587f5f5d7733 basic-4=37784362a666 basic-5=8744186b2e85 basic-6=a045752abb2c basic-7=33a385cf9415 buttons-1=1e6354dfe0b4 buttons-2=162bcb528e9c buttons-3=5a7e36175c99 buttons-4=4e44e4746530 buttons-5=ac2bf0451222 buttons-6=9fe045f482f3 buttons-7=b97929b833d2 placement-1=cb9c9cda850c placement-2=8163330bfb1b placement-3=03f516e4f5db placement-4=d433a092cbf3 placement-5=862b03c50da2 placement-6=fa8f911d0549 placement-7=0125b2c51ba1 conditional-1=5aeb5afccbdb conditional-2=b6ce39ad8f04 conditional-3=336bd2d93f28 conditional-4=7fd85603e478 conditional-5=aa14ec9bb0d3 conditional-6=a64a40612e9e conditional-7=44c93144615e icon-1=ce4a46f79d99 icon-2=718c895b9bc5 icon-3=3fa823269fcb icon-4=7da361554aa5 icon-5=44486da5860f icon-6=d1f5f8d628c7 icon-7=1983c75b2086 promise-1=4a697f862712 promise-2=8ad57b62e34b promise-3=c4dd2aad8ae5 promise-4=cfb67586873a promise-5=8f69ab354544 promise-6=671b5c4b0379 promise-7=239b47763c0c popover-1=dbd0304c7740 popover-2=429bdbee55fb popover-3=22e01c6851fa popover-4=75b5a5f63cf8 popover-5=66e4f04e3c2e popover-6=ddcc736c4cfe popover-7=0ff200a6a3ad control-1=f562df433131 control-2=60c22edf42ff control-3=3fd15b1cfb7f control-4=34212afd805c control-5=65ca948d3457 control-6=2367a5e05557 control-7=effefaaf5a88 behavior-1=f3ee01859534 behavior-2=1d16b6c0c8f2 behavior-3=e614de1202a7 behavior-4=cf51327f4610 behavior-5=c40ae5219b49 behavior-6=ff311d9d4874 behavior-7=4ef7113f289e semantic-1=6acf1160cd40 semantic-2=411ff9925825 semantic-3=414c3128edc3 semantic-4=5c03a6ac67b1 semantic-5=89c8ff6af4db semantic-6=e01b72df8707 semantic-7=f24a5aacd656 places=0b9417f26ac3 v-title=68ea61a26498 v-title-live=352e79e7b4a9 v-description=60e98b61a44e v-description-live=abeb7c3a68ed v-oktext=ca9368ae7701 v-oktext-live=7306c38248ca v-canceltext=79fb6223166c v-canceltext-live=8e89717c68ef v-icon=d6a8d5a2906e v-icon-live=a9c49680a667 v-oktype=d5cdfbcc687f v-oktype-live=fe457546f55c v-okbuttonprops=4c007ad82317 v-okbuttonprops-live=51996088ffb4 v-cancelbuttonprops=b8be17a61746 v-cancelbuttonprops-live=de8d9d747eeb v-showcancel=05a5e676f1bd v-showcancel-live=25f27d29917c v-closewhilepending=25cadf674900 v-closewhilepending-live=364b65fe36fb v-disabled=7c5e6002d2c5 v-disabled-live=35a04d2610f4 v-children=81b761aff5a0 v-children-live=78a84c3ab6aa v-open=b7048028b06e v-open-live=0436807d2bdf v-trigger=8ad12d031802 v-trigger-live=a4316927dac4 v-placement=53c46f593148 v-placement-live=44349fc2febe v-mouseenterdelay=4609609821cc v-mouseenterdelay-live=c425de41fbab v-mouseleavedelay=fef57541ac50 v-mouseleavedelay-live=7b9408b7f229 v-arrow=22ddfae4ea59 v-arrow-live=7e545635e32a v-autoadjustoverflow=df7cf8f6c5c1 v-autoadjustoverflow-live=feba75640ba1 v-color=7966ae4e77bf v-color-live=0aee0b94739c v-zindex=7c5cbcce5c89 v-zindex-live=8e54684d6ab0 v-container=5c28007d1f6c v-container-live=24ce5bf424d4 v-destroyonhidden=d72cda8a6304 v-destroyonhidden-live=2a9fba116031 v-anchor=2e352c939871 v-anchor-live=ca1401441498 v-classnames=34be4a720b89 v-classnames-live=882fd26bdbb9 v-styles=6c10252f9a93 v-styles-live=bdd72a5be4e4 -->
