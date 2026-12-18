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

<!-- three-views runs: basic-1=cad23e3457a3 basic-2=b460165d259b basic-3=4aa0f1bb4ece basic-4=41df8b563c23 basic-5=9e01a85a829f basic-6=e12ac547cf51 simple-1=9b72b654aefd simple-2=df177834c36d simple-3=3068d9e07b35 simple-4=252683012cda simple-5=ac1502ef0af1 simple-6=e06e5b418dd7 variant-1=8e2e5b377a05 variant-2=2b34532b6902 variant-3=540a0dcb064d variant-4=97000506cfad variant-5=430d1b6eeb73 variant-6=6ebee3d9fdfa cover-1=e59349057edc cover-2=27f25c51f9f6 cover-3=68b9a6fdb616 cover-4=adedc07d04c3 cover-5=4fa7f9c46aaa cover-6=9848e1155028 meta-1=1aeda45777cf meta-2=747e4c6a172d meta-3=fc932196c480 meta-4=8efe5a7c77df meta-5=9730c72c225e meta-6=ec60c342a428 actions-1=d143b8cf83cd actions-2=835773a8f656 actions-3=66be0cbd8c6e actions-4=49c27df0d660 actions-5=21b2e3fd6d91 actions-6=27deec49b481 hoverable-1=9e8d877aa1aa hoverable-2=bac89659fae7 hoverable-3=1d3145db8c5b hoverable-4=c8206c34e1c1 hoverable-5=a8c54c8bd512 hoverable-6=bd4a1fe10d14 columns-1=3b02820ebbb6 columns-2=6c97eea0796b columns-3=3211359de277 columns-4=115678ce98c4 columns-5=822f2cab4b2f columns-6=a7b82c05fac4 loading-1=b70af18055c3 loading-2=b92f59fee2bc loading-3=63fd119cdbe4 loading-4=06a8734cb57c loading-5=400207f874a6 loading-6=5acaf30cbd15 cells-1=d3eefd063b31 cells-2=6796cd194f88 cells-3=e33e5b05c3ce cells-4=3925aaece0d2 cells-5=f0bdcc9a17b2 cells-6=67003f5c4ed6 inner-1=abc589caf6f7 inner-2=7ca05db08dff inner-3=a0ff637bf3ae inner-4=414ad4fcba5d inner-5=3256e022aa84 inner-6=f158ec9266b5 tabs-1=92d6b63e1b56 tabs-2=f8df5bf14b70 tabs-3=3c84544c0e8a tabs-4=4935e76dbb64 tabs-5=d497ec861eb7 tabs-6=044fe728b25f tab-props-1=8522e5932d74 tab-props-2=b6aeae0d1151 tab-props-3=aecb324a3499 tab-props-4=7fe7f2a1f479 tab-props-5=9987a8a44959 tab-props-6=33a75ca79f7c long-1=5b8a9bba7127 long-2=842c13064b4c long-3=503f7417821b long-4=0079c9435deb long-5=aaab1002f4ea long-6=b3ebcb5a6a57 semantic-1=cc984380fb03 semantic-2=e487f9e1fdb1 semantic-3=5b54a4a8ba5b semantic-4=d10f28a3cb35 semantic-5=32ce5bebb31d semantic-6=4180c384ad05 hoverable-7=38aebdff4371 tabs-7=a6b030b531e6 loading-7=c944155fff00 actions-7=cd65f79445f1 meta-7=92b55276d5ad p-title-text=0494066f4463 p-title-number=0b4bfef7a15e p-extra-text=b9fb4aa1af46 p-extra-number=6ba13153b0de p-title-both=a947245b5b3c p-extra-control=eea8e4daaf86 p-cover-live=64149a1dc8db p-cover-odd=4e37421f7b51 p-actions-many=bdcd6ef8a251 p-actions-long=672da69355c6 p-children-odd=b67b634254c9 p-children-live=e5515673f656 p-size-wrong=850e1019e015 p-size-live=a7b8de32259d p-type-wrong=bb91243bdf93 p-type-deep=a4802280f18e p-variant-wrong=68d4f84bb37b p-variant-live=e05823994dac p-hoverable-live=63b45eeee3d5 p-hoverable-nested=dcd2b1d150fa p-loading-odd=2215dbe69a26 p-loading-tabs=16af9d0567c1 p-tabs-many=79a65114c812 p-tabs-live=89a63d98b532 p-key-text=239bcc6eca16 p-key-wrong=d4d6f15f57c7 p-bar-extra=30c2a5e8fe6e p-bar-extra-live=5a5eb43bf454 p-tab-props-wrong=0858aa99219c p-tab-props-live=0423811ec2ca p-api-class-live=41f451b497f3 p-api-class-empty=2d9b58690e82 p-api-styles-color=6cc556e9cd06 p-api-styles-live=1df91b8524af p-meta-class-live=537df0011885 p-meta-class-empty=993d3a1efdfa p-meta-styles-color=ea949cb78394 p-meta-styles-live=33d85f7530eb p-avatar-live=cf3ff06a833a p-avatar-huge=ee716c542705 p-meta-title=1fc5da67f2ac p-meta-title-live=a74571ddff63 p-meta-description=cf45da01715c p-meta-description-live=d7f205e7b67b p-cell-hoverable=6f584e2097b1 p-cell-raised=30165ddf2c2e p-cell-children=c720172a8a91 p-cell-children-live=e67bdd989d80 p-loading-row=a10549b5b926 p-cover-hidden=d6ee574e31c3 p-cell-high=be069496cd60 p-tabs-close=d616f06ca14d p-ring=72ef6212634b p-cell-corner=b44dd947ea87 layout-row=49e6bbb5fdf3 -->
