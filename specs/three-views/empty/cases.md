# Three views: Empty, scenarios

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
| basic-1 | typical | `basic`, `description` (api), `image` (api) | Look at the example | the picture over the text, both in the middle | ok |
| basic-2 | typical | `basic`, `description` (api), `image` (api) | Use the example: press what can be pressed | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `description` (api), `image` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only] | `basic` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice | no error | ok |
| simple-1 | typical | `simple`, `image` (api) | Look at the example | the picture over the text, both in the middle | ok |
| simple-2 | typical | `simple`, `image` (api) | Use the example: press what can be pressed | it does what it says | ok |
| simple-3 | middle | `simple` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| simple-4 | edge [rtl] | `simple`, `image` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| simple-5 | edge [forced-colors, keyboard-only] | `simple` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| simple-6 | edge [zoom-200, large-font] | `simple` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| simple-7 | edge [double-click, rapid] | `simple` | Every button pressed twice | no error | ok |
| picture-1 | typical | `picture`, `image` (api), `description` (api) | Look at the example | the picture over the text, both in the middle | ok |
| picture-2 | typical | `picture`, `image` (api), `description` (api) | Use the example: press what can be pressed | it does what it says | ok |
| picture-3 | middle | `picture` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| picture-4 | edge [rtl] | `picture`, `image` (api), `description` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| picture-5 | edge [forced-colors, keyboard-only] | `picture` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| picture-6 | edge [zoom-200, large-font] | `picture` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| picture-7 | edge [double-click, rapid] | `picture` | Every button pressed twice | no error | ok |
| actions-1 | typical | `actions`, `description` (api), `children` (api) | Look at the example | the picture over the text, both in the middle | ok |
| actions-2 | typical | `actions`, `description` (api), `children` (api) | Use the example: press what can be pressed | it does what it says | ok |
| actions-3 | middle | `actions` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| actions-4 | edge [rtl] | `actions`, `description` (api), `children` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| actions-5 | edge [forced-colors, keyboard-only] | `actions` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| actions-6 | edge [zoom-200, large-font] | `actions` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| actions-7 | edge [double-click, rapid] | `actions` | Every button pressed twice | no error | ok |
| no-description-1 | typical | `no-description`, `description` (api), `imageAlt` (api), `image` (api) | Look at the example | the picture over the text, both in the middle | ok |
| no-description-2 | typical | `no-description`, `description` (api), `imageAlt` (api), `image` (api) | Use the example: press what can be pressed | it does what it says | ok |
| no-description-3 | middle | `no-description` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| no-description-4 | edge [rtl] | `no-description`, `description` (api), `imageAlt` (api), `image` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| no-description-5 | edge [forced-colors, keyboard-only] | `no-description` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| no-description-6 | edge [zoom-200, large-font] | `no-description` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| no-description-7 | edge [double-click, rapid] | `no-description` | Every button pressed twice | no error | ok |
| list-1 | typical | `list`, `image` (api) | Look at the example | the picture over the text, both in the middle | ok |
| list-2 | typical | `list`, `image` (api) | Use the example: press what can be pressed | it does what it says | ok |
| list-3 | middle | `list` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| list-4 | edge [rtl] | `list`, `image` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| list-5 | edge [forced-colors, keyboard-only] | `list` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| list-6 | edge [zoom-200, large-font] | `list` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| list-7 | edge [double-click, rapid] | `list` | Every button pressed twice | no error | ok |
| select-1 | typical | `select`, `image` (api) | Look at the example | the picture over the text, both in the middle | ok |
| select-2 | typical | `select`, `image` (api) | Use the example: press what can be pressed | it does what it says | ok |
| select-3 | middle | `select` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| select-4 | edge [rtl] | `select`, `image` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| select-5 | edge [forced-colors, keyboard-only] | `select` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| select-6 | edge [zoom-200, large-font] | `select` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| select-7 | edge [double-click, rapid] | `select` | Every button pressed twice | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `style` (api), `class` (api) | Look at the example | the picture over the text, both in the middle | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `style` (api), `class` (api) | Use the example: press what can be pressed | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | the picture and the text take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `style` (api), `class` (api) | The page in `dir="rtl"`, used | nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only] | `semantic` | Forced colors, Tab through what takes focus | the picture and the text are seen, every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice | no error | ok |
| v-description-texts | edge [empty, only-spaces, long-text, no-spaces, rtl] | `description` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew | the long ones wrap | ok |
| v-description-numbers | edge [zero, negative, huge, wrong-value] | `description` (api) | 0, -1 and 1000000 as numbers | each is drawn as a text | ok |
| v-description-live | edge [live-change, wrong-value] | `description` (api) | From a text to `false` | the text goes and the picture gets a name | ok |
| v-description-narrow | edge [long-item, long-text] | `description` (api) | In a flex row and a column of 60 px | it keeps to its place | ok |
| v-image-wrong | edge [wrong-value, empty, only-spaces, long-text, rtl] | `image` (api) | An address with no picture, an empty one, spaces | the text stays under the room of the picture | ok |
| v-image-sizes | edge [long-item] | `image` (api) | A picture of 900 by 60 px, an icon of 300 px in a snippet, 1 by 1 | each is in its room and not over the text | ok |
| v-image-live | edge [live-change, rapid] | `image` (api) | Switched five times | the other picture | ok |
| v-alt | edge [empty, only-spaces, long-text, no-spaces, rtl] | `imageAlt` (api) | An empty name, spaces, a sentence, a word, Hebrew | the look is the same | ok |
| v-alt-live | edge [live-change] | `imageAlt` (api) | Changed | the new name | ok |
| v-children | edge [long-text, long-item] | `children` (api) | A long button, six buttons | they wrap in the middle | ok |
| v-children-none | edge [no-items, live-change] | `children` (api) | Actions that go | no gap is left | ok |
| v-class-names | edge [empty, wrong-value] | `classNames` (api) | Empty names, an unknown part | no error | ok |
| v-class-names-live | edge [live-change] | `classNames` (api) | Changed | the new class | ok |
| v-styles | edge [zero, large-font] | `styles` (api) | A picture of 300 px and of 0, letters of 28 px | the picture grows, the text stays under it | ok |
| v-styles-live | edge [live-change] | `styles` (api) | Taken away | the usual look | ok |
| v-style | edge [empty, only-spaces, wrong-value, large-font, long-text, rtl] | `style` (api) | An empty style, spaces, a wrong one, 28 px letters, `direction: rtl` | no error | ok |
| v-class | edge [empty, only-spaces] | `class` (api) | An empty class, spaces | the usual look | ok |

<!-- three-views runs: basic-1=491df16704c1 basic-2=8303434fc4f8 basic-3=018ddfaaa08a basic-4=5d9803a0e3ae basic-5=63a0a2e1a23a basic-6=6827fa596697 basic-7=ed44c91e2e31 simple-1=14616a9cee09 simple-2=78d6720dfe24 simple-3=4946c1f993c9 simple-4=5ecc2b0e40e7 simple-5=67834a462059 simple-6=1da83ba9cb48 simple-7=12ec24cf1b58 picture-1=447ee58650aa picture-2=ba232e45ae93 picture-3=aa0973c67088 picture-4=5c8c36566068 picture-5=b602d4afb040 picture-6=5cd43d50ecc5 picture-7=dbe5176c34bc actions-1=3d2018f139b1 actions-2=be7bd616ff54 actions-3=a6ef4e046db5 actions-4=b71541cc8d28 actions-5=afceb75151c5 actions-6=013fd13ff8ee actions-7=966851b9a29c no-description-1=84f24cd7c072 no-description-2=8aa8e8f59a7b no-description-3=609b52ef13c6 no-description-4=67d529b47647 no-description-5=1984e6f92eb0 no-description-6=a7392c690701 no-description-7=225015f22004 list-1=dfcbe35683f3 list-2=617b69820a67 list-3=5b260bee64e4 list-4=b8d641ffcf75 list-5=3041a42ce55e list-6=f10769014f36 list-7=1d5a4e6d5c8d select-1=63fe0da70a54 select-2=d62b7a0b404e select-3=e9cae768a819 select-4=b1629205f647 select-5=180a3dd15a15 select-6=4bfbbe3bbc43 select-7=25d71e08d283 semantic-1=c5203604d51c semantic-2=5b1ed1f2c25a semantic-3=8cd610e21deb semantic-4=e86cc519e816 semantic-5=b0ecd39f644c semantic-6=81d55fc19959 semantic-7=9feb45fd8bea v-description-texts=3945b741bea1 v-description-numbers=b1124664751e v-description-live=db5d966286e0 v-description-narrow=24d4a1b030a9 v-image-wrong=37c9abf65207 v-image-sizes=2b0f74fd448c v-image-live=eae68c49a5fa v-alt=da72b00dd5d6 v-alt-live=1ae5a2329a18 v-children=93e592fac7f5 v-children-none=eca56ca6ca8c v-class-names=b84498060e61 v-class-names-live=401ff90aa2c1 v-styles=954439f9a4fe v-styles-live=4e0cd58d091a v-style=dc5164238ee5 v-class=3487ea657595 -->
