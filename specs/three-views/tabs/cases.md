# Three views: Tabs, scenarios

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
| basic-1 | typical | `basic`, `children` (api), `key` (pane), `label` (pane), `children` (pane) | Look at the example | three tabs, the first selected | ok |
| basic-2 | typical | `basic`, `children` (api), `key` (pane), `label` (pane), `children` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| basic-3 | middle | `basic` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| basic-5 | edge [forced-colors] | `basic` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| basic-7 | edge [keyboard-only] | `basic` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| items-1 | typical | `items`, `items` (api), `activeKey` (api), `disabled` (pane) | Look at the example | the second tab is selected, the third disabled | ok |
| items-2 | typical | `items`, `items` (api), `activeKey` (api), `disabled` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| items-3 | middle | `items` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| items-4 | edge [rtl] | `items` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| items-5 | edge [forced-colors] | `items` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| items-6 | edge [zoom-200, large-font] | `items` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| items-7 | edge [keyboard-only] | `items` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| icon-1 | typical | `icon`, `icon` (pane) | Look at the example | an icon before each label, hidden from a screen reader | ok |
| icon-2 | typical | `icon`, `icon` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| icon-3 | middle | `icon` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| icon-4 | edge [rtl] | `icon` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| icon-5 | edge [forced-colors] | `icon` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| icon-6 | edge [zoom-200, large-font] | `icon` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| icon-7 | edge [keyboard-only] | `icon` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| size-1 | typical | `size`, `size` (api) | Look at the example | the bars are 38, 46 and 56 px high | ok |
| size-2 | typical | `size`, `size` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| size-3 | middle | `size` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| size-4 | edge [rtl] | `size` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| size-5 | edge [forced-colors] | `size` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| size-7 | edge [keyboard-only] | `size` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| card-1 | typical | `card`, `type` (api) | Look at the example | the bars are 32, 40 and 48 px high | ok |
| card-2 | typical | `card`, `type` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| card-3 | middle | `card` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| card-4 | edge [rtl] | `card` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| card-5 | edge [forced-colors] | `card` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| card-6 | edge [zoom-200, large-font] | `card` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| card-7 | edge [keyboard-only] | `card` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| editable-1 | typical | `editable`, `type` (api), `closable` (pane) | Look at the example | two crosses and the add button; Home has no cross | ok |
| editable-2 | typical | `editable`, `type` (api), `closable` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| editable-3 | middle | `editable` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| editable-4 | edge [rtl] | `editable` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| editable-5 | edge [forced-colors] | `editable` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| editable-6 | edge [zoom-200, large-font] | `editable` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| editable-7 | edge [keyboard-only] | `editable` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| editable-8 | edge [rapid, many-items] | `editable` | Press "+" twenty times, then Delete until Home is left | every new tab is in view, "+" never leaves, the focus is kept | ok |
| many-1 | typical | `many`, `activeKey` (api) | Look at the example | chapter 9 is in view, "…" is there | ok |
| many-2 | typical | `many`, `activeKey` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| many-3 | middle | `many` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| many-4 | edge [rtl] | `many` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| many-5 | edge [forced-colors] | `many` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| many-6 | edge [zoom-200, large-font] | `many` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| many-7 | edge [keyboard-only] | `many` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| many-8 | edge [rapid, change-while-open] | `many` | Open "…", scroll the bar under it, choose the last one | the list follows the bar; the chosen tab is in view | ok |
| more-1 | typical | `more`, `more` (api) | Look at the example | "…" is there | ok |
| more-2 | typical | `more`, `more` (api) | Find a city that is hidden and choose it | the city is selected, its tab is in view | ok |
| more-3 | middle | `more` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| more-4 | edge [rtl] | `more` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| more-5 | edge [forced-colors] | `more` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| more-6 | edge [zoom-200, large-font] | `more` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| more-7 | edge [keyboard-only] | `more` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| more-8 | edge [escape-midway, only-spaces] | `more` | Type spaces, then Escape | all the hidden cities, then the list is closed and the focus is on "…" | ok |
| placement-1 | typical | `placement`, `tabPlacement` (api) | Look at the example | a column before the panel | ok |
| placement-2 | typical | `placement`, `tabPlacement` (api) | Choose every side in both types | the bar goes to each side, nothing is cut | ok |
| placement-3 | middle | `placement` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| placement-5 | edge [forced-colors] | `placement` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| placement-7 | edge [keyboard-only] | `placement` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| centered-1 | typical | `centered`, `centered` (api) | Look at the example | the same room at both ends | ok |
| centered-2 | typical | `centered`, `centered` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| centered-3 | middle | `centered` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| centered-4 | edge [rtl] | `centered` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| centered-5 | edge [forced-colors] | `centered` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| centered-6 | edge [zoom-200, large-font] | `centered` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| centered-7 | edge [keyboard-only] | `centered` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| indicator-1 | typical | `indicator`, `indicator` (api) | Look at the example | the strip is 20 px shorter than its tab | ok |
| indicator-2 | typical | `indicator`, `indicator` (api) | Choose each align | the strip goes to the start, the middle and the end | ok |
| indicator-3 | middle | `indicator` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| indicator-4 | edge [rtl] | `indicator` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| indicator-5 | edge [forced-colors] | `indicator` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| indicator-6 | edge [zoom-200, large-font] | `indicator` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| indicator-7 | edge [keyboard-only] | `indicator` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| extra-1 | typical | `extra`, `tabBarExtraContent` (api) | Look at the example | a button at the end of both bars | ok |
| extra-2 | typical | `extra`, `tabBarExtraContent` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| extra-3 | middle | `extra` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| extra-4 | edge [rtl] | `extra` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| extra-5 | edge [forced-colors] | `extra` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| extra-6 | edge [zoom-200, large-font] | `extra` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| extra-7 | edge [keyboard-only] | `extra` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| bar-1 | typical | `bar`, `renderTabBar` (api), `tabBarStyle` (api), `tabBarGutter` (api) | Look at the example | no gray line in the second bar, 12 px between the tabs of the third | ok |
| bar-2 | typical | `bar`, `renderTabBar` (api), `tabBarStyle` (api), `tabBarGutter` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| bar-3 | middle | `bar` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| bar-4 | edge [rtl] | `bar` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| bar-5 | edge [forced-colors] | `bar` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| bar-6 | edge [zoom-200, large-font] | `bar` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| bar-7 | edge [keyboard-only] | `bar` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| panels-1 | typical | `panels`, `animated` (api), `destroyOnHidden` (api), `destroyOnHidden` (pane) | Look at the example | a field in both panels | ok |
| panels-2 | typical | `panels`, `animated` (api), `destroyOnHidden` (api), `destroyOnHidden` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| panels-3 | middle | `panels` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| panels-4 | edge [rtl] | `panels` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| panels-5 | edge [forced-colors] | `panels` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| panels-6 | edge [zoom-200, large-font] | `panels` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| panels-7 | edge [keyboard-only] | `panels` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| guard-1 | typical | `guard`, `activeKey` (api) | Look at the example | the first step, no message | ok |
| guard-2 | typical | `guard`, `activeKey` (api) | Go to Payment before and after the switch | a message first, then the panel | ok |
| guard-3 | middle | `guard` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| guard-4 | edge [rtl] | `guard` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| guard-5 | edge [forced-colors] | `guard` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| guard-6 | edge [zoom-200, large-font] | `guard` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| guard-7 | edge [keyboard-only] | `guard` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| guard-8 | edge [rapid, double-click] | `guard` | Press Payment fifteen times at once | the first step stays | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | a thick strip, a dashed box, an italic text | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| semantic-5 | edge [forced-colors] | `semantic` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| semantic-7 | edge [keyboard-only] | `semantic` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| icons-1 | typical | `icons`, `hideAdd` (api), `addIcon` (api), `removeIcon` (api), `closeIcon` (pane) | Look at the example | two crosses with icons of their own, no cross on the third tab | ok |
| icons-2 | typical | `icons`, `hideAdd` (api), `addIcon` (api), `removeIcon` (api), `closeIcon` (pane) | Turn hideAdd on | no add button, nothing else changes | ok |
| icons-3 | middle | `icons` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| icons-4 | edge [rtl] | `icons` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| icons-5 | edge [forced-colors] | `icons` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| icons-6 | edge [zoom-200, large-font] | `icons` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| icons-7 | edge [keyboard-only] | `icons` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| bar-8 | edge [touch-only] | `bar`, `renderTabBar` (api) | Scroll the box with a finger, then tap the other tab | the title goes away, the bar stops at the top of the box, the page does not move | ok |
| many-9 | edge [touch-only] | `many` | Swipe the bar back, then drag up over it | the bar follows the finger and selects nothing; the drag up moves the page | ok |
| p-items-odd | edge [no-items, one-item] | `items` (api) | No tabs, then one | an empty bar, then one selected tab | ok |
| p-items-live | edge [many-items, long-item, live-change] | `items` (api) | Forty tabs with a very long one, then three | "…" comes and goes, the long tab does not push the page | ok |
| p-children-live | edge [live-change, rapid] | `children` (api) | Panes that come and go in the middle | the order of the markup | ok |
| p-children-empty | edge [no-items] | `children` (api) | Children with no pane in them | an empty bar | ok |
| p-key-text | edge [empty, only-spaces, long-text, rtl] | `activeKey` (api) | Odd texts as keys | each one is selected, its panel is named by it | ok |
| p-key-wrong | edge [wrong-value, live-change] | `activeKey` (api) | A key that no tab has, then a right one | nothing is selected, then the tab | ok |
| p-type-wrong | edge [wrong-value] | `type` (api) | A type that does not exist | the line | ok |
| p-type-live | edge [live-change, rapid] | `type` (api) | line and editable-card, many times | the crosses and the strip change places | ok |
| p-size-wrong | edge [wrong-value] | `size` (api) | A size that does not exist | the middle one | ok |
| p-size-live | edge [live-change, rapid] | `size` (api) | small and large, many times | the height of the last one | ok |
| p-placement-wrong | edge [wrong-value] | `tabPlacement` (api) | left, a name of the old API | the top | ok |
| p-placement-many | edge [many-items, long-item] | `tabPlacement` (api) | A column of forty tabs in a height of 200 px, a long label in a column | "…" under the column; the long label wraps in half of the width | ok |
| p-centered-many | edge [many-items] | `centered` (api) | Forty centered tabs | the first one can be reached | ok |
| p-centered-live | edge [live-change, rapid] | `centered` (api) | On and off, many times | at the start at the end | ok |
| p-gutter | edge [zero, negative, huge] | `tabBarGutter` (api) | 0, -10 and 1000000 | no gap; an overlap; "…" and no scroll of the page | ok |
| p-gutter-live | edge [live-change] | `tabBarGutter` (api) | Between 0 and 400 | "…" comes when the tabs stop to fit | ok |
| p-bar-style | edge [empty, only-spaces, long-text, rtl] | `tabBarStyle` (api) | Texts that are no style | the bar as it is | ok |
| p-bar-style-live | edge [live-change] | `tabBarStyle` (api) | A string, then an object | nothing stays of the first | ok |
| p-extra-long | edge [empty, only-spaces, long-text, rtl] | `tabBarExtraContent` (api) | Texts at the ends of the bar | a long one leaves room for the tabs | ok |
| p-extra-live | edge [live-change] | `tabBarExtraContent` (api) | One side, then the other | the content moves | ok |
| p-animated-mid | edge [mid-animation, rapid] | `animated` (api) | Select one tab after another in the middle of the slide | the strip ends under the last one | ok |
| p-animated-odd | edge [wrong-value] | `animated` (api) | null and an empty object | as by default | ok |
| p-indicator-size | edge [zero, negative, huge] | `indicator` (api) | A size of 0, -5 and 1000000 | no strip; nothing pushes the bar | ok |
| p-indicator-live | edge [live-change, wrong-value] | `indicator` (api) | Another align, then a wrong one | the middle | ok |
| p-hide-add | edge [live-change, rapid] | `hideAdd` (api) | On and off, many times | no button at the end | ok |
| p-hide-add-empty | edge [no-items] | `hideAdd` (api) | No tabs and no button | an empty bar | ok |
| p-addIcon-text | edge [empty, only-spaces, long-text, rtl] | `addIcon` (api) | Texts as an icon | an empty one gives the default; the button keeps its name | ok |
| p-addIcon-live | edge [live-change] | `addIcon` (api) | An emoji, then none | the default icon is back | ok |
| p-removeIcon-text | edge [empty, only-spaces, long-text, rtl] | `removeIcon` (api) | Texts as an icon | an empty one gives the default; the button keeps its name | ok |
| p-removeIcon-live | edge [live-change] | `removeIcon` (api) | An emoji, then none | the default icon is back | ok |
| p-destroy-live | edge [live-change, rapid] | `destroyOnHidden` (api) | Turn it on when three panels are mounted | one is left | ok |
| p-destroy-one | edge [one-item] | `destroyOnHidden` (api) | One tab | its panel stays | ok |
| p-more-keys | edge [keyboard-only, escape-midway] | `more` (api) | Open "…" with an arrow, Escape | the focus is back on the button | ok |
| p-more-wrong | edge [wrong-value, long-item] | `more` (api) | A wrong trigger and very long labels in the list | it opens; the list stays inside the screen | ok |
| p-render-live | edge [live-change] | `renderTabBar` (api) | A wrapper that comes and goes | the tabs stay selected | ok |
| p-render-narrow | edge [many-items] | `renderTabBar` (api) | Forty tabs in a wrapper of 200 px | "…" inside of it | ok |
| p-class-live | edge [live-change, wrong-value] | `classNames` (api) | Classes, a part that does not exist, then none | nothing stays | ok |
| p-class-empty | edge [empty] | `classNames` (api) | Empty classes | as without them | ok |
| p-styles-color | edge [transparent, current-color] | `styles` (api) | A transparent strip, a border in the color of the text | both are drawn, no size changes | ok |
| p-styles-live | edge [live-change, wrong-value] | `styles` (api) | A height, then nonsense | the bar is back | ok |
| p-i-key | edge [empty, only-spaces, long-text, rtl] | `key` (pane) | Odd texts as keys of panes | every tab can be selected | ok |
| p-i-key-live | edge [live-change] | `key` (pane) | The key of the selected tab changes | a tab is still selected | ok |
| p-i-label | edge [empty, only-spaces, long-text, rtl] | `label` (pane) | Odd texts as labels | a tab keeps its height; a long one scrolls in the bar | ok |
| p-i-label-numbers | edge [zero, negative, huge] | `label` (pane) | Numbers as labels | they are shown as they are | ok |
| p-i-label-live | edge [live-change, zero] | `label` (pane) | A text, then the number 0 | the strip follows the length | ok |
| p-i-icon | edge [empty, only-spaces, long-text, rtl] | `icon` (pane) | Odd texts as icons | the label stays beside it | ok |
| p-i-icon-live | edge [live-change] | `icon` (pane) | An emoji that goes | no room is left for it | ok |
| p-i-children | edge [empty, long-text, no-spaces] | `children` (pane) | No content, and a word without spaces | no panel; the word does not push the page | ok |
| p-i-children-live | edge [live-change] | `children` (pane) | The content comes later | a panel comes | ok |
| p-i-disabled | edge [disabled-mix, keyboard-only] | `disabled` (pane) | Every tab disabled | nothing is selected, the keyboard does not break | ok |
| p-i-disabled-live | edge [live-change] | `disabled` (pane) | The selected tab becomes disabled | it stays selected while the page names it | ok |
| p-i-closable | edge [live-change, rapid] | `closable` (pane) | On and off, many times | the cross goes, the tab gets narrower | ok |
| p-i-closable-odd | edge [wrong-value] | `closable` (pane) | null and 0 | only false hides the cross | ok |
| p-i-close-icon | edge [empty, only-spaces, long-text, rtl] | `closeIcon` (pane) | Odd texts as the icon | an empty one gives the default | ok |
| p-i-close-icon-live | edge [live-change] | `closeIcon` (pane) | null, then an emoji | the cross comes | ok |
| p-i-force | edge [live-change] | `forceRender` (pane) | Turned on later | the hidden panel is mounted | ok |
| p-i-force-many | edge [many-items] | `forceRender` (pane) | Forty panels at once | one is shown | ok |
| p-i-destroy | edge [wrong-value, rapid] | `destroyOnHidden` (pane) | false on a tab of Tabs that destroy | only that one stays | ok |
| p-i-destroy-live | edge [live-change] | `destroyOnHidden` (pane) | Turned on for a hidden panel | it goes | ok |
| p-items-counter | edge [live-change, many-items] | `items` (api) | A label changes after the user scrolled the bar | the bar stays where it was | ok |
| p-more-tap | edge [touch-only, double-click] | `more` (api) | Tap "…", tap it again, and once more | the list opens, closes and opens | ok |
| p-more-remove | edge [touch-only, change-while-open] | `more` (api) | Close two tabs from the list | the list stays open and gets shorter, the bar follows | ok |
| p-active-motion | edge [mid-animation, many-items] | `activeKey` (api) | Choose a tab in the middle of the list with the movement on, then one of the next | each one is in view in the end | ok |
| p-placement-turn | edge [live-change, many-items] | `tabPlacement` (api) | The side changes while a tab in the middle is selected | it stays in view | ok |
| layout-page | edge [many-items, rtl] | `items` (api) | Tabs in a flex column and in a grid cell of a page, with no `min-width: 0`, in both directions | the page is as wide as the window, "…" is there | ok |
| layout-row | edge [many-items] | `items` (api), `centered` (api) | Tabs in a flex row beside a button, in a low column, in a card that hides its overflow, nested in a panel | they keep to their container; the inner bar is its own | ok |

<!-- three-views runs: basic-1=85e631479239 basic-2=6f600494749f basic-3=b97d5b4120c1 basic-4=76c5fbbfbd05 basic-5=6974658bc5ee basic-6=462c2bc273eb basic-7=28c4eb8bf756 items-1=a6a6ccca48bc items-2=04318e1f5e4e items-3=812d49dc13ba items-4=1080b5f7873d items-5=223edd97be15 items-6=71b59a0557b6 items-7=cfca0929efb0 icon-1=df6bdaf83004 icon-2=84d332f41c23 icon-3=b2ee8fc5d281 icon-4=1f1a371eb2f8 icon-5=e07e643d9c57 icon-6=348b19adbcb7 icon-7=166963e970ad size-1=88376cdf18cf size-2=ae2f8f1e7510 size-3=2c977c79ad00 size-4=18cb7030cf52 size-5=b6a9dc4bc1b0 size-6=8d125f8aec88 size-7=e97d2d07a198 card-1=819d956c4fa9 card-2=e76d42877f11 card-3=bfabecf4c769 card-4=ce7b88c870be card-5=649308e66b69 card-6=74ee0a6dd21f card-7=c7bc55b0e509 editable-1=be57e61758b1 editable-2=d42061ea90f2 editable-3=323844da1eaa editable-4=640c8e49b6eb editable-5=b5cfea4a2e96 editable-6=63f797ce6942 editable-7=c89df9c008c7 editable-8=058ce9a95fd7 many-1=0d059af831e0 many-2=72a4573a17cf many-3=abdb5ba6a59f many-4=cd540b08930d many-5=beadcd8f33ab many-6=2dfe3a8d053d many-7=8071027fa97e many-8=e69e0e0a2a17 more-1=156880685a73 more-2=a93d1711dcd9 more-3=18e5e1b2280b more-4=1bdbc73156e8 more-5=d83c6aa3e1f6 more-6=575af424d0ed more-7=41b8b9146c4c more-8=ff2a9704b159 placement-1=6ac7ace3ae55 placement-2=9b7ab95b9365 placement-3=a061a5e56b1f placement-4=65be05c756cb placement-5=e2d953fbbbe2 placement-6=f0338bd4a638 placement-7=ce187f5892de centered-1=e109a83da103 centered-2=45eaa3ac130a centered-3=02d51e9e0e76 centered-4=8175b422e5f8 centered-5=58ede112b574 centered-6=42551cd20525 centered-7=1087269a47cf indicator-1=b8af8f406885 indicator-2=4485e12acf65 indicator-3=800de61721d6 indicator-4=c93f09eacebb indicator-5=e24221698695 indicator-6=a542ddca7120 indicator-7=dd50df8052a3 extra-1=c9e1b0bc2862 extra-2=1560ba4f6051 extra-3=780beb861170 extra-4=fc646efab7a8 extra-5=3afa75d86c33 extra-6=c2f997ebc996 extra-7=99259550f718 bar-1=9eae82621be9 bar-2=fed5af07f9e9 bar-3=efedb290ec55 bar-4=394a14eaea04 bar-5=b1a43a349a0f bar-6=0a55fe9c2ed9 bar-7=c3ae4e0d8472 panels-1=2aa98b275edc panels-2=fdbc57566b49 panels-3=4f06328f457a panels-4=c2fc3d272a58 panels-5=3ab431615d6d panels-6=263320c107d2 panels-7=f9e98c873d08 guard-1=3241bc2860b7 guard-2=b5827d20803f guard-3=8004e7f26711 guard-4=8cc6285ce7e0 guard-5=65f37d141d2b guard-6=9a0d86296ef4 guard-7=a6d5b306e55f guard-8=760863ef56f2 semantic-1=59fb799e9549 semantic-2=deeb979db0eb semantic-3=7ecfb8e18875 semantic-4=a1cb340832ee semantic-5=42587360a0c6 semantic-6=43cc88a44efe semantic-7=558449006dd5 icons-1=aca1d1a60e66 icons-2=a7770ffe5dc9 icons-3=426f7748a136 icons-4=3adb3c345ea5 icons-5=6b6b09f3a85d icons-6=f349f39a9fa4 icons-7=e2ca2ffccb25 bar-8=c14a544b9562 many-9=f32e7fd114e4 p-items-odd=211bdc3d1a68 p-items-live=dae79de09214 p-children-live=1b56ba8b064d p-children-empty=8bf0497e2c6e p-key-text=415157bff3cd p-key-wrong=59e7ffc6ddd9 p-type-wrong=ac2f49ee3cad p-type-live=6be957b48e62 p-size-wrong=269beeaa7a3a p-size-live=b5005d4eb31c p-placement-wrong=f0722596be8e p-placement-many=5930f5b027a9 p-centered-many=dc0fce03ce38 p-centered-live=bdfe380bebd3 p-gutter=fd13cc85a703 p-gutter-live=c923a7e84e00 p-bar-style=b0f527b607d4 p-bar-style-live=a9c8e682f99b p-extra-long=a264c19c597b p-extra-live=56c2dd54402b p-animated-mid=689719edb847 p-animated-odd=28739ee4d140 p-indicator-size=8a6be3d1bfd7 p-indicator-live=9f2624bea34a p-hide-add=25c02157c570 p-hide-add-empty=f5c5ceda022c p-addIcon-text=30b92d3b6b39 p-addIcon-live=b0288e6637d4 p-removeIcon-text=34d832e68277 p-removeIcon-live=9b859ed1ec72 p-destroy-live=665afc46a747 p-destroy-one=807cffc36e9c p-more-keys=216873dbe96a p-more-wrong=e1bc451f680a p-render-live=4c532b639fcb p-render-narrow=59f54ccc83d4 p-class-live=171424802655 p-class-empty=6b3ccfed9f39 p-styles-color=cc6468f4e236 p-styles-live=5ebab57c1910 p-i-key=312a6c8b72b2 p-i-key-live=9bdd9338a81b p-i-label=9b16ba64bda0 p-i-label-numbers=78a4240abe93 p-i-label-live=374dabe4134e p-i-icon=7bb2dc60c80b p-i-icon-live=368327771e56 p-i-children=4473001ba033 p-i-children-live=43899f9ca8e2 p-i-disabled=074dfe4f938c p-i-disabled-live=9e7e65938c49 p-i-closable=a2bc4385a944 p-i-closable-odd=517fb4a24638 p-i-close-icon=bf19cdc9ad3c p-i-close-icon-live=8f29ceac185a p-i-force=e593e8fb1166 p-i-force-many=6994c33af4ba p-i-destroy=f25ca7d71f99 p-i-destroy-live=ed835bad06d0 p-items-counter=701528b31336 p-more-tap=f8aa37aa3db2 p-more-remove=254cc7f47df1 p-active-motion=66b0e91c8605 p-placement-turn=8bcccbb6ba0f layout-page=aaff522a4794 layout-row=c8205aed164d -->
