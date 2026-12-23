# Three views: Spin, scenarios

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
| basic-1 | typical | `basic`, `spinning` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `spinning` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `spinning` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| sizes-1 | typical | `sizes`, `size` (api) | Look at the example | every part in its place, nothing cut | ok |
| sizes-2 | typical | `sizes`, `size` (api) | Use the example as it is meant | it does what it says | ok |
| sizes-3 | middle | `sizes` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sizes-4 | edge [rtl] | `sizes`, `size` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| sizes-5 | edge [forced-colors, keyboard-only, tab-back] | `sizes` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sizes-6 | edge [zoom-200, large-font] | `sizes` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sizes-7 | edge [double-click, rapid] | `sizes` | Every button pressed twice at once | no error | ok |
| embedded-1 | typical | `embedded`, `spinning` (api), `children` (api) | Look at the example | every part in its place, nothing cut | ok |
| embedded-2 | typical | `embedded`, `spinning` (api), `children` (api) | Use the example as it is meant | it does what it says | ok |
| embedded-3 | middle | `embedded` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| embedded-4 | edge [rtl] | `embedded`, `spinning` (api), `children` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| embedded-5 | edge [forced-colors, keyboard-only, tab-back] | `embedded` | Tab through the example in forced colors and back | every stop has an outline | ok |
| embedded-6 | edge [zoom-200, large-font] | `embedded` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| embedded-7 | edge [double-click, rapid] | `embedded` | Every button pressed twice at once | no error | ok |
| description-1 | typical | `description`, `description` (api) | Look at the example | every part in its place, nothing cut | ok |
| description-2 | typical | `description`, `description` (api) | Use the example as it is meant | it does what it says | ok |
| description-3 | middle | `description` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| description-4 | edge [rtl] | `description`, `description` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| description-5 | edge [forced-colors, keyboard-only, tab-back] | `description` | Tab through the example in forced colors and back | every stop has an outline | ok |
| description-6 | edge [zoom-200, large-font] | `description` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| description-7 | edge [double-click, rapid] | `description` | Every button pressed twice at once | no error | ok |
| delay-1 | typical | `delay`, `delay` (api) | Look at the example | every part in its place, nothing cut | ok |
| delay-2 | typical | `delay`, `delay` (api) | Use the example as it is meant | it does what it says | ok |
| delay-3 | middle | `delay` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| delay-4 | edge [rtl] | `delay`, `delay` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| delay-5 | edge [forced-colors, keyboard-only, tab-back] | `delay` | Tab through the example in forced colors and back | every stop has an outline | ok |
| delay-6 | edge [zoom-200, large-font] | `delay` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| delay-7 | edge [double-click, rapid] | `delay` | Every button pressed twice at once | no error | ok |
| indicator-1 | typical | `indicator`, `indicator` (api) | Look at the example | every part in its place, nothing cut | ok |
| indicator-2 | typical | `indicator`, `indicator` (api) | Use the example as it is meant | it does what it says | ok |
| indicator-3 | middle | `indicator` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| indicator-4 | edge [rtl] | `indicator`, `indicator` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| indicator-5 | edge [forced-colors, keyboard-only, tab-back] | `indicator` | Tab through the example in forced colors and back | every stop has an outline | ok |
| indicator-6 | edge [zoom-200, large-font] | `indicator` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| indicator-7 | edge [double-click, rapid] | `indicator` | Every button pressed twice at once | no error | ok |
| percent-1 | typical | `percent`, `percent` (api) | Look at the example | every part in its place, nothing cut | ok |
| percent-2 | typical | `percent`, `percent` (api) | Use the example as it is meant | it does what it says | ok |
| percent-3 | middle | `percent` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| percent-4 | edge [rtl] | `percent`, `percent` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| percent-5 | edge [forced-colors, keyboard-only, tab-back] | `percent` | Tab through the example in forced colors and back | every stop has an outline | ok |
| percent-6 | edge [zoom-200, large-font] | `percent` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| percent-7 | edge [double-click, rapid] | `percent` | Every button pressed twice at once | no error | ok |
| fullscreen-1 | typical | `fullscreen`, `fullscreen` (api) | Look at the example | every part in its place, nothing cut | ok |
| fullscreen-2 | typical | `fullscreen`, `fullscreen` (api) | Use the example as it is meant | it does what it says | ok |
| fullscreen-3 | middle | `fullscreen` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| fullscreen-4 | edge [rtl] | `fullscreen`, `fullscreen` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| fullscreen-5 | edge [forced-colors, keyboard-only, tab-back] | `fullscreen` | Tab through the example in forced colors and back | every stop has an outline | ok |
| fullscreen-6 | edge [zoom-200, large-font] | `fullscreen` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| fullscreen-7 | edge [double-click, rapid] | `fullscreen` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `class` (api), `style` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a column of 90 px, in a line of text, in a grid | it keeps to its place | ok |
| v-spinning | edge [wrong-value] | `spinning` (api) | The values `undefined`, `null`, `'x'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-spinning-live | edge [live-change, rapid] | `spinning` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-delay | edge [zero, negative, huge, wrong-value] | `delay` (api) | 0, -5, 1000000 and not a number | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-delay-live | edge [live-change, rapid] | `delay` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size | edge [wrong-value, empty] | `size` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-live | edge [live-change, rapid] | `size` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-description | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, no-items, long-item] | `description` (api) | Every text, a snippet with a sentence, an empty one, a picture | they wrap, the content under them keeps its place | ok |
| v-description-live | edge [live-change, rapid] | `description` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-indicator | edge [long-item, no-items] | `indicator` (api) | The values `none`, `big` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-indicator-live | edge [live-change, rapid] | `indicator` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-percent | edge [zero, negative, huge, wrong-value] | `percent` (api) | 0, -5, 1000000, not a number, a word, auto | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-percent-live | edge [live-change, rapid] | `percent` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-fullscreen | edge [long-text] | `fullscreen` (api) | The values `true` | the text wraps over the page | ok |
| v-fullscreen-live | edge [live-change, rapid] | `fullscreen` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-children | edge [no-items, long-item, long-text] | `children` (api) | Nothing to cover, a word, a low line, a wide block that scrolls | the mark is over the content | ok |
| v-children-live | edge [live-change] | `children` (api) | The content grows | it is covered to its end | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ description: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-style | edge [empty, only-spaces, long-text, rtl, large-font] | `style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-style-live | edge [live-change, rapid] | `style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |

<!-- three-views runs: basic-1=e75f64b37d4d basic-2=1b354d92f0d7 basic-3=5eb13e9cc759 basic-4=2ca7df11d2d6 basic-5=be4ba06a41b0 basic-6=912a50fb2931 basic-7=a182bd1f4217 sizes-1=b6fdb7a77417 sizes-2=c9d509cdf65c sizes-3=3a4bf803b815 sizes-4=1d897c6f523c sizes-5=94f56d8cc45b sizes-6=e26636b03873 sizes-7=78a3789f7609 embedded-1=e2794afff606 embedded-2=b3f67a030903 embedded-3=c5e7fa894e97 embedded-4=c997d6a4a8fd embedded-5=7912da1a2a61 embedded-6=a3fd018a6a72 embedded-7=6cba19b09c0f description-1=efe0a5d9e758 description-2=dc536495ebca description-3=9c7aaf5d981f description-4=dfee067af934 description-5=18e79964a146 description-6=4a38cc7a71b6 description-7=71a1ded646b3 delay-1=759565d1e434 delay-2=090b82576aea delay-3=6a3175fdff3f delay-4=4b6b8a76e954 delay-5=d227b6fcc1ab delay-6=d231895ca7b4 delay-7=ab933a39e0ca indicator-1=b2376b7ce42a indicator-2=dc5ff3cd7627 indicator-3=b97eb6c4de70 indicator-4=38abd1dbaa09 indicator-5=73c01f953154 indicator-6=1f653d8d77f9 indicator-7=5df7c065f33e percent-1=2ffe3100ddf9 percent-2=0ce625f2dc53 percent-3=6bb9ef8cd97d percent-4=543f21dc713f percent-5=99eb2a069069 percent-6=d39995a21260 percent-7=1b374bef876b fullscreen-1=33740412d99b fullscreen-2=48a5c1074c76 fullscreen-3=d0a4b062de5f fullscreen-4=f8ddbdd543ce fullscreen-5=4e16c09ade97 fullscreen-6=90fdf7e3bba7 fullscreen-7=8e26d13c4c18 semantic-1=541467e0f377 semantic-2=f61b28685f25 semantic-3=a01ea88d2128 semantic-4=f1bbb634b490 semantic-5=300cb9e66295 semantic-6=6862a43d8365 semantic-7=3c1d06ed1ac9 places=1d9318750ec6 v-spinning=62e5ef44214b v-spinning-live=f71c3b997741 v-delay=470c5851929b v-delay-live=3c2164657898 v-size=d4c8e749def7 v-size-live=cfec12042490 v-description=ee4c7768e51d v-description-live=267932a268e6 v-indicator=c1ac85d3d58d v-indicator-live=4c6bef79d7bc v-percent=845e9e5c1ffc v-percent-live=86adea3c2cac v-fullscreen=7924b13993cd v-fullscreen-live=ebaf0ecf6d0d v-children=8b6a9344ac38 v-children-live=1a793e1899f6 v-classnames=4e8efd75e242 v-classnames-live=6602c0360c47 v-styles=a4f5cb4ef855 v-styles-live=3b05494e33b0 v-style=26455941c483 v-style-live=6be3834c27bb -->
