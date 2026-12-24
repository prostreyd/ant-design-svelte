# Three views: Popover, scenarios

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
| basic-1 | typical | `basic`, `title` (api), `content` (api), `children` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| basic-2 | typical | `basic`, `title` (api), `content` (api), `children` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| basic-3 | middle | `basic` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `title` (api), `content` (api), `children` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| trigger-1 | typical | `trigger`, `trigger` (api), `title` (api), `content` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| trigger-2 | typical | `trigger`, `trigger` (api), `title` (api), `content` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| trigger-3 | middle | `trigger` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| trigger-4 | edge [rtl] | `trigger`, `trigger` (api), `title` (api), `content` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| trigger-5 | edge [forced-colors, keyboard-only, tab-back] | `trigger` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| trigger-6 | edge [zoom-200, large-font] | `trigger` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| trigger-7 | edge [double-click, rapid] | `trigger` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| placement-1 | typical | `placement`, `placement` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| placement-2 | typical | `placement`, `placement` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| placement-3 | middle | `placement` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement`, `placement` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| placement-5 | edge [forced-colors, keyboard-only, tab-back] | `placement` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| placement-7 | edge [double-click, rapid] | `placement` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| arrow-1 | typical | `arrow`, `arrow` (api), `placement` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| arrow-2 | typical | `arrow`, `arrow` (api), `placement` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| arrow-3 | middle | `arrow` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| arrow-4 | edge [rtl] | `arrow`, `arrow` (api), `placement` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| arrow-5 | edge [forced-colors, keyboard-only, tab-back] | `arrow` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| arrow-6 | edge [zoom-200, large-font] | `arrow` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| arrow-7 | edge [double-click, rapid] | `arrow` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| control-1 | typical | `control`, `open` (api), `onopenchange` (api), `trigger` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| control-2 | typical | `control`, `open` (api), `onopenchange` (api), `trigger` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| control-3 | middle | `control` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| control-4 | edge [rtl] | `control`, `open` (api), `onopenchange` (api), `trigger` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| control-5 | edge [forced-colors, keyboard-only, tab-back] | `control` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| control-6 | edge [zoom-200, large-font] | `control` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| control-7 | edge [double-click, rapid] | `control` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| hover-click-1 | typical | `hover-click`, `open` (api), `trigger` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| hover-click-2 | typical | `hover-click`, `open` (api), `trigger` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| hover-click-3 | middle | `hover-click` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| hover-click-4 | edge [rtl] | `hover-click`, `open` (api), `trigger` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| hover-click-5 | edge [forced-colors, keyboard-only, tab-back] | `hover-click` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| hover-click-6 | edge [zoom-200, large-font] | `hover-click` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| hover-click-7 | edge [double-click, rapid] | `hover-click` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| content-1 | typical | `content`, `title` (api), `content` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| content-2 | typical | `content`, `title` (api), `content` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| content-3 | middle | `content` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| content-4 | edge [rtl] | `content`, `title` (api), `content` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| content-5 | edge [forced-colors, keyboard-only, tab-back] | `content` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| content-6 | edge [zoom-200, large-font] | `content` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| content-7 | edge [double-click, rapid] | `content` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| keyboard-1 | typical | `keyboard`, `open` (api), `content` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| keyboard-2 | typical | `keyboard`, `open` (api), `content` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| keyboard-3 | middle | `keyboard` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| keyboard-4 | edge [rtl] | `keyboard`, `open` (api), `content` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| keyboard-5 | edge [forced-colors, keyboard-only, tab-back] | `keyboard` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| keyboard-6 | edge [zoom-200, large-font] | `keyboard` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| keyboard-7 | edge [double-click, rapid] | `keyboard` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| color-1 | typical | `color`, `color` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| color-2 | typical | `color`, `color` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| color-3 | middle | `color` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| color-4 | edge [rtl] | `color`, `color` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| color-5 | edge [forced-colors, keyboard-only, tab-back] | `color` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| color-6 | edge [zoom-200, large-font] | `color` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| color-7 | edge [double-click, rapid] | `color` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| behavior-1 | typical | `behavior`, `mouseEnterDelay` (api), `mouseLeaveDelay` (api), `anchor` (api), `autoAdjustOverflow` (api), `container` (api), `destroyOnHidden` (api), `zIndex` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| behavior-2 | typical | `behavior`, `mouseEnterDelay` (api), `mouseLeaveDelay` (api), `anchor` (api), `autoAdjustOverflow` (api), `container` (api), `destroyOnHidden` (api), `zIndex` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| behavior-3 | middle | `behavior` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| behavior-4 | edge [rtl] | `behavior`, `mouseEnterDelay` (api), `mouseLeaveDelay` (api), `anchor` (api), `autoAdjustOverflow` (api), `container` (api), `destroyOnHidden` (api), `zIndex` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| behavior-5 | edge [forced-colors, keyboard-only, tab-back] | `behavior` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| behavior-6 | edge [zoom-200, large-font] | `behavior` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| behavior-7 | edge [double-click, rapid] | `behavior` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `arrow` (api) | Look at the example at rest | nothing cut or overlapping, no card | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `arrow` (api) | Open every card of the example the way it says | each card is on the screen beside its button | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site with a card open | the card takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `arrow` (api) | The page in `dir="rtl"`, used | the cards stay on the screen | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example and back in forced colors | every stop has an outline, the open card has a border | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | the cards stay on the screen | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice, then Escape | no error, one card at most stays | ok |
| v-title-texts | edge [empty, only-spaces, long-text, no-spaces, rtl] | `title` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew | the long ones wrap in the card | ok |
| v-title-live | edge [live-change, change-while-open] | `title` (api) | From a short to a long text while the card is open | the card grows and stays at its button | ok |
| v-content-texts | edge [empty, only-spaces, long-text, no-spaces, rtl] | `content` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew | the long ones wrap in the card | ok |
| v-content-live | edge [live-change, change-while-open] | `content` (api) | From a short to a long text while the card is open | the card grows and stays at its button | ok |
| v-title-numbers | edge [zero, negative, huge, wrong-value] | `title` (api) | 0, -1 and 1000000 as numbers | a card for each, no error | ok |
| v-content-numbers | edge [zero, negative, huge, wrong-value] | `content` (api) | 0, -1 and 1000000 as numbers | a card for each, no error | ok |
| v-onopenchange | edge [keyboard-only] | `onopenchange` (api) | The button pressed, then Escape | one call for each change, the last one says closed | ok |
| v-onopenchange-kept | edge [live-change, keyboard-only] | `onopenchange` (api) | The parent keeps `open` false, Enter pressed | the call comes, no card | ok |
| v-content-tall | edge [many-items, long-item] | `content` (api) | Two hundred lines | the start of the card can be reached | ok |
| v-content-autofocus | edge [live-change, keyboard-only] | `content` (api) | A field with `autofocus` in a card opened by the pointer, then the same by a press | the pointer takes no focus, the press puts it in the field | ok |
| v-children | edge [no-items, long-item] | `children` (api) | A plain text, a wide block, nothing | the card stands at the first element, no error | ok |
| v-children-live | edge [live-change, change-while-open] | `children` (api) | The button is replaced while the card is open | the card goes to the new one | ok |
| v-open | edge [rapid, live-change] | `open` (api) | Switched seven times | it ends closed, then opens | ok |
| v-open-empty | edge [empty, no-items] | `open` (api) | Open with nothing to show | no card | ok |
| v-placement-wrong | edge [wrong-value] | `placement` (api) | An unknown side in the built site | above, as by default | ok |
| v-placement-live | edge [live-change, change-while-open] | `placement` (api) | Changed while open | the card moves to the other side | ok |
| v-placement-long | edge [long-text, long-item] | `placement` (api) | A long text above and under | the card is on the screen, not over its button | ok |
| v-trigger | edge [wrong-value, no-items] | `trigger` (api) | An unknown word in the built site, an empty list | as `hover`; nothing opens it | ok |
| v-trigger-live | edge [live-change, change-while-open] | `trigger` (api) | From click to hover while open | no error | ok |
| v-enter | edge [zero, negative, wrong-value] | `mouseEnterDelay` (api) | 0, -1 and not a number | the card opens and closes | ok |
| v-enter-huge | edge [huge, rapid] | `mouseEnterDelay` (api) | 100000 s, the pointer goes in and out | no error, Escape closes | ok |
| v-leave | edge [zero, negative, wrong-value] | `mouseLeaveDelay` (api) | 0, -1 and not a number | the card opens and closes | ok |
| v-leave-huge | edge [huge, rapid] | `mouseLeaveDelay` (api) | 100000 s, the pointer goes in and out | no error, Escape closes | ok |
| v-arrow-live | edge [live-change, change-while-open] | `arrow` (api) | Switched off while open | the arrow goes, the card stays by its button | ok |
| v-arrow-small | edge [one-item, wrong-value] | `arrow` (api) | A tiny trigger, `pointAtCenter`, `{}` | the arrow points at it | ok |
| v-adjust | edge [long-text, live-change] | `autoAdjustOverflow` (api) | `true`, a long text at the left edge | the card flips or narrows | ok |
| v-adjust-off | edge [long-item] | `autoAdjustOverflow` (api) | `false` with room | the side is kept | ok |
| v-color | edge [wrong-value, transparent, current-color, empty] | `color` (api) | A word that is no color, `transparent`, `currentColor`, an empty one | the text can be read on each | ok |
| v-color-live | edge [live-change, change-while-open] | `color` (api) | From dark blue to yellow while open | the text changes to black | ok |
| v-z | edge [zero, negative, huge, wrong-value] | `zIndex` (api) | 0, -1, 2147483647, not a number | the card is drawn, no error | ok |
| v-z-live | edge [live-change] | `zIndex` (api) | Changed while open | no jump | ok |
| v-container | edge [wrong-value, no-items] | `container` (api) | A function that gives nothing | the card is in the body | ok |
| v-container-box | edge [long-item, long-text] | `container` (api) | A box of its own that scrolls | the card goes with it | ok |
| v-destroy | edge [rapid, live-change] | `destroyOnHidden` (api) | Opened and closed quickly | the card goes from the page when closed | ok |
| v-class-names | edge [empty, wrong-value] | `classNames` (api) | Empty names, an unknown part | no error | ok |
| v-styles | edge [large-font, long-item] | `styles` (api) | Letters of 28 px, a width of 5000 px | the card is on the screen | ok |
| v-anchor | edge [live-change, change-while-open] | `anchor` (api) | Another element while open, then none | the card goes there | ok |
| v-anchor-none | edge [no-items, wrong-value] | `anchor` (api) | `null` | the child is the anchor | ok |

<!-- three-views runs: basic-1=872c1d75e6bf basic-2=04550da96431 basic-3=dda16b0e475f basic-4=2709de0019c5 basic-5=634edae2bec7 basic-6=46ad2d20c509 basic-7=60acc8dee463 trigger-1=b16ba90183d4 trigger-2=a8ff43047ef0 trigger-3=6ce9340a5da9 trigger-4=634264080a5d trigger-5=7bb05ce2a37f trigger-6=753be4e402a7 trigger-7=7b5feac7b826 placement-1=924107fc7e9c placement-2=acce5d20e349 placement-3=c721b2bd6e45 placement-4=311b247a2d8a placement-5=2b7b9098562f placement-6=cc545960b43b placement-7=998cf6773521 arrow-1=d92888732f88 arrow-2=f0adbf41ce52 arrow-3=25de15d110d5 arrow-4=52fbdf63b917 arrow-5=06b3c2063cab arrow-6=fd579819aecf arrow-7=afacb1609031 control-1=aba61b2c085b control-2=2fd19c4a2bfd control-3=85fcc6778be0 control-4=66578e53ffc0 control-5=873d7d20672a control-6=e997a13f5994 control-7=b651c59ff30f hover-click-1=39b1b340260f hover-click-2=751b800ff3a8 hover-click-3=195d606b1ee3 hover-click-4=63724aa3c063 hover-click-5=24e64d59cfab hover-click-6=80b72787cd85 hover-click-7=ad7049d4730e content-1=078d718226ea content-2=649a3da71f12 content-3=24f217453cf8 content-4=48a67f2584e7 content-5=6593b4a2d1fc content-6=890e4b531bbc content-7=e7e679e1cca0 keyboard-1=d6c68067782d keyboard-2=5fff8363116f keyboard-3=687016659019 keyboard-4=0b2ee052a8eb keyboard-5=499541b0acb5 keyboard-6=bba9cac11c49 keyboard-7=b58005ded00f color-1=6afac1331906 color-2=c178795d2497 color-3=0a2c34417240 color-4=681c490c2e6f color-5=0ab7d69756e8 color-6=e9f37696d03a color-7=45d2776dc4a8 behavior-1=a8b5fa3e4b8f behavior-2=059be136798f behavior-3=4063873fc04c behavior-4=de2adb4453a1 behavior-5=61f7fe3e3ada behavior-6=03610882832f behavior-7=89f948558ddd semantic-1=7fb1b4267290 semantic-2=5a7c1a58ed01 semantic-3=2551c214ef77 semantic-4=fe34b9e7f3e2 semantic-5=2ed82df498f5 semantic-6=acd644c4ac43 semantic-7=cf566d5682d0 v-title-texts=57c2e9e1c189 v-title-live=4a09ab73f7bd v-content-texts=2fc826ca4966 v-content-live=c8456a5803d6 v-title-numbers=e706b3a166cf v-content-numbers=02d941783b97 v-onopenchange=95874b885c7a v-onopenchange-kept=0ed917773dfe v-content-tall=6089d0ea7045 v-content-autofocus=b0aabe2490aa v-children=ad745e1ba968 v-children-live=eb13f7a55781 v-open=3424a9dfb4bc v-open-empty=14e4831353b7 v-placement-wrong=a905e2c20d2b v-placement-live=bd2d47d2d49d v-placement-long=0aaac6e931c1 v-trigger=bb5763ef8c63 v-trigger-live=51c7be210a40 v-enter=d50035aaf3f9 v-enter-huge=7b44f600dd16 v-leave=b34520e5bcb5 v-leave-huge=980ab1fc59a7 v-arrow-live=376ece3c35db v-arrow-small=1414ec88d134 v-adjust=247c3dcc931a v-adjust-off=bb56c400ab17 v-color=4a00ca0b6997 v-color-live=b1bd96540dd8 v-z=72ab9e6ce3b4 v-z-live=ded6c1578315 v-container=e49daef69e88 v-container-box=35e18154e7d5 v-destroy=e74a3b98c607 v-class-names=7eaab8a02297 v-styles=d5e379c345b3 v-anchor=89ef030c3d6d v-anchor-none=a7ddb92a68e1 -->
