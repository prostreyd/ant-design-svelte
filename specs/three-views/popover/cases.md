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

<!-- three-views runs: basic-1=941ae0146544 basic-2=0fd1206f7cb9 basic-3=a73e0feaf840 basic-4=7c3d73bd0f7f basic-5=b0d53c7c24e7 basic-6=21a71467a1de basic-7=cbb0d4cae48a trigger-1=e7564ae54ad9 trigger-2=d998c21fe15f trigger-3=76118f2cf255 trigger-4=31e91ae2eb1e trigger-5=eafc4165e9ee trigger-6=5173d91703e7 trigger-7=3e306cc9a704 placement-1=3143351067ae placement-2=52a108d74bac placement-3=2b455b2cef30 placement-4=5095875609d6 placement-5=5fedb8958452 placement-6=adbc4821463d placement-7=47765baebe27 arrow-1=f4dda69ac4da arrow-2=56323390bd04 arrow-3=d41cd90ffbbb arrow-4=c6e199786d65 arrow-5=65b9b1a429d5 arrow-6=3213b76f121d arrow-7=d68f1c62713d control-1=60dd08eb34a7 control-2=ee6ebaf3b92a control-3=47018dc70f34 control-4=b4f331afa3e6 control-5=cfee54ea79b1 control-6=b9a61aecfe69 control-7=1b37f34b419c hover-click-1=a533e766ae92 hover-click-2=6cf44b0a723f hover-click-3=505aba114cd1 hover-click-4=a1541127ce0d hover-click-5=558e38e5a067 hover-click-6=1ea47f30f793 hover-click-7=26a0e13221b9 content-1=6fc8200013ea content-2=a912c9223d8a content-3=b9c297aa8d19 content-4=4f0e07787ce9 content-5=e8a89eee6486 content-6=706de13ace5f content-7=ae755ee92247 keyboard-1=be1a396f6348 keyboard-2=7f37f6177deb keyboard-3=ba8e7cf7decd keyboard-4=c92106f43de1 keyboard-5=c706c08ef2ce keyboard-6=fa0d1224260a keyboard-7=e68759f00c7f color-1=9827986c3c58 color-2=9bcdfcff4b64 color-3=009d266bbb33 color-4=3c9a2cf1f97d color-5=993889ae6600 color-6=6615990a64a7 color-7=9a1422d29d53 behavior-1=bc0a37a96b89 behavior-2=9efb056e9c5e behavior-3=47721e284e29 behavior-4=329f09535061 behavior-5=c682b5ac7b1e behavior-6=b37fcc9642db behavior-7=b466184549d0 semantic-1=b6781e955db8 semantic-2=85821edef55f semantic-3=c57b4324cd8b semantic-4=f6f3f3ee9ea2 semantic-5=fe683c9a360d semantic-6=0a213b84ee38 semantic-7=14b29e630c5e v-title-texts=c6429d75963e v-title-live=cce6a7c444ca v-content-texts=51802f544aa5 v-content-live=e7bff9dc3262 v-title-numbers=60a4effc9bd1 v-content-numbers=86b10e4abae6 v-onopenchange=f0f77184707e v-onopenchange-kept=74150f7fd099 v-content-tall=d9fa0db6d987 v-children=cb7b32f9755b v-children-live=629ac6b2a419 v-open=8270950e4418 v-open-empty=bac70aa433be v-placement-wrong=aeb98d67c6a5 v-placement-live=b1073468299d v-placement-long=f7e316bed027 v-trigger=061d15de4221 v-trigger-live=169badf4215a v-enter=0551fe11356d v-enter-huge=c44f4ef8266c v-leave=abaa21c76367 v-leave-huge=fd12a0567685 v-arrow-live=c41f6b56d1aa v-arrow-small=5acc655bc229 v-adjust=7cf3f9c5e78e v-adjust-off=2cd65998cb5f v-color=0f198d24885b v-color-live=667d293c904d v-z=2369456ad255 v-z-live=ea5e94e37f42 v-container=226963884c2f v-container-box=999448c966b7 v-destroy=50057cac0a3f v-class-names=c1abf26bc7be v-styles=a36fe30a104b v-anchor=5f41c4296e97 v-anchor-none=eac202b68984 -->
