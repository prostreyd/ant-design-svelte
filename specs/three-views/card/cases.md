# Three views: Card, scenarios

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
| basic-1 | typical | `basic`, `title` (api), `extra` (api), `size` (api), `children` (api) | Look at the example | a header of 56 and of 38 px, the link at its end | ok |
| basic-2 | typical | `basic`, `title` (api), `extra` (api), `size` (api), `children` (api) | Change the theme of the page there and back | a header of 56 and of 38 px, the link at its end, as before | ok |
| basic-3 | middle | `basic` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| basic-5 | edge [forced-colors] | `basic` | The example in forced colors | every card has a line around it | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| simple-1 | typical | `simple`, `children` (api) | Look at the example | only a body | ok |
| simple-2 | typical | `simple`, `children` (api) | Change the theme of the page there and back | only a body, as before | ok |
| simple-3 | middle | `simple` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| simple-4 | edge [rtl] | `simple` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| simple-5 | edge [forced-colors] | `simple` | The example in forced colors | every card has a line around it | ok |
| simple-6 | edge [zoom-200, large-font] | `simple` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| variant-1 | typical | `variant`, `variant` (api) | Look at the example | no border, a shadow | ok |
| variant-2 | typical | `variant`, `variant` (api) | Change the theme of the page there and back | no border, a shadow, as before | ok |
| variant-3 | middle | `variant` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| variant-4 | edge [rtl] | `variant` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| variant-5 | edge [forced-colors] | `variant` | The example in forced colors | every card has a line around it | ok |
| variant-6 | edge [zoom-200, large-font] | `variant` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| cover-1 | typical | `cover`, `cover` (api), `title` (meta), `description` (meta) | Look at the example | the picture is as wide as the card, its upper corners are round | ok |
| cover-2 | typical | `cover`, `cover` (api), `title` (meta), `description` (meta) | Change the theme of the page there and back | the picture is as wide as the card, its upper corners are round, as before | ok |
| cover-3 | middle | `cover` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| cover-4 | edge [rtl] | `cover` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| cover-5 | edge [forced-colors] | `cover` | The example in forced colors | every card has a line around it | ok |
| cover-6 | edge [zoom-200, large-font] | `cover` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| meta-1 | typical | `meta`, `actions` (api), `avatar` (meta) | Look at the example | three buttons with names, of equal width | ok |
| meta-2 | typical | `meta`, `actions` (api), `avatar` (meta) | Press every action | nothing moves | ok |
| meta-3 | middle | `meta` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| meta-4 | edge [rtl] | `meta` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| meta-5 | edge [forced-colors] | `meta` | The example in forced colors | every card has a line around it | ok |
| meta-6 | edge [zoom-200, large-font] | `meta` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| actions-1 | typical | `actions`, `actions` (api) | Look at the example | two actions and one | ok |
| actions-2 | typical | `actions`, `actions` (api) | Press every action | the line under the cards names the message and the action | ok |
| actions-3 | middle | `actions` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| actions-4 | edge [rtl] | `actions` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| actions-5 | edge [forced-colors] | `actions` | The example in forced colors | every card has a line around it | ok |
| actions-6 | edge [zoom-200, large-font] | `actions` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| hoverable-1 | typical | `hoverable`, `hoverable` (api) | Look at the example | the link covers the whole card | ok |
| hoverable-2 | typical | `hoverable`, `hoverable` (api) | Put the pointer on the card | it is raised and does not change its size | ok |
| hoverable-3 | middle | `hoverable` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| hoverable-4 | edge [rtl] | `hoverable` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| hoverable-5 | edge [forced-colors] | `hoverable` | The example in forced colors | every card has a line around it | ok |
| hoverable-6 | edge [zoom-200, large-font] | `hoverable` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| columns-1 | typical | `columns`, `actions` (api) | Look at the example | side by side the cards are equally high; one under another each has its own height | ok |
| columns-2 | typical | `columns`, `actions` (api) | Change the theme of the page there and back | side by side the cards are equally high; one under another each has its own height, as before | ok |
| columns-3 | middle | `columns` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| columns-4 | edge [rtl] | `columns` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| columns-5 | edge [forced-colors] | `columns` | The example in forced colors | every card has a line around it | ok |
| columns-6 | edge [zoom-200, large-font] | `columns` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| loading-1 | typical | `loading`, `loading` (api) | Look at the example | four gray lines, aria-busy | ok |
| loading-2 | typical | `loading`, `loading` (api) | Turn the switch on and off | the content, then the lines again; the card keeps its width and its header | ok |
| loading-3 | middle | `loading` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| loading-4 | edge [rtl] | `loading` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| loading-5 | edge [forced-colors] | `loading` | The example in forced colors | every card has a line around it | ok |
| loading-6 | edge [zoom-200, large-font] | `loading` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| cells-1 | typical | `cells`, `hoverable` (grid), `children` (grid) | Look at the example | six cells, two in a row, no padding | ok |
| cells-2 | typical | `cells`, `hoverable` (grid), `children` (grid) | Put the pointer on the first cell | it is raised and does not change its size | ok |
| cells-3 | middle | `cells` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| cells-4 | edge [rtl] | `cells` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| cells-5 | edge [forced-colors] | `cells` | The example in forced colors | every card has a line around it | ok |
| cells-6 | edge [zoom-200, large-font] | `cells` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| inner-1 | typical | `inner`, `type` (api) | Look at the example | two gray headers in a card with a plain one | ok |
| inner-2 | typical | `inner`, `type` (api) | Change the theme of the page there and back | two gray headers in a card with a plain one, as before | ok |
| inner-3 | middle | `inner` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| inner-4 | edge [rtl] | `inner` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| inner-5 | edge [forced-colors] | `inner` | The example in forced colors | every card has a line around it | ok |
| inner-6 | edge [zoom-200, large-font] | `inner` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| tabs-1 | typical | `tabs`, `tabList` (api), `activeTabKey` (api) | Look at the example | Ingredients is selected, Reviews disabled | ok |
| tabs-2 | typical | `tabs`, `tabList` (api), `activeTabKey` (api) | Press every tab | the content follows, the disabled one does nothing | ok |
| tabs-3 | middle | `tabs` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| tabs-4 | edge [rtl] | `tabs` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| tabs-5 | edge [forced-colors] | `tabs` | The example in forced colors | every card has a line around it | ok |
| tabs-6 | edge [zoom-200, large-font] | `tabs` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| tab-props-1 | typical | `tab-props`, `tabProps` (api), `tabBarExtraContent` (api) | Look at the example | a button beside the tabs; cards in the middle of the second bar | ok |
| tab-props-2 | typical | `tab-props`, `tabProps` (api), `tabBarExtraContent` (api) | Press Week in each card | each card has a state of its own | ok |
| tab-props-3 | middle | `tab-props` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| tab-props-4 | edge [rtl] | `tab-props` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| tab-props-5 | edge [forced-colors] | `tab-props` | The example in forced colors | every card has a line around it | ok |
| tab-props-6 | edge [zoom-200, large-font] | `tab-props` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| long-1 | typical | `long`, `title` (api), `extra` (api) | Look at the example | the first title is on one line, the headings are whole | ok |
| long-2 | typical | `long`, `title` (api), `extra` (api) | Change the theme of the page there and back | the first title is on one line, the headings are whole, as before | ok |
| long-3 | middle | `long` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| long-4 | edge [rtl] | `long` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| long-5 | edge [forced-colors] | `long` | The example in forced colors | every card has a line around it | ok |
| long-6 | edge [zoom-200, large-font] | `long` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `classNames` (meta), `styles` (meta) | Look at the example | a dashed border, a gray header | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `classNames` (meta), `styles` (meta) | Change the theme of the page there and back | a dashed border, a gray header, as before | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | the background, the lines and the texts take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic` | The example in `dir="rtl"` | the title at the right, the corner at the left, nothing past the card | ok |
| semantic-5 | edge [forced-colors] | `semantic` | The example in forced colors | every card has a line around it | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| hoverable-7 | edge [keyboard-only] | `hoverable` | Focus the link with the keyboard | the ring goes around the whole card and is not cut | ok |
| tabs-7 | edge [keyboard-only] | `tabs` | An arrow, Enter, then Tab | the next tab is selected, the focus goes to the body, its ring is whole | ok |
| loading-7 | edge [rapid, double-click] | `loading` | Press the switch twenty-one times at once | the content, once | ok |
| actions-7 | edge [keyboard-only] | `actions` | Focus each action with the keyboard | the ring is whole in its cell | ok |
| meta-7 | edge [touch-only, double-click] | `meta` | Tap the first action twice | nothing moves | ok |
| p-title-text | edge [empty, only-spaces, long-text, rtl] | `title` (api) | Odd texts | an empty one draws no header; a long one stays in the card | ok |
| p-title-number | edge [zero, negative, huge, live-change] | `title` (api) | The number 0, then nothing; -5 and a billion | it is shown, then the header goes; the others as they are | ok |
| p-extra-text | edge [empty, only-spaces, long-text, rtl] | `extra` (api) | Odd texts | an empty one draws no header; a long one stays in the card | ok |
| p-extra-number | edge [zero, negative, huge, live-change] | `extra` (api) | The number 0, then nothing; -5 and a billion | it is shown, then the header goes; the others as they are | ok |
| p-title-both | edge [no-spaces, long-item] | `title` (api) | A long title beside a long corner | both stay in the header and do not overlap | ok |
| p-extra-control | edge [long-item, many-items] | `extra` (api) | Three buttons in the corner | they wrap in the card | ok |
| p-cover-live | edge [live-change] | `cover` (api) | A picture that comes and goes | the corners of the card stay round | ok |
| p-cover-odd | edge [no-items, long-text] | `cover` (api) | Only a picture, and a text in its place | round at all corners; the text stays in the card | B3 |
| p-actions-many | edge [no-items, one-item, many-items] | `actions` (api) | No action, one, twelve | no row; one wide cell; more rows | ok |
| p-actions-long | edge [long-item, no-spaces, live-change] | `actions` (api) | Long texts and an action that goes | the texts wrap, the cells share the row again | ok |
| p-children-odd | edge [no-items, no-spaces] | `children` (api) | No content, and a word without spaces | no body; the word wraps | ok |
| p-children-live | edge [live-change, rapid] | `children` (api) | Cells and a text change places many times | the padding follows | ok |
| p-size-wrong | edge [wrong-value] | `size` (api) | A size that does not exist | the middle one | ok |
| p-size-live | edge [live-change, rapid] | `size` (api) | small and medium many times, with tabs | the header and the tabs of the last one | ok |
| p-type-wrong | edge [wrong-value] | `type` (api) | A type that does not exist | a plain card | ok |
| p-type-deep | edge [many-items, live-change] | `type` (api) | Four cards in one another | each has its own look | ok |
| p-variant-wrong | edge [wrong-value] | `variant` (api) | A variant that does not exist | a border | ok |
| p-variant-live | edge [live-change, rapid] | `variant` (api) | With a picture, many times | the picture stays as wide as the card | ok |
| p-hoverable-live | edge [live-change] | `hoverable` (api) | On, then off under the pointer | the card comes down | ok |
| p-hoverable-nested | edge [many-items] | `hoverable` (api) | A plain card in a raised one | only the outer one is raised | ok |
| p-loading-odd | edge [no-items, live-change] | `loading` (api) | Loading with no content, then cells | the lines in a padding, then cells without one | ok |
| p-loading-tabs | edge [change-while-open, rapid] | `loading` (api) | A press on a tab while the card loads | the tab is selected, the body is still its panel | ok |
| p-tabs-many | edge [no-items, one-item, many-items, long-item] | `tabList` (api) | No tabs, one, forty with a long one | no header; "…" at the end of the long bar | ok |
| p-tabs-live | edge [live-change, disabled-mix] | `tabList` (api) | The selected tab goes, then all of them | its neighbor is selected; then a plain body | ok |
| p-key-text | edge [empty, only-spaces, long-text, rtl] | `activeTabKey` (api) | Odd texts as keys | each one is selected | ok |
| p-key-wrong | edge [wrong-value, live-change] | `activeTabKey` (api) | A key that no tab has, then a right one | no panel, then the panel of the tab | ok |
| p-bar-extra | edge [empty, only-spaces, long-text, rtl] | `tabBarExtraContent` (api) | Odd texts beside the tabs | the tabs keep their room | ok |
| p-bar-extra-live | edge [live-change] | `tabBarExtraContent` (api) | The one of the card, then the one of tabProps | each is shown alone | ok |
| p-tab-props-wrong | edge [wrong-value] | `tabProps` (api) | What a card has no place for | the tabs of the card, at the top | ok |
| p-tab-props-live | edge [live-change, rapid] | `tabProps` (api) | card and line, many times | the line of the header stays one line | ok |
| p-api-class-live | edge [live-change, wrong-value] | `classNames` (api) | Classes and a part that does not exist, then none | nothing stays | ok |
| p-api-class-empty | edge [empty] | `classNames` (api) | Empty classes | as without them | ok |
| p-api-styles-color | edge [transparent, current-color] | `styles` (api) | A transparent title and a border in the color of the text | both are drawn | ok |
| p-api-styles-live | edge [live-change, wrong-value] | `styles` (api) | A size, then nonsense | the size of the component is back | ok |
| p-meta-class-live | edge [live-change, wrong-value] | `classNames` (meta) | Classes and a part that does not exist, then none | nothing stays | ok |
| p-meta-class-empty | edge [empty] | `classNames` (meta) | Empty classes | as without them | ok |
| p-meta-styles-color | edge [transparent, current-color] | `styles` (meta) | A transparent title and a border in the color of the text | both are drawn | ok |
| p-meta-styles-live | edge [live-change, wrong-value] | `styles` (meta) | A size, then nonsense | the size of the component is back | ok |
| p-avatar-live | edge [live-change] | `avatar` (meta) | An avatar that comes and goes | no room is left for it | ok |
| p-avatar-huge | edge [long-item, long-text] | `avatar` (meta) | A very wide avatar, and a text in its place | it stays in the card | B4 |
| p-meta-title | edge [empty, only-spaces, long-text, rtl] | `title` (meta) | Odd texts | an empty one draws nothing; a long one stays in the card | ok |
| p-meta-title-live | edge [zero, negative, huge, live-change] | `title` (meta) | The number 0, then nothing; -5 and a billion | it is shown, then no empty part stays; the others as they are | ok |
| p-meta-description | edge [empty, only-spaces, long-text, rtl] | `description` (meta) | Odd texts | an empty one draws nothing; a long one stays in the card | ok |
| p-meta-description-live | edge [zero, negative, huge, live-change] | `description` (meta) | The number 0, then nothing; -5 and a billion | it is shown, then no empty part stays; the others as they are | ok |
| p-cell-hoverable | edge [live-change] | `hoverable` (grid) | Turned off under the pointer | the cell comes down | ok |
| p-cell-raised | edge [many-items] | `hoverable` (grid) | The pointer on a cell in the middle of nine | its shadow lies over its neighbors | ok |
| p-cell-children | edge [no-items, no-spaces] | `children` (grid) | No content, and a word without spaces | an empty cell; the word wraps in its cell | ok |
| p-cell-children-live | edge [live-change, rapid, many-items] | `children` (grid) | Cells added and removed many times | three in a row, the lines stay | ok |
| p-loading-row | edge [live-change, no-items] | `loading` (api) | Loading in a flex row and in an `inline-block`, then loaded | the lines are seen; then the card is as wide as its content | B5 |
| p-cover-hidden | edge [live-change] | `cover` (api) | A picture that is hidden, then shown | no room is kept for it | B6 |
| p-cell-high | edge [one-item, many-items] | `children` (grid) | One cell and four in a card of 260 px with actions | the cells reach the actions, one line there | B7 |
| p-tabs-close | edge [no-items, keyboard-only] | `tabProps` (api) | Close every closable tab with Delete, then Enter on "+" | the focus goes to "+", and a new tab is the panel of the body | B8 |
| p-ring | edge [keyboard-only] | `children` (api) | The focus on a body of filled cells with actions under it | the ring is whole on its four sides | B9 |
| p-cell-corner | edge [rapid, touch-only] | `hoverable` (grid) | The pointer on each cell in turn, then a scroll of the body asked by a script | a corner cell takes the round corner; the cells do not move | B10 |
| layout-row | edge [long-text, no-spaces] | `title` (api), `children` (api) | Cards in a crowded flex row, in a low box with a scroll, with a margin, in a grid of two | they share the row, the body scrolls, the actions stay in the card | ok |

<!-- three-views runs: basic-1=7f58a8421600 basic-2=74aa5c770d76 basic-3=9a3679620016 basic-4=4a6510b49c65 basic-5=7eaa1270d28e basic-6=619113c0daa2 simple-1=a281afddfe68 simple-2=74ecdf872cca simple-3=006052eb5ea6 simple-4=b267ffcc5dfa simple-5=afd0c71c4add simple-6=8287e06913f1 variant-1=182b744af3ff variant-2=483a1ad903ee variant-3=b9aabf613a5e variant-4=d988b6a98ec0 variant-5=2290e47e72ca variant-6=d37c6f3affd6 cover-1=8a3288bc83cc cover-2=944b20db7b65 cover-3=2c0cfc10028a cover-4=2cfb766786d3 cover-5=8a84a81220cd cover-6=e265b989fa7f meta-1=62d5a1e68434 meta-2=9ff38631eff1 meta-3=43a257349b43 meta-4=8b9e99d0ca8e meta-5=b5ec32831b5e meta-6=12fb5b1037ba actions-1=435e406422e4 actions-2=492371642f0c actions-3=a76d51421e29 actions-4=0083ad160308 actions-5=107c69f98481 actions-6=7661e6130143 hoverable-1=8f5f2b27fed8 hoverable-2=88fe5abcf420 hoverable-3=304d3f846253 hoverable-4=9bc002451f2a hoverable-5=b37bb99b0307 hoverable-6=c7864f25914d columns-1=c52b61236d0b columns-2=517cb6fdaec0 columns-3=61b8d819dbee columns-4=848e06f93ba9 columns-5=f079da81ffae columns-6=5e0bdc6cbc83 loading-1=a5be15cbeaa9 loading-2=be42b07c429f loading-3=a5229c08bf36 loading-4=c609bacc7baf loading-5=06b2ae1ff42f loading-6=75ad97f13605 cells-1=4776634fdb95 cells-2=df2e49ba89ee cells-3=703ff133b21b cells-4=131c1d0a7a35 cells-5=6346634476bc cells-6=60004255b2ef inner-1=2dd6bd9364bc inner-2=53de6e7e5e7b inner-3=3bdfaa312647 inner-4=fb0ab278df12 inner-5=73897fd23d40 inner-6=755a0f8464f4 tabs-1=a32b0bf18acf tabs-2=449898b8e3f9 tabs-3=ec7a7554693e tabs-4=8e1c2793ed5e tabs-5=aece1374533d tabs-6=410cf6432956 tab-props-1=d98e592033c5 tab-props-2=fffc25b60a87 tab-props-3=e43d672b1a2f tab-props-4=1595d1aabc43 tab-props-5=61c0008f79c0 tab-props-6=b447143ebf3e long-1=b50e6820fdc6 long-2=2ce2a19fb3cf long-3=f07d02fcdca6 long-4=ccaf2451cf32 long-5=a2cbf6d3493c long-6=745a4844c994 semantic-1=90c99f0c8f94 semantic-2=588258c416b6 semantic-3=bdeea838ad44 semantic-4=89c852e46433 semantic-5=ee260964b9c6 semantic-6=e749790e2917 hoverable-7=a5a5251d1ae1 tabs-7=d270f7580701 loading-7=ba662c36ef14 actions-7=51c6faaec2cc meta-7=4bad7575a819 p-title-text=bc9b73c10a50 p-title-number=fb39566dc00b p-extra-text=f35986ef9885 p-extra-number=440f35b2c270 p-title-both=a70897ec6347 p-extra-control=f908a9fd8c71 p-cover-live=25be8204e161 p-cover-odd=5eab47a3d28f p-actions-many=073b48b76496 p-actions-long=016f28499a19 p-children-odd=9031a44d2a5e p-children-live=aecb7c5c5905 p-size-wrong=3f5c74ed98fe p-size-live=2815d14faa2e p-type-wrong=a538447363df p-type-deep=4353ff61c72e p-variant-wrong=b523f8d65cc5 p-variant-live=ba8f1c3744e3 p-hoverable-live=c800ad973ac2 p-hoverable-nested=7e06804509c1 p-loading-odd=f10114bef6d1 p-loading-tabs=5547e31c07cd p-tabs-many=a59193ed6fb5 p-tabs-live=24e90c582e88 p-key-text=c5be79c3a97e p-key-wrong=a9ad923764c2 p-bar-extra=78b4acfd2e3a p-bar-extra-live=e76a7c98fc15 p-tab-props-wrong=dd7347ae9dc2 p-tab-props-live=0f936ef40b98 p-api-class-live=eb3c1fd233ba p-api-class-empty=d69332ec0472 p-api-styles-color=b0a9d8ad8faf p-api-styles-live=70e4f1357ef4 p-meta-class-live=5445e7c1e456 p-meta-class-empty=1ab5334fde23 p-meta-styles-color=e84c39f0d5f4 p-meta-styles-live=204bfc3545d7 p-avatar-live=8a2fd80bdc8c p-avatar-huge=29d7486b9e77 p-meta-title=b4b099ec94c6 p-meta-title-live=b44c70b4a9c6 p-meta-description=2a88b2ad4231 p-meta-description-live=1f02d9256617 p-cell-hoverable=e65e68d7c11f p-cell-raised=b2114d88ad4a p-cell-children=feeba39c2cfe p-cell-children-live=c08e9fa1dabd p-loading-row=3559ed1cbe5a p-cover-hidden=25b1cbcb0131 p-cell-high=baedbe53d56b p-tabs-close=56ab74dbf352 p-ring=13526e37ef12 p-cell-corner=d2411dc3c993 layout-row=8e1adf99fa6c -->
