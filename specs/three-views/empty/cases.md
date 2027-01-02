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

<!-- three-views runs: basic-1=4c42d40e5c15 basic-2=813cd1c20cee basic-3=18b0f70679fe basic-4=d4cba05516dd basic-5=af0515998e45 basic-6=5b23e49a0ecf basic-7=71275f456526 simple-1=c2ff412a5a17 simple-2=069aef6b8930 simple-3=245ce0da3df7 simple-4=82eab757813c simple-5=f06370fda91a simple-6=9e25e87be165 simple-7=85985cd02781 picture-1=73e86c7941ff picture-2=b8fdd6d19bdd picture-3=b83c3a73835a picture-4=11cc274d0b1a picture-5=5dca33faebff picture-6=820522a0a1f4 picture-7=7a14b7fdaa56 actions-1=0ae45b2f6838 actions-2=9c812a7b4107 actions-3=ab33da544da9 actions-4=77be71922653 actions-5=e80ccb1b183c actions-6=9b74429ab9b3 actions-7=69e3ec6e5095 no-description-1=bb347e64feec no-description-2=27eaa80c7c1a no-description-3=956d46dab568 no-description-4=8fba53e65ec2 no-description-5=e34d97e3f393 no-description-6=57ae8d90ba2a no-description-7=ec7a2dc3ce3a list-1=a1ccdbcce853 list-2=c86c455d19ac list-3=d8024caed298 list-4=ff863677ef55 list-5=5ed2bf4482d8 list-6=8423a645c303 list-7=eb74d6796f72 select-1=20cedc76bb59 select-2=d3ecadbf70ad select-3=89a5f522b588 select-4=48b93fcc95a0 select-5=ccca8b5b7317 select-6=41cd6fb1ca09 select-7=f6f86f15f397 semantic-1=bb7ebe3941cb semantic-2=74101233b05b semantic-3=8013bd46f09e semantic-4=7f8526a85a38 semantic-5=e7a0f7ad94b6 semantic-6=ebea9067dc4e semantic-7=81922c71c790 v-description-texts=f8080e49eb0c v-description-numbers=b6d171c3ac20 v-description-live=43414e328424 v-description-narrow=396ee53a56b4 v-image-wrong=d18aaae9cf27 v-image-sizes=42b2371ff49d v-image-live=654c0c82de3d v-alt=c495b1798a83 v-alt-live=e15a07ac7631 v-children=1367e6166d07 v-children-none=144229947516 v-class-names=760a6d7180cd v-class-names-live=1bf5e3a8e1c1 v-styles=953234d63a31 v-styles-live=ce5f6580dd22 v-style=9a700dd940cf v-class=35a0aecfed35 -->
