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

<!-- three-views runs: basic-1=842c91d955b1 basic-2=6ac1b2069248 basic-3=626c2ab3c3c6 basic-4=2080bf9e25cd basic-5=ec84021cc1cf basic-6=70c0bb8f2268 basic-7=5777bf9b3320 trigger-1=ab8943a79ec1 trigger-2=3c80773cee2f trigger-3=2584920c6d2f trigger-4=a7d5116fa82b trigger-5=02f3e9820e22 trigger-6=c0bf15ffc275 trigger-7=907ee6f6461d placement-1=e7b0a2ff60a8 placement-2=932c20567a69 placement-3=e8c5b9f2cfaa placement-4=1f18fb2226dc placement-5=297c20d44da8 placement-6=131f8c437286 placement-7=dceaa7b5a1c6 arrow-1=0d0646b074a2 arrow-2=54315c4753d8 arrow-3=7f67ba2c9dc9 arrow-4=547bb2ad1ed5 arrow-5=1eb4784aaa24 arrow-6=2903ce8d428b arrow-7=6d4524c8ad1e control-1=25fa30386f9b control-2=a3acec4a2f23 control-3=2e2d028da5fe control-4=b6c677b3e39c control-5=bac96e4c08a6 control-6=5239564fd869 control-7=68d8ff236d9a hover-click-1=5a735c35c0b5 hover-click-2=fec814c6040d hover-click-3=6300177b2b59 hover-click-4=bca3f66583ff hover-click-5=b839e1d2dbef hover-click-6=877bc6c99043 hover-click-7=e3a223c7ec00 content-1=2ca6d628aaa2 content-2=33938a25aaab content-3=27bd385745a7 content-4=4f8d115fd1b5 content-5=fff26551a1cf content-6=83fd9c43a34e content-7=bc24b46e7ae3 keyboard-1=55af7027a9fd keyboard-2=c1fdb063633c keyboard-3=dffb4691a9b8 keyboard-4=1483a0e289ca keyboard-5=cffcdaacbeb8 keyboard-6=2b6468bdd3f6 keyboard-7=7e348aba3ee1 color-1=5bc600c937d4 color-2=40d89d8f15f4 color-3=fb953a0bf681 color-4=6c1ed1f21da3 color-5=33b819b4cdd9 color-6=5e7a15ef454e color-7=da38b1ec69ca behavior-1=dda0c25df3f0 behavior-2=e022dd5ad552 behavior-3=d102308c1e69 behavior-4=a7cab8f8cdfb behavior-5=749200987061 behavior-6=8c1d65539de8 behavior-7=37c76c75d9dd semantic-1=5e32e9b38456 semantic-2=0b9da3ac9ad3 semantic-3=ef80a99ccebb semantic-4=534a1a32c077 semantic-5=4b440caed1c2 semantic-6=8b68a6a215fc semantic-7=8de6cbc69e38 v-title-texts=3e0289515ad1 v-title-live=85f033cc9e30 v-content-texts=242c97c75795 v-content-live=ed104c7f337e v-title-numbers=3a5b854b9923 v-content-numbers=1bca190f7d72 v-onopenchange=07f85268468e v-onopenchange-kept=52896334e856 v-content-tall=ff58b451e4f3 v-children=0da1915975f9 v-children-live=312196449102 v-open=7cf2f63c5add v-open-empty=c76652978448 v-placement-wrong=2c212d4dbb0f v-placement-live=72a302c628b0 v-placement-long=c6693d6fd45d v-trigger=8adf8bf0a85a v-trigger-live=5706a07de22f v-enter=c873dc437f1a v-enter-huge=f16909516be6 v-leave=0f888d1ad825 v-leave-huge=355acc71a7cf v-arrow-live=f0b4f23362db v-arrow-small=fee868def29e v-adjust=e95a228aba61 v-adjust-off=e381213c8214 v-color=3d0d9739da9d v-color-live=eab5bb7cb1fa v-z=315b748f67f7 v-z-live=ce054ac773d0 v-container=1ad13630f83f v-container-box=1b0a49e01aca v-destroy=bcf0b45f8cff v-class-names=73534aaafcd8 v-styles=f1555f250320 v-anchor=2eb64a440574 v-anchor-none=b5ccd1b8e30e -->
